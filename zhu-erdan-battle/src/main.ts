// 兼容旧版 Android WebView（缺少 Promise.withResolvers 时自动补齐）
if (typeof (Promise as any).withResolvers !== 'function') {
  (Promise as any).withResolvers = function <T>() {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

import './styles/base.css';
import './styles/screens.css';
import './styles/lists.css';
import './styles/battle.css';
import './styles/rush.css';
import './styles/duolingo.css';
import './styles/companion.css';
import './styles/reader.css';
import './styles/gamehall.css';
import { startApp } from './app';

function isCapacitorNative(): boolean {
  const cap = (window as any).Capacitor;
  if (cap) {
    if (typeof cap.isNativePlatform === 'function') {
      return Boolean(cap.isNativePlatform());
    }
    if (typeof cap.getPlatform === 'function') {
      return cap.getPlatform() !== 'web';
    }
    if (typeof cap.platform === 'string') {
      return cap.platform !== 'web';
    }
  }
  return window.location.protocol === 'capacitor:' || /appv=\d+/.test(window.location.search);
}

async function cleanupLegacyServiceWorkersAndShellCache(): Promise<void> {
  try {
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister().catch(() => false)));
    }
  } catch {
    // 忽略 SW 注销异常
  }
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k).catch(() => false)));
    }
  } catch {
    // 忽略 CacheStorage 清理异常（绝不触碰 IndexedDB / localStorage）
  }
}

startApp(document.getElementById('app')!);

if (isCapacitorNative()) {
  void cleanupLegacyServiceWorkersAndShellCache();
} else if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  });
}
