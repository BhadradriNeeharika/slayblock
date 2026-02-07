// SLAYBLOCK – Nav scroll effect
(function () {
  var nav = document.querySelector('nav');
  if (!nav) return;

  function onScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll);
  onScroll();
})();
