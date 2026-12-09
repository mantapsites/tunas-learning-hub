/* ==========================================================
   Tunas Learning Hub: mobile menu
   - Toggles the nav open/closed and keeps aria-expanded in sync
   - Closes the menu when a link is tapped or Escape is pressed
   ========================================================== */

// JS is running, so swap the "no-js" class (lets CSS hide the menu safely)
document.documentElement.classList.replace('no-js', 'js');

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after tapping a link (the page then scrolls to that section)
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });

  // Close with Escape and return focus to the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
});