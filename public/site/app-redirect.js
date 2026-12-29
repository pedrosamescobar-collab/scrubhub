/* Home page only. Loaded in <head>, before anything is drawn, so people who
   belong in the app never see the sales page flash by.
   Add ?site=1 to the address to see the home page anyway. */
(function () {
  if (/[?&]site=1(&|$)/.test(location.search)) return;

  // Supabase sends email links here if the page they ask for isn't in its
  // allowed Redirect URLs. Hand them to the app with their tokens intact.
  function isAuthLink() {
    var parts = location.search.slice(1) + '&' + location.hash.slice(1);
    return /(^|&)(access_token|token_hash|error_code|error_description)=/.test(parts) ||
      /(^|&)code=[0-9a-f]{8}-[0-9a-f-]{27}(&|$)/i.test(parts);
  }

  // Opened from the phone's home screen
  function isInstalledApp() {
    return navigator.standalone === true ||
      !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  }

  // Same check as hasSession() in site.js
  function hasSession() {
    try {
      return Object.keys(localStorage).some(function (k) {
        return /^sb-.*-auth-token$/.test(k) && (localStorage.getItem(k) || '').length > 20;
      });
    } catch (e) { return false; }
  }

  if (isAuthLink()) {
    var page = /[?&#]type=recovery(&|#|$)/.test(location.search + location.hash) ? '/reset-password' : '/login';
    location.replace(page + location.search + location.hash);
  }
  else if (hasSession() || isInstalledApp()) location.replace('/login');
})();
