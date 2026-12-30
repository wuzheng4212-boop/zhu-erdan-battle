package com.zhuerdan.battle;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.CapConfig;
import java.io.File;

public class MainActivity extends BridgeActivity {

    private static final String PREFS_NAME = "zhuerdan_native_guard";
    private static final String KEY_CLEANED_VC = "cleaned_version_code";
    private static final String SMARTEDU_GS_URL = "https://basic.smartedu.cn/gs";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        long versionCode = resolveVersionCode();
        isolateLegacyShellCachesBeforeLoad(versionCode);

        // 版本化原生入口：必须以 '/' 开头以拼接为 https://localhost/index.html?appv=...，
        // 保持同源 https://localhost 完整保留 IndexedDB / localStorage，同时绕过任何残留旧 SW 缓存。
        String safeStartPath = normalizeStartPath("/index.html?appv=" + versionCode);
        this.config = new CapConfig.Builder(this)
            .setAllowMixedContent(false)
            .setStartPath(safeStartPath)
            .create();

        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        if (this.bridge != null) {
            WebView webView = this.bridge.getWebView();
            if (webView != null) {
                webView.clearCache(false);
                webView.addJavascriptInterface(new ExternalBrowserBridge(), "ZhuerdanExternalBrowser");
            }
        }
    }

    /**
     * 仅允许将白名单公开教育网址移交系统浏览器，不在主 WebView 中加载外部登录域。
     */
    private final class ExternalBrowserBridge {
        @JavascriptInterface
        public boolean openUrl(String url) {
            if (!SMARTEDU_GS_URL.equals(url)) {
                return false;
            }
            try {
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(SMARTEDU_GS_URL));
                intent.addCategory(Intent.CATEGORY_BROWSABLE);
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                if (intent.resolveActivity(getPackageManager()) == null) {
                    return false;
                }
                startActivity(intent);
                return true;
            } catch (ActivityNotFoundException | SecurityException e) {
                return false;
            }
        }
    }

    private static String normalizeStartPath(String path) {
        if (path == null || path.trim().isEmpty()) {
            return "/index.html";
        }
        String trimmed = path.trim();
        return trimmed.startsWith("/") ? trimmed : "/" + trimmed;
    }

    private long resolveVersionCode() {
        try {
            PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                return info.getLongVersionCode();
            }
            return info.versionCode;
        } catch (PackageManager.NameNotFoundException e) {
            return 1L;
        }
    }

    /**
     * 在 WebView 初始化及导航前，仅清理 Service Worker 与应用壳 HTTP/Code 缓存目录，
     * 严格保留 IndexedDB（已导入教材与进度）、Local Storage（设置与学习记录）及数据库。
     */
    private void isolateLegacyShellCachesBeforeLoad(long versionCode) {
        SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
        long lastCleaned = prefs.getLong(KEY_CLEANED_VC, -1L);
        if (lastCleaned >= versionCode) {
            return;
        }

        File dataDir = new File(getApplicationInfo().dataDir);
        File[] shellOnlyDirs = new File[] {
            new File(dataDir, "app_webview/Default/Service Worker"),
            new File(dataDir, "app_webview/Service Worker"),
            new File(dataDir, "app_webview/Default/Cache"),
            new File(dataDir, "app_webview/Default/Code Cache"),
            new File(dataDir, "app_webview/Cache"),
            new File(dataDir, "app_webview/Code Cache"),
            new File(getCacheDir(), "WebView"),
        };

        for (File dir : shellOnlyDirs) {
            deleteRecursively(dir);
        }

        prefs.edit().putLong(KEY_CLEANED_VC, versionCode).apply();
    }

    private static void deleteRecursively(File target) {
        if (target == null || !target.exists()) {
            return;
        }
        if (target.isDirectory()) {
            File[] children = target.listFiles();
            if (children != null) {
                for (File child : children) {
                    deleteRecursively(child);
                }
            }
        }
        // 尽力删除；忽略个别锁文件失败
        target.delete();
    }
}
