(() => {
  const measurementId = 'G-QP4QSH8PNH';
  const publicHosts = ['www.cellohill.com', 'cellohill.com'];
  if (!publicHosts.includes(location.hostname) || !location.pathname.startsWith('/takelight/')) return;

  const settingsKey = 'takelight-analytics-consent';
  const disabledKey = 'ga-disable-' + measurementId;
  const denied = {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  };
  let consent;
  let tagLoaded = false;
  let demoRecorded = false;

  try {
    consent = localStorage.getItem(settingsKey);
  } catch {
    // Keep analytics off until a choice can be made on this page.
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function enableAnalytics() {
    window[disabledKey] = false;
    if (tagLoaded) {
      gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
      return;
    }

    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', denied);
    gtag('consent', 'update', { ...denied, analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
    tagLoaded = true;
  }

  const footer = document.querySelector('.footer nav');
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Analytics preferences';
  settings.setAttribute('aria-controls', 'analytics-notice');
  settings.setAttribute('aria-expanded', 'false');
  footer.append(settings);

  const notice = document.createElement('section');
  notice.id = 'analytics-notice';
  notice.className = 'analytics-notice';
  notice.setAttribute('aria-labelledby', 'analytics-heading');
  notice.hidden = true;
  notice.innerHTML = `
    <div>
      <h2 id="analytics-heading">Website analytics</h2>
      <p>Allow Google Analytics to measure which TakeLight pages and features visitors use?</p>
    </div>
    <div class="analytics-actions">
      <button type="button" class="button secondary" data-consent="declined">Decline</button>
      <button type="button" class="button secondary" data-consent="allowed">Allow</button>
    </div>
  `;
  document.body.append(notice);

  function setNotice(open) {
    notice.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
  }

  settings.addEventListener('click', () => {
    setNotice(notice.hidden);
    if (!notice.hidden) notice.querySelector('button').focus();
  });

  for (const button of notice.querySelectorAll('[data-consent]')) {
    button.addEventListener('click', () => {
      consent = button.dataset.consent;
      try {
        localStorage.setItem(settingsKey, consent);
      } catch {
        // The choice still applies to this page.
      }
      if (consent === 'allowed') {
        enableAnalytics();
      } else if (tagLoaded) {
        window[disabledKey] = true;
        gtag('consent', 'update', denied);
      }
      setNotice(false);
      settings.focus({ preventScroll: true });
    });
  }

  if (consent === 'allowed') enableAnalytics();
  if (consent !== 'allowed' && consent !== 'declined') setNotice(true);

  document.addEventListener('click', (event) => {
    if (consent !== 'allowed') return;
    const link = event.target.closest?.('[data-app-store]');
    if (link) gtag('event', 'app_store_click', { placement: link.dataset.appStore });
  });

  document.addEventListener('takelight:demo-record', (event) => {
    if (consent !== 'allowed' || demoRecorded) return;
    if (!['logic', 'luna', 'fender'].includes(event.detail)) return;
    demoRecorded = true;
    gtag('event', 'demo_record_start', { daw: event.detail });
  });
})();
