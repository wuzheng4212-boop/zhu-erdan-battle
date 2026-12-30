export const SMARTEDU_GS_URL = 'https://basic.smartedu.cn/gs';

export interface ExternalBrowserResult {
  opened: boolean;
  via: 'android-intent' | 'window-open' | 'blocked';
  message?: string;
}

/**
 * 仅将白名单公开教育网址移交系统浏览器打开；
 * 不代理登录、不传递任何账号凭证或 cookie，避免在 Capacitor 主 WebView 中加载外部登录域。
 */
export function openSmartEduGs(): ExternalBrowserResult {
  const nativeBridge = (window as any).ZhuerdanExternalBrowser;
  if (nativeBridge && typeof nativeBridge.openUrl === 'function') {
    try {
      const ok = Boolean(nativeBridge.openUrl(SMARTEDU_GS_URL));
      if (ok) {
        return { opened: true, via: 'android-intent' };
      }
      return {
        opened: false,
        via: 'blocked',
        message: `未检测到可用的系统浏览器，请手动在浏览器访问：${SMARTEDU_GS_URL}`,
      };
    } catch {
      return {
        opened: false,
        via: 'blocked',
        message: `调起系统浏览器失败，请手动在浏览器访问：${SMARTEDU_GS_URL}`,
      };
    }
  }

  try {
    const win = window.open(SMARTEDU_GS_URL, '_blank', 'noopener,noreferrer');
    if (win) {
      return { opened: true, via: 'window-open' };
    }
  } catch {
    // 忽略弹窗拦截异常
  }

  return {
    opened: false,
    via: 'blocked',
    message: `浏览器拦截了新窗口，请手动访问：${SMARTEDU_GS_URL}`,
  };
}
