/* ScrubHub marketing site scripts.
   (Sending logged-in users from the home page to the app is in app-redirect.js.) */
(function () {
  // 1) Logged-in visitors see "Open app" instead of "Sign in"
  function hasSession() {
    try {
      return Object.keys(localStorage).some(function (k) {
        return /^sb-.*-auth-token$/.test(k) && (localStorage.getItem(k) || '').length > 20;
      });
    } catch (e) { return false; }
  }
  if (hasSession()) {
    document.querySelectorAll('[data-signin]').forEach(function (a) { a.textContent = 'Open app'; });
  }

  // 2) Mobile menu
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('mobile-menu');
  if (btn && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        setMenu(false);
        btn.focus();
      }
    });
  }

  // 3) Monthly / yearly pricing toggle
  var toggle = document.querySelectorAll('[data-billing]');
  function money(n) {
    // Show cents only when there are some: $39, $32.50
    var digits = Math.round(n * 100) % 100 ? 2 : 0;
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }
  function setBilling(mode) {
    var yearly = mode === 'yearly';
    toggle.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.billing === mode)); });
    document.querySelectorAll('[data-plan]').forEach(function (card) {
      var p = window.SCRUBHUB_PRICING[card.dataset.plan];
      if (!p) return;
      card.querySelector('.amt').textContent = money(yearly ? p.yearly / 12 : p.monthly);
      card.querySelector('.price-note').textContent = yearly
        ? money(p.yearly) + ' billed yearly. 2 months free.'
        : 'Billed monthly. Cancel anytime.';
      card.querySelector('.plan-cta').setAttribute('href', '/signup?plan=' + card.dataset.plan + '&billing=' + mode);
    });
  }
  if (toggle.length && window.SCRUBHUB_PRICING) {
    toggle.forEach(function (b) { b.addEventListener('click', function () { setBilling(b.dataset.billing); }); });
    setBilling('monthly');
  }

  // 4) Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
