/* =========================================================================
   Prince Kumar — portfolio
   The page is complete without this file. All it does is opt into the
   one-time entrance animation, which is why the class is added here and not
   written into the HTML: no JS, no half-faded page.
   ========================================================================= */

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js');
}
