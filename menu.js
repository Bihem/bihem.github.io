/* Menu burger — mobile uniquement.
   Le bouton n'existe que sous 700px (voir styles.css) ; le panneau se ferme
   au clic sur un lien, à l'Échap, et quand on repasse en grand écran.       */
(function () {
  var bouton = document.getElementById('burger');
  var panneau = document.getElementById('menu-principal');
  if (!bouton || !panneau) return;

  var memoY = 0;
  function rendreFocus(oui) { if (oui) bouton.focus({ preventScroll: true }); }

  var voile = document.createElement('div');
  voile.className = 'menu-voile';
  document.body.appendChild(voile);

  function ouvrir() {
    panneau.classList.add('ouvert');
    voile.classList.add('visible');
    bouton.classList.add('actif');
    bouton.setAttribute('aria-expanded', 'true');
    bouton.setAttribute('aria-label', 'Fermer le menu');
    /* Page figée sans saut : on mémorise la position et on fixe le body. */
    memoY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add('menu-ouvert');
    document.body.style.position = 'fixed';
    document.body.style.top = (-memoY) + 'px';
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
    /* Le focus va au panneau lui-même (lecteurs d'écran, clavier) sans
       dessiner d'anneau sur le premier bouton. */
    panneau.setAttribute('tabindex', '-1');
    panneau.focus({ preventScroll: true });
  }

  function fermer(rendreLeFocus) {
    panneau.classList.remove('ouvert');
    voile.classList.remove('visible');
    bouton.classList.remove('actif');
    bouton.setAttribute('aria-expanded', 'false');
    bouton.setAttribute('aria-label', 'Ouvrir le menu');
    if (!document.documentElement.classList.contains('menu-ouvert')) return rendreFocus(rendreLeFocus);
    document.documentElement.classList.remove('menu-ouvert');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    var html = document.documentElement, avant = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';            /* retour instantané à la même place */
    window.scrollTo(0, memoY);
    html.style.scrollBehavior = avant;
    if (rendreLeFocus) bouton.focus({ preventScroll: true });
  }

  bouton.addEventListener('click', function () {
    if (panneau.classList.contains('ouvert')) fermer(true); else ouvrir();
  });

  voile.addEventListener('click', function () { fermer(false); });

  panneau.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') fermer(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panneau.classList.contains('ouvert')) fermer(true);
  });

  // Le panneau ne doit pas rester ouvert si l'écran redevient large
  var large = window.matchMedia('(min-width: 700px)');
  var surChangement = function (e) { if (e.matches) fermer(false); };
  if (large.addEventListener) large.addEventListener('change', surChangement);
  else large.addListener(surChangement);
})();

/* Bascule de langue — le chevron ouvre le choix sous le déclencheur.
   Le bouton est un <button> : le clic ne ferme donc pas le panneau mobile,
   qui ne se referme que sur un <a>.                                        */
(function () {
  var bloc = document.querySelector('.pf-langue');
  if (!bloc) return;
  var bouton = bloc.querySelector('.pf-langue-bouton');
  var menu = bloc.querySelector('.pf-langue-menu');
  if (!bouton || !menu) return;

  function ouvert() { return bouton.getAttribute('aria-expanded') === 'true'; }

  function basculer(etat) {
    bouton.setAttribute('aria-expanded', etat ? 'true' : 'false');
    menu.hidden = !etat;
    if (etat) {
      var premier = menu.querySelector('a[aria-current]') || menu.querySelector('a');
      if (premier) premier.focus({ preventScroll: true });
    }
  }

  bouton.addEventListener('click', function (e) {
    e.stopPropagation();
    basculer(!ouvert());
  });

  document.addEventListener('click', function (e) {
    if (ouvert() && !bloc.contains(e.target)) basculer(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && ouvert()) {
      basculer(false);
      bouton.focus({ preventScroll: true });
    }
  });

  /* Sortir du menu au clavier le referme. */
  bloc.addEventListener('focusout', function (e) {
    if (ouvert() && !bloc.contains(e.relatedTarget)) basculer(false);
  });
})();

/* Menu mobile : deux actions directes en bas du panneau,
   « Parlons de votre projet » et « Appeler ». Ajoutées ici pour que
   toutes les pages aient exactement le même menu. Masquées sur ordinateur. */
(function () {
  var nav = document.querySelector('.pf-nav#menu-principal');
  if (!nav || nav.querySelector('.pf-nav-actions')) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var bloc = document.createElement('div');
  bloc.className = 'pf-nav-actions';
  bloc.innerHTML =
    '<a class="btn btn--noir" href="' + (en ? '/en/contact.html' : '/contact.html') + '">' +
      (en ? 'Let’s talk about your project' : 'Parlons de votre projet') +
      ' <span class="fleche" aria-hidden="true">→</span></a>' +
    '<a class="btn" href="tel:+33767537059">' +
      (en ? 'Call' : 'Appeler') + ' <span class="fleche" aria-hidden="true">↗</span></a>';
  nav.appendChild(bloc);
})();

/* Méthode : sur mobile, chaque étape s'ouvre au toucher pour montrer sa
   description (accordéon). Sur ordinateur les descriptions restent visibles. */
(function () {
  var tetes = document.querySelectorAll('.etape-tete');
  if (!tetes.length) return;
  [].forEach.call(tetes, function (tete) {
    var corps = document.getElementById(tete.getAttribute('aria-controls'));
    if (!corps) return;
    tete.addEventListener('click', function () {
      var ouvert = tete.getAttribute('aria-expanded') === 'true';
      tete.setAttribute('aria-expanded', ouvert ? 'false' : 'true');
      corps.classList.toggle('ouvert', !ouvert);
    });
  });
})();

/* Vidéos : lecture seulement à l'approche de l'écran, pause quand elles en
   sortent. Avant, toutes les vidéos d'une page (jusqu'à 60 Mo) se
   téléchargeaient dès l'arrivée, même celles tout en bas. */
(function () {
  var vids = [].slice.call(document.querySelectorAll('video[data-autoplay]'));
  if (!vids.length) return;
  function lire(v) {
    if (v.preload === 'none') v.preload = 'auto';
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  if (!('IntersectionObserver' in window)) { vids.forEach(lire); return; }
  var oeil = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (e) {
      if (e.isIntersecting) lire(e.target);
      else if (!e.target.paused) e.target.pause();
    });
  }, { rootMargin: '300px 0px' });
  vids.forEach(function (v) { oeil.observe(v); });
})();
