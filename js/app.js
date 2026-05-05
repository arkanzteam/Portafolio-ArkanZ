/* ARKANZ — app.js */
document.addEventListener('DOMContentLoaded', function () {

  /* Hamburger / menu movil */
  var hamburger  = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  window.closeMobile = function () {
    if (hamburger) hamburger.classList.remove('open');
    if (mobileMenu) mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  };

  /* Scroll reveal — arranca inmediatamente */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Barras de habilidades */
  var barEls = document.querySelectorAll('.skill-cat');
  if (barEls.length) {
    var bio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.skill-fill').forEach(function (b) {
            setTimeout(function () { b.style.width = b.dataset.w + '%'; }, 200);
          });
          bio.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    barEls.forEach(function (el) { bio.observe(el); });
  }

  /* Links de proyectos */
  document.querySelectorAll('.pcard[data-demo]').forEach(function (card) {
    var url = card.dataset.demo;
    if (!url) return;
    card.querySelectorAll('.demo-link').forEach(function (a) {
      a.href = url;
    });
  });

});
