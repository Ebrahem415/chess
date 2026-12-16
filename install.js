'use strict';
(() => {
  const button = document.querySelector('#installBtn');
  const help = document.querySelector('#installHelp');
  const standalone = matchMedia('(display-mode: standalone)');
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const hosted = location.protocol === 'https:' ||
    (location.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname));
  const copy = {
    en: {
      label: 'Install app',
      ios: 'Open the Share menu, choose Add to Home Screen, then tap Add. Turn on Open as Web App if that option appears.',
      other: 'Open your browser menu and look for Install app or Add to Home screen. If you opened the link inside another app, open it in your browser first.'
    },
    ar: {
      label: 'ثبّت التطبيق',
      ios: 'من قائمة المشاركة، اختار «إضافة إلى الشاشة الرئيسية» واضغط «إضافة». لو ظهر خيار «فتح كتطبيق ويب»، شغّله.',
      other: 'من قائمة المتصفح، اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». لو فاتح اللينك جوّه تطبيق تاني، افتحه في المتصفح الأول.'
    }
  };
  let promptEvent;
  let installed = false;
  function refresh() {
    const isStandalone = installed || standalone.matches || navigator.standalone === true;
    const text = document.documentElement.lang === 'ar' ? copy.ar : copy.en;
    button.hidden = !hosted || isStandalone;
    button.textContent = text.label;
    help.textContent = isIOS ? text.ios : text.other;
    if (button.hidden) help.hidden = true;
    button.setAttribute('aria-expanded', String(!help.hidden));
  }
  window.addEventListener('beforeinstallprompt', event => {
    if (!hosted) return;
    event.preventDefault();
    promptEvent = event;
    refresh();
  });
  button.addEventListener('click', async () => {
    if (promptEvent) {
      const event = promptEvent;
      promptEvent = undefined;
      try {
        const choice = await event.prompt();
        if (choice && choice.outcome === 'accepted') installed = true;
        help.hidden = true;
      } catch (_) { help.hidden = false; }
    } else {
      help.hidden = !help.hidden;
    }
    refresh();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    promptEvent = undefined;
    refresh();
  });
  standalone.addEventListener?.('change', refresh);
  new MutationObserver(refresh).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
  refresh();
  if (hosted && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Chess offline setup failed:', error));
  }
})();
