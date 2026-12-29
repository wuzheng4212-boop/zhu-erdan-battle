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

startApp(document.getElementById('app')!);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
