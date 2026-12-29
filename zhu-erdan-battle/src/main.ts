import './styles/base.css';
import './styles/screens.css';
import './styles/lists.css';
import './styles/battle.css';
import './styles/rush.css';
import './styles/duolingo.css';
import './styles/companion.css';
import './styles/reader.css';
import { startApp } from './app';

startApp(document.getElementById('app')!);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
