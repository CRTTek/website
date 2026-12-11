/* CRTTek store: Moonbase embedded storefront (checkout overlay, customer account, live prices).
   Moonbase stays merchant of record. Docs: https://moonbase.sh/docs/storefronts/embedded/
   Loaded after https://assets.moonbase.sh/storefront/moonbase.js (both with defer). */
(function () {
  var STORE = 'https://crt-tek.moonbase.sh';
  var mb = window.Moonbase;

  // Buy buttons are real links to the hosted checkout, so buying still works
  // if the Moonbase script is blocked or fails to load.
  if (!mb) return;

  mb.setup(STORE, {
    // Our header has its own Sign in / Account link, so hide Moonbase's floating toolbar.
    toolbar: { enabled: false },
    theme: {
      dark: true,
      colors: { primary: '#a78bfa', background: '#0a0c1c' },
      fonts: {
        heading: { family: 'Outfit', stylesheet: 'https://fonts.googleapis.com/css2?family=Outfit:wght@500;600&display=swap' },
        body: { family: 'Inter', stylesheet: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap' }
      }
    }
  });

  document.querySelectorAll('[data-buy]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      mb.purchase({ product_id: el.getAttribute('data-buy') });
    });
  });
  document.querySelectorAll('[data-sign-in]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); mb.sign_in(); });
  });
  document.querySelectorAll('[data-account]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); mb.view_account(); });
  });
})();
