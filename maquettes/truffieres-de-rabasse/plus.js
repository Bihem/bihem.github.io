/* Truffières de Rabasse — compléments de la maquette (v233)
   Favoris, espace client, recettes détaillées, points de vente, page 404,
   « Être averti », aperçu du panier au survol, version anglaise.
   Chargé avant app.js ; window.__plus() est appelé par app.js juste avant le premier rendu. */

function recSlug(t) {
  return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

window.__plus = () => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fil = (items) => `<div class="fil">${items.map(([l, h]) => (h ? `<a href="${h}">${l}</a>` : l)).join(' / ')}</div>`;
  Object.assign(TITLES, { favoris: 'Mes favoris', compte: 'Mon compte', 404: 'Page introuvable' });

  /* ---------- 4. Recettes détaillées ---------- */
  const REC = {
    'la-brouillade-a-la-truffe': { pour: '2 personnes', temps: '20 min, la veille 24 h de repos', niv: 'Facile',
      intro: 'Le grand classique de la truffe noire : des œufs crémeux, parfumés la veille au contact de la truffe, puis relevés de lamelles au dernier moment.',
      ing: ['6 œufs extra-frais', '20 g de truffe noire fraîche, ou le Kit Brouillade', '20 g de beurre', '2 cuillères à soupe de crème fraîche épaisse', 'Fleur de sel, poivre du moulin'],
      et: ['La veille, enfermez les œufs entiers avec la truffe dans une boîte hermétique, au réfrigérateur : la coquille poreuse laisse passer les arômes.', 'Brossez la truffe. Râpez-en la moitié, taillez le reste en fines lamelles.', 'Battez les œufs sans les faire mousser et ajoutez la truffe râpée.', 'Faites fondre le beurre à feu très doux, versez les œufs et remuez sans cesse à la spatule.', 'Dès que la texture devient crémeuse, retirez du feu, ajoutez la crème, salez et poivrez.', 'Servez aussitôt et déposez les lamelles de truffe au dernier moment.'],
      conseil: 'Ne laissez jamais les œufs prendre : une brouillade se termine hors du feu, quand elle nappe encore la spatule.',
      prod: ['kit-brouillade', 'truffes-noires-fraiches-entieres', 'rape-a-truffe', 'sel-camargue-truffe'] },
    'saint-jacques-et-copeaux-de-truffe': { pour: '4 personnes', temps: '15 min', niv: 'Facile',
      intro: 'Une cuisson minute, une huile parfumée et quelques copeaux : la douceur de la Saint-Jacques et la profondeur de la truffe noire.',
      ing: ['12 noix de Saint-Jacques', '15 g de truffe noire fraîche', '1 cuillère à soupe d’huile d’olive saveur truffe', '10 g de beurre', 'Sel de Camargue saveur truffe'],
      et: ['Sortez les noix du réfrigérateur 15 minutes avant et séchez-les soigneusement sur un papier absorbant.', 'Chauffez une poêle à feu vif avec l’huile d’olive saveur truffe.', 'Saisissez les noix 1 minute 30 par face, sans les toucher, pour bien les colorer.', 'Ajoutez le beurre en fin de cuisson et arrosez-les une dernière fois.', 'Dressez, râpez la truffe en copeaux sur les noix encore chaudes et terminez d’une pincée de sel truffé.'],
      conseil: 'Râpez la truffe directement au-dessus de l’assiette : la chaleur des noix suffit à libérer tout son parfum.',
      prod: ['truffes-noires-fraiches-entieres', 'huile-olive-truffe', 'sel-camargue-truffe', 'rape-a-truffe'] },
    'le-trunch-du-week-end': { pour: '4 personnes', temps: '30 min', niv: 'Facile',
      intro: 'Le brunch, version truffe : une brouillade parfumée, des bouchées à partager et de quoi grignoter tout au long de la matinée.',
      ing: ['1 Kit Brouillade', '8 œufs extra-frais', '1 sachet de noix de cajou à la truffe d’été', '1 sachet de gaufrettes apéritives à la truffe', '1 pot de houmous à la truffe d’été', 'Pain de campagne grillé'],
      et: ['Préparez la brouillade avec le Kit Brouillade, à feu très doux.', 'Pendant ce temps, faites griller le pain de campagne et tartinez une partie de houmous à la truffe.', 'Versez noix de cajou et gaufrettes dans de petites coupelles.', 'Servez la brouillade au centre de la table, entourée des bouchées à partager.'],
      conseil: 'Gardez quelques lamelles de truffe pour la brouillade : posées juste avant de servir, elles font tout l’effet.',
      prod: ['kit-brouillade', 'noix-cajou-truffe-ete', 'gaufrettes-truffe-ete', 'houmous-truffe-ete'] },
    'fraises-poelees-au-balsamique-truffe': { pour: '2 personnes', temps: '10 min', niv: 'Facile',
      intro: 'L’accord étonnant du dessert : des fraises à peine poêlées, nappées d’une réduction de balsamique et de miel truffé.',
      ing: ['250 g de fraises', '2 cuillères à soupe de vinaigre balsamique', '1 cuillère à soupe de miel d’acacia à la truffe d’été', '1 filet d’huile d’olive saveur truffe', 'Poivre du moulin'],
      et: ['Équeutez les fraises et coupez-les en deux.', 'Faites réduire le vinaigre balsamique avec le miel truffé, à feu doux, jusqu’à une texture sirupeuse.', 'Poêlez les fraises 1 minute dans un filet d’huile d’olive saveur truffe.', 'Nappez de la réduction, donnez un tour de moulin à poivre et servez tiède.'],
      conseil: 'Servez avec une glace vanille : le chaud-froid révèle les notes boisées du miel truffé.',
      prod: ['miel-acacia-truffe-ete', 'huile-olive-truffe'] },
    'thon-en-crumble-de-noix-truffees': { pour: '2 personnes', temps: '15 min', niv: 'Facile',
      intro: 'Un thon saisi, rosé à cœur, sous un crumble croquant de noix de cajou à la truffe d’été.',
      ing: ['2 pavés de thon de 150 g', '60 g de noix de cajou à la truffe d’été', '1 cuillère à soupe d’huile d’olive saveur truffe', 'Fleur de sel', '1 citron vert'],
      et: ['Concassez grossièrement les noix de cajou au pilon.', 'Saisissez les pavés de thon 1 minute par face dans une poêle très chaude : ils doivent rester rosés à cœur.', 'Tranchez-les et parsemez de crumble de noix truffées.', 'Terminez d’un filet d’huile d’olive saveur truffe, de fleur de sel et de zeste de citron vert.'],
      conseil: 'Concassez les noix au dernier moment pour garder tout leur croquant.',
      prod: ['noix-cajou-truffe-ete', 'huile-olive-truffe'] },
    'a-la-derniere-minute': { pour: 'Toutes les recettes', temps: '1 min', niv: 'Le geste juste',
      intro: 'La truffe noire ne se cuisine presque pas : elle se pose. Voici le geste qui change tout.',
      ing: ['Une truffe noire fraîche, à température ambiante', 'Une râpe à truffe', 'Un plat bien chaud : pâtes, risotto, œufs, purée'],
      et: ['Sortez la truffe du réfrigérateur 30 minutes avant le repas.', 'Brossez-la à sec, sans l’eau du robinet.', 'Dressez votre plat et servez-le bien chaud.', 'Râpez ou taillez la truffe juste au-dessus de l’assiette, au moment de servir : la chaleur suffit à libérer ses parfums.'],
      conseil: 'Une longue cuisson détruit les arômes de la truffe. Elle se marie au gras (beurre, crème, œufs) qui fixe son parfum.',
      prod: ['truffes-noires-fraiches-entieres', 'rape-a-truffe', 'brisures-truffe-ete', 'carpaccio-truffe-ete'] },
  };
  const recBase = R['recettes'];
  R['recettes'] = (slug) => {
    const i = RECETTES.findIndex((r) => recSlug(r[1]) === slug);
    if (!slug || i < 0) return recBase();
    const [cat, titre, , im] = RECETTES[i], d = REC[slug] || { ing: [], et: [], prod: [] };
    const autres = RECETTES.filter((r, k) => k !== i).slice(0, 3);
    return page(false, 'Recettes', `
<section class="x-rh"><div class="im"><img src="${im}" alt="${esc(titre)}"></div><div class="t">${fil([['Accueil', '#/'], ['Recettes', '#/recettes'], [titre]])}<div class="ey">${cat}</div><h1>${titre}</h1><p>${d.intro || ''}</p>
<dl class="x-meta"><div><dt>Pour</dt><dd>${d.pour || ''}</dd></div><div><dt>Temps</dt><dd>${d.temps || ''}</dd></div><div><dt>Niveau</dt><dd>${d.niv || ''}</dd></div></dl></div></section>
<section class="sec x-rb"><div class="x-ing"><h2>Ingrédients</h2><ul>${d.ing.map((x) => `<li>${x}</li>`).join('')}</ul></div><div class="x-et"><h2>Préparation</h2><ol>${d.et.map((x) => `<li>${x}</li>`).join('')}</ol>${d.conseil ? `<blockquote class="x-q"><p>${d.conseil}</p><cite>Le conseil de la maison</cite></blockquote>` : ''}</div></section>
<section class="sec"><div class="tete"><div><div class="ey">Dans la recette</div><h2>Les produits de la recette</h2></div>${btn('Toute la boutique', '#/boutique', 'o')}</div><div class="grid">${d.prod.filter((x) => P[x]).map((x) => card(P[x])).join('')}</div></section>
<section class="sec"><div class="tete"><div><div class="ey">D’autres idées</div><h2>Encore un peu de truffe ?</h2></div></div><div class="rgrid">${autres.map(([c, t, p, im2]) => `<a href="#/recettes/${recSlug(t)}"><div class="im"><img src="${im2}" alt="" loading="lazy"></div><small>${c}</small><h3>${t}</h3><p>${p}</p></a>`).join('')}</div></section>`);
  };

  /* ---------- 5. Favoris ---------- */
  R['favoris'] = () => {
    const ps = fav.map((id) => P[id]).filter(Boolean);
    return page(false, '', `<section class="bh"><div>${fil([['Accueil', '#/'], ['Mes favoris']])}<div class="ey">Votre sélection</div><h1>Mes favoris</h1></div><div><p>${ps.length ? `${ps.length} produit${ps.length > 1 ? 's' : ''} mis de côté. Touchez le cœur pour retirer un produit de votre sélection.` : 'Touchez le cœur sur un produit pour le retrouver ici.'}</p></div></section>
${ps.length ? `<section class="sec x-favs"><div class="grid">${ps.map(card).join('')}</div></section>` : `<section class="empty"><h2>Aucun favori pour l’instant</h2><p>Truffe fraîche, verrines, coffrets : gardez ici ce qui vous fait envie.</p>${btn('Découvrir la boutique', '#/boutique')}</section>`}`);
  };

  /* ---------- 6. Espace client (maquette) ---------- */
  const ACC = () => store.get('acc', null);
  const DEMO = [['10482', '2 décembre 2026', 3, 11780, 'Livrée'], ['10317', '14 novembre 2026', 2, 6270, 'Livrée']];
  const champ = (n, l, t = 'text', extra = '') => `<label class="fld"><span>${l}</span><input name="${n}" type="${t}" placeholder=" " ${extra}></label>`;
  R['compte'] = (sub) => {
    const a = ACC();
    if (!a) {
      const creer = sub === 'creer';
      return page(false, '', `<section class="x-ac">${fil([['Accueil', '#/'], ['Mon compte']])}<h1>${creer ? 'Créer votre compte' : 'Connexion'}</h1><p class="x-sub">Connectez-vous ou créez un compte pour suivre vos commandes et retrouver vos favoris.</p>
<div class="x-ac-g"><div class="x-card"><div class="x-tabs"><a href="#/compte" class="${creer ? '' : 'on'}">Connexion</a><a href="#/compte/creer" class="${creer ? 'on' : ''}">Création de compte</a></div>
<form class="x-f" data-x="${creer ? 'creer' : 'login'}" novalidate>${creer ? `<div class="r2">${champ('prenom', 'Prénom *', 'text', 'autocomplete="given-name"')}${champ('nom', 'Nom *', 'text', 'autocomplete="family-name"')}</div>` : ''}${champ('email', 'Adresse e-mail *', 'email', 'autocomplete="email"')}${champ('mdp', 'Mot de passe *', 'password', creer ? 'autocomplete="new-password"' : 'autocomplete="current-password"')}
${creer ? '<label class="chk"><input type="checkbox" checked>Recevoir les recettes du chef et l’ouverture des récoltes, une fois par mois</label>' : '<a class="x-lk" href="#/compte" data-a="pwlost">Vous avez oublié votre mot de passe ?</a>'}<p class="x-err" hidden>Merci d’indiquer votre adresse e-mail et votre mot de passe.</p><button class="btn n full">${creer ? 'Créer mon compte' : 'Se connecter'}<i>${I.arrow}</i></button></form></div>
<div class="x-card"><h2>Suivre votre commande</h2><p>Vous avez commandé sans compte ? Retrouvez votre commande avec son numéro et l’e-mail utilisé.</p><form class="x-f" data-x="suivi" novalidate>${champ('num', 'Numéro de commande')}${champ('em', 'E-mail de la commande', 'email')}<button class="btn o full">Suivre ma commande<i>${I.arrow}</i></button></form>
<div class="x-pro"><h2>Vous êtes un professionnel ?</h2><p>Restaurateurs, épiceries fines, export : un interlocuteur dédié et des formats adaptés.</p>${btn('Espace professionnel', '#/les-usages', 'o')}</div></div></div></section>`);
    }
    const tab = ['commandes', 'adresses', 'favoris', 'infos'].includes(sub) ? sub : 'commandes';
    const o = store.get('order', null), c = client;
    const cmds = (o && o.num ? [[String(o.num), 'Aujourd’hui', (o.items || []).reduce((s, l) => s + (l.q || 1), 0), +o.tot || 0, 'En préparation']] : []).concat(DEMO);
    const ps = fav.map((id) => P[id]).filter(Boolean);
    let body = '';
    if (tab === 'commandes') body = `<h2>Mes commandes</h2><div class="x-orders">${cmds.map(([n, d, q, t, st]) => `<div class="x-or"><div><small>Commande</small><b>N° ${n}</b></div><div><small>Date</small>${d}</div><div><small>Articles</small>${q}</div><div><small>Total</small>${eur(t)}</div><div><span class="x-st${st === 'Livrée' ? '' : ' on'}">${st}</span></div></div>`).join('')}</div><p class="x-note">Les commandes passées s’affichent ici, avec leur suivi Chronopost.</p>`;
    if (tab === 'adresses') body = `<h2>Mes adresses</h2><div class="x-adr"><div class="x-card"><small>Adresse principale</small>${c.adresse ? `<p>${esc(c.prenom)} ${esc(c.nom)}<br>${esc(c.adresse)}<br>${esc(c.cp)} ${esc(c.ville)}<br>${esc(c.pays || 'France')}</p>` : `<p>${esc(a.prenom)} ${esc(a.nom || '')}<br>Aucune adresse enregistrée pour l’instant.</p>`}<a class="x-lk" href="#/livraison">Modifier</a></div><button type="button" class="x-card x-add" data-a="x-soon">+ Ajouter une adresse</button></div>`;
    if (tab === 'favoris') body = `<h2>Mes favoris</h2>${ps.length ? `<div class="grid">${ps.slice(0, 6).map(card).join('')}</div>` : '<p class="x-note">Aucun favori pour l’instant. Touchez le cœur d’un produit pour le garder ici.</p>'}${btn('Voir tous mes favoris', '#/favoris', 'o')}`;
    if (tab === 'infos') body = `<h2>Mes informations</h2><form class="x-f x-infos" data-x="infos" novalidate><div class="r2"><label class="fld"><span>Prénom</span><input name="prenom" value="${esc(a.prenom || '')}" placeholder=" "></label><label class="fld"><span>Nom</span><input name="nom" value="${esc(a.nom || '')}" placeholder=" "></label></div><label class="fld"><span>Adresse e-mail</span><input name="email" type="email" value="${esc(a.email || '')}" placeholder=" "></label><label class="chk"><input type="checkbox" checked>Recevoir les recettes du chef et l’ouverture des récoltes</label><button class="btn n">Enregistrer<i>${I.arrow}</i></button></form>`;
    const T = [['commandes', 'Mes commandes'], ['adresses', 'Mes adresses'], ['favoris', 'Mes favoris'], ['infos', 'Mes informations']];
    return page(false, '', `<section class="bh"><div>${fil([['Accueil', '#/'], ['Mon compte']])}<div class="ey">Mon compte</div><h1>Bonjour ${esc(a.prenom || '')}</h1></div><div><p>Suivez vos commandes, gérez vos adresses et retrouvez vos favoris.</p></div></section>
<section class="sec x-dash"><nav class="x-side">${T.map(([k, l]) => `<a href="#/compte/${k}" class="${k === tab ? 'on' : ''}">${l}</a>`).join('')}<button type="button" data-a="logout">Se déconnecter</button></nav><div class="x-main">${body}</div></section>`);
  };

  /* ---------- 10. Page 404 ---------- */
  R['404'] = () => page(false, '', `<section class="x-404"><div class="ey">Erreur 404</div><h1 class="serif">Cette page s’est égarée<br>dans la truffière</h1><p>Elle a peut-être été déplacée, ou l’adresse contient une faute de frappe.</p><div class="x-acts">${btn('Retour à l’accueil', '#/')}${btn('Découvrir la boutique', '#/boutique', 'o')}</div></section>
<section class="sec"><div class="tete"><div><div class="ey">En attendant</div><h2>Nos incontournables</h2></div></div><div class="grid">${['truffes-noires-fraiches-entieres', 'kit-brouillade', 'coffret-indispensable', 'huile-olive-truffe'].map((x) => card(P[x])).join('')}</div></section>`);

  /* ---------- 8. Distinctions (À propos) ---------- */
  const aproposBase = R['a-propos'];
  const DIST = [['1996', 'Naissance de la maison', 'Au pied du mont Ventoux, berceau de la truffe noire de Provence.'], ['Le chef', 'Christian Étienne', 'Chef étoilé, Maître cuisinier de France, surnommé «&nbsp;le pape de la truffe&nbsp;».'], ['2016', 'Omelettes à la truffe primées', 'Distinction d’entreprise innovante pour nos omelettes à la truffe.'], ['2019', 'Label PME+', 'Démarche RSE évaluée chaque année par un organisme indépendant.'], ['IFS Food', 'Certification', 'Sécurité et qualité des aliments, maîtrise de la fabrication.']];
  R['a-propos'] = (a) => aproposBase(a).replace('<section class="sec" id="rse">', `<section class="sec x-dist"><div class="tete"><div><div class="ey">Distinctions</div><h2>Un savoir-faire récompensé</h2></div><p>Un savoir-faire unique qui nous vaut d’être récompensés par de multiples prix pour le style de nos créations.</p></div><div class="x-dl">${DIST.map(([k, t, p]) => `<div><small>${k}</small><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="sec" id="rse">`);

  /* ---------- 3. « Être averti » ---------- */
  const ntOpen = (id) => {
    const p = P[id]; if (!p) return;
    let w = $('.x-ntw');
    if (!w) { w = document.createElement('div'); w.className = 'x-ntw'; document.body.appendChild(w); }
    w.innerHTML = `<div class="x-ntv" data-a="nt-x"></div><aside class="x-nt" role="dialog" aria-modal="true" aria-labelledby="x-nt-t"><div class="x-nth"><h2 id="x-nt-t">Être averti</h2><button type="button" class="x-ntc" data-a="nt-x" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>
<div class="x-ntp"><span class="im"><img src="${p.img}" alt=""></span><div><b>${p.nm}</b><span>Catégorie&nbsp;I, 400&nbsp;g</span><span>Prochain arrivage</span></div></div>
<form class="x-f x-ntf" data-x="notify" novalidate><p class="x-req">* Champs obligatoires</p><label class="fld x-sel"><span>Civilité *</span><select name="civ" required><option value="" selected disabled hidden></option><option>Madame</option><option>Monsieur</option><option>Ne pas préciser</option></select></label>${champ('email', 'E-mail *', 'email', 'autocomplete="email" required')}
<p class="x-txt">Avec votre consentement, Truffières de Rabasse utilise votre adresse e-mail uniquement pour vous prévenir du prochain arrivage de ce produit.</p><label class="chk"><input type="checkbox">J’accepte de recevoir aussi les actualités de Truffières de Rabasse</label><p class="x-err" hidden>Merci de choisir une civilité et d’indiquer votre e-mail.</p><button class="btn n full">Recevoir une notification<i>${I.arrow}</i></button></form>
<div class="x-ntok" hidden><h3>C’est noté.</h3><p>Nous vous écrivons dès le prochain arrivage de truffes entières de 400&nbsp;g. Les pièces de cette taille partent vite : la notification est envoyée à toute la liste en même temps.</p><button type="button" class="btn o full" data-a="nt-x">Continuer mes achats<i>${I.arrow}</i></button></div></aside>`;
    requestAnimationFrame(() => w.classList.add('on'));
    if (window.__lenis) window.__lenis.stop();
    setTimeout(() => { const s = w.querySelector('select'); if (s) s.focus(); }, 350);
  };
  const ntClose = () => { const w = $('.x-ntw'); if (!w) return; w.classList.remove('on'); if (window.__lenis) window.__lenis.start(); };

  /* ---------- Aperçu du panier au survol (ordinateur) ---------- */
  const mc = document.createElement('div'); mc.className = 'x-mc'; mc.setAttribute('role', 'dialog'); mc.setAttribute('aria-label', 'Aperçu du panier'); document.body.appendChild(mc);
  let mcT = 0;
  const bureau = () => matchMedia('(min-width:961px) and (hover:hover)').matches;
  const mcBuild = () => {
    const t = totals(), rest = 7500 - t.sub;
    mc.innerHTML = `<div class="x-mc-in">${cart.length ? `<p class="x-mc-t">Votre panier <span>(${t.n})</span></p><div class="x-mc-l" data-lenis-prevent>${cart.map((l) => { const x = lineInfo(l); return `<div class="x-mc-i"><a class="im" href="#/produit/${l.id}" aria-label="${esc(x.p.nm)}"><img src="${x.img}" alt=""></a><div><a href="#/produit/${l.id}"><b>${x.p.nm}</b></a><span>${x.d}</span><span>Quantité : ${l.q}</span><button type="button" data-a="mc-rm" data-k="${l.key}">Retirer</button></div><em>${eur(x.unit * l.q)}</em></div>`; }).join('')}</div>
<p class="x-mc-s">${rest <= 0 ? 'La livraison vous est offerte.' : `Plus que <b>${eur(rest)}</b> pour profiter de la livraison offerte.`}</p><div class="x-mc-tot"><span>Sous-total</span><b>${eur(t.sub)}</b></div><a class="btn n full" href="#/livraison">Commander<i>${I.arrow}</i></a><a class="btn o full" href="#/panier">Voir le panier<i>${I.arrow}</i></a>`
      : `<p class="x-mc-t">Votre panier est vide</p><p class="x-mc-e">La truffe noire fraîche de Provence est de saison, de mi-novembre à mars.</p><a class="btn n full" href="#/boutique">Découvrir la boutique<i>${I.arrow}</i></a>`}</div>`;
    if (window.__plusTr) window.__plusTr(mc);
  };
  const mcPlace = () => { const a = $('.nav .pan'); if (!a) return; const r = a.getBoundingClientRect(); mc.style.top = Math.round(r.bottom + 8) + 'px'; mc.style.right = Math.max(16, Math.round(innerWidth - r.right - 24)) + 'px'; };
  const mcOpen = () => { if (!bureau() || /^#\/(livraison|paiement|confirmation)/.test(location.hash)) return; clearTimeout(mcT); mcBuild(); mcPlace(); mc.classList.add('on'); };
  const mcClose = (now) => { clearTimeout(mcT); mcT = setTimeout(() => mc.classList.remove('on'), now ? 0 : 220); };
  document.addEventListener('mouseover', (e) => { if (e.target.closest && e.target.closest('.nav .pan')) mcOpen(); });
  document.addEventListener('mouseout', (e) => { if (e.target.closest && e.target.closest('.nav .pan') && !(e.relatedTarget && e.relatedTarget.closest && (e.relatedTarget.closest('.x-mc') || e.relatedTarget.closest('.nav .pan')))) mcClose(); });
  mc.addEventListener('mouseenter', () => clearTimeout(mcT));
  mc.addEventListener('mouseleave', () => mcClose());
  addEventListener('hashchange', () => mcClose(true));
  addEventListener('scroll', () => { if (mc.classList.contains('on')) mcPlace(); }, { passive: true });
  mc.addEventListener('wheel', (e) => { if (!e.target.closest('.x-mc-l')) { e.preventDefault(); e.stopPropagation(); } else e.stopPropagation(); }, { passive: false });

  /* ---------- Clics ---------- */
  const rerender = () => { const y = scrollY; render(); scrollTo(0, y); };
  const majFav = () => $$('.fav-n').forEach((b) => { b.textContent = fav.length || ''; });

  /* ---------- Paiement express (feuille simulée) ---------- */
  const xpClose = () => { const w = $('.x-xpw'); if (!w) return; w.classList.remove('on'); if (window.__lenis) window.__lenis.start(); };
  const xpOpen = (m) => {
    const bp = $('.fp .buy .bp');
    let sub = totals().sub;
    if (location.hash.startsWith('#/produit') && bp) sub = Math.round(parseFloat(bp.textContent.replace(/[^\d,]/g, '').replace(',', '.')) * 100) || 0;
    const ship = sub >= 7500 || sub === 0 ? 0 : 1400, montant = eur(sub + ship);
    const ap = m === 'apple';
    let w = $('.x-xpw');
    if (!w) { w = document.createElement('div'); w.className = 'x-xpw'; document.body.appendChild(w); }
    w.innerHTML = `<div class="x-xpv" data-a="xp-x"></div><div class="x-xp ${ap ? 'ap' : 'gp'}" role="dialog" aria-modal="true" aria-label="${ap ? 'Apple Pay' : 'Google Pay'}">
<div class="x-xph"><span class="x-xpl">${ap ? XP_APPLE + '<b>Pay</b>' : XP_G + '<b>Pay</b>'}</span><button type="button" class="x-xpc" data-a="xp-x" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
<div class="x-xpb">
<div class="x-xpr"><small>Carte</small><span>Visa •••• 4417</span></div>
<div class="x-xpr"><small>Livraison</small><span>Chronopost à domicile<em>${ship ? eur(ship) : 'Offerte'}</em></span></div>
<div class="x-xpr"><small>Contact</small><span>Votre e-mail ${ap ? 'Apple' : 'Google'}</span></div>
<div class="x-xpt"><span>Payer à Truffières de Rabasse</span><b>${montant}</b></div>
</div>
<button type="button" class="x-xpgo" data-a="xp-go">${ap ? 'Confirmer avec Face ID' : 'Continuer'}</button>
<p class="x-xpn">Prototype : aucun paiement réel.</p>
<div class="x-xpok" hidden><span class="x-xpck"></span><b>Paiement simulé</b><small>Sur le site en ligne, la commande serait confirmée ici en un geste.</small></div>
</div>`;
    if (window.__plusTr) window.__plusTr(w);
    requestAnimationFrame(() => w.classList.add('on'));
    if (window.__lenis) window.__lenis.stop();
    setTimeout(() => { const b = $('.x-xpgo', w); if (b) b.focus(); }, 300);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    const d = a.dataset, act = d.a;
    if (act === 'fav') { setTimeout(() => { majFav(); if (document.body.dataset.r === 'favoris' || (document.body.dataset.r === 'compte' && location.hash.includes('favoris'))) rerender(); else if (fav.includes(d.id)) toast('Ajouté à vos favoris', false); }, 0); }
    else if (act === 'notify') { e.preventDefault(); ntOpen(d.id); }
    else if (act === 'xpay') { e.preventDefault(); xpOpen(d.m); }
    else if (act === 'xp-x') { e.preventDefault(); xpClose(); }
    else if (act === 'xp-go') { e.preventDefault(); const w = $('.x-xpw'); if (w) { $('.x-xpok', w).hidden = false; w.querySelector('.x-xp').classList.add('ok'); setTimeout(xpClose, 2200); } }
    else if (act === 'nt-x') { e.preventDefault(); ntClose(); }
    else if (act === 'gift') { store.set('gift', a.checked); setTimeout(rerender, 0); }
    else if (act === 'mc-rm') { e.preventDefault(); cart = cart.filter((x) => x.key !== d.k); saveCart(); mcBuild(); if (/^#\/panier/.test(location.hash)) rerender(); }
    else if (act === 'login') { e.preventDefault(); const f = a.closest('form'); const em = f && f.querySelector('input[type=email]'); if (!em || !em.value.trim()) { if (em) em.focus(); toast('Indiquez votre adresse e-mail', false); return; } login(em.value.trim()); }
    else if (act === 'pwlost') { e.preventDefault(); toast('Un lien de réinitialisation sera envoyé à votre adresse e-mail', false); }
    else if (act === 'logout') { store.set('acc', null); location.hash = '#/compte'; render(); }
    else if (act === 'x-soon') { toast('Disponible à la mise en ligne du site', false); }
    else if (act === 'lang') { e.preventDefault(); setLang(LANG === 'en' ? 'fr' : 'en'); }
  });
  const login = (email, prenom, nom) => {
    const p0 = prenom || email.split('@')[0].split(/[._-]/)[0];
    store.set('acc', { email, prenom: p0.charAt(0).toUpperCase() + p0.slice(1), nom: nom || '' });
    if (document.activeElement) document.activeElement.blur();
    if (location.hash.startsWith('#/compte')) { location.hash = '#/compte/commandes'; } else location.hash = '#/compte';
  };
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('form[data-x]'); if (!f) return;
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f)), k = f.dataset.x, err = f.querySelector('.x-err');
    if (k === 'login' || k === 'creer') { if (!v.email || !v.mdp || (k === 'creer' && !v.prenom)) { if (err) err.hidden = false; return; } login(v.email.trim(), v.prenom, v.nom); }
    else if (k === 'suivi') toast(v.num ? 'Commande n° ' + v.num + ' : en préparation' : 'Indiquez votre numéro de commande', false);
    else if (k === 'infos') { store.set('acc', { ...ACC(), ...v }); toast('Vos informations sont enregistrées', false); rerender(); }
    else if (k === 'near') { const ok = f.parentNode.querySelector('.x-ok'); if (!v.ville) { f.querySelector('input').focus(); return; } f.hidden = true; if (ok) ok.hidden = false; }
    else if (k === 'notify') { if (!v.civ || !v.email) { if (err) err.hidden = false; return; } f.hidden = true; const ok = f.parentNode.querySelector('.x-ntok'); ok.hidden = false; ok.querySelector('button').focus(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { ntClose(); mcClose(true); xpClose(); } });

  /* ---------- 2. Version anglaise ---------- */
  let LANG = store.get('lang', 'fr') === 'en' ? 'en' : 'fr';
  const EN = window.__EN || {};
  const norm = (s) => s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const PAGES_EN = ['', 'boutique', 'produit', 'panier', 'livraison', 'paiement', 'confirmation', 'favoris', 'compte', '404'];
  const tr = (root) => {
    if (LANG !== 'en' || !root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) ? 2 : 1) });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach((n) => { const k = norm(n.nodeValue); if (!k) return; const v = trTxt(k); if (v !== k) { const lead = n.nodeValue.match(/^\s*/)[0], trail = n.nodeValue.match(/\s*$/)[0]; n.nodeValue = lead + v + trail; } });
    $$('[aria-label],[placeholder],[title]', root).forEach((el) => ['aria-label', 'placeholder', 'title'].forEach((at) => { const v = el.getAttribute(at); if (v) { const t = trTxt(norm(v)); if (t !== norm(v)) el.setAttribute(at, t); } }));
  };
  window.__plusTr = tr;
  /* Prix à l’anglaise : 92,50 € → €92.50 */
  const prixEN = (t) => t.replace(/(\d{1,3}(?:[\s\u00a0\u202f]\d{3})*),(\d{2})[\s\u00a0\u202f]?€/g, (m, e, c) => '€' + e.replace(/[\s\u00a0\u202f]/g, ',') + '.' + c).replace(/(\d+)[\s\u00a0\u202f]€/g, '€$1');
  function trTxt(k) {
    let v = EN[k];
    if (v === undefined) for (const [rx, to] of (window.__EN_RX || [])) { if (rx.test(k)) { v = k.replace(rx, to); break; } }
    if (v === undefined) v = k;
    return /\d[\s\u00a0\u202f]?€/.test(v) ? prixEN(v) : v;
  }
  const setLang = (l) => { LANG = l; store.set('lang', l); document.documentElement.lang = l; rerender(); };
  document.documentElement.lang = LANG;

  /* Barre d'achat collante : bouton à la largeur du bouton principal de la fiche */
  const majBuyW = () => { const b = $('.fp .buy .btn'); if (b && b.offsetWidth) document.documentElement.style.setProperty('--buyw', b.offsetWidth + 'px'); };
  window.addEventListener('resize', majBuyW);
  /* ---------- Après chaque rendu ---------- */
  window.__plusApres = (r) => {
    document.body.classList.toggle('en', LANG === 'en');
    $$('.lang').forEach((b) => b.setAttribute('aria-label', LANG === 'en' ? 'Version française' : 'English version'));
    $$('.mn-lang .lg-txt').forEach((s) => { s.textContent = LANG === 'en' ? 'Version française' : 'English version'; });
    const a = ACC();
    const panel = $('.accp-in');
    if (a && panel) panel.innerHTML = `<p class="accp-t">Bonjour ${esc(a.prenom || '')}</p><div class="x-accl"><a href="#/compte/commandes">Mes commandes</a><a href="#/compte/adresses">Mes adresses</a><a href="#/favoris">Mes favoris</a><a href="#/compte/infos">Mes informations</a></div><button type="button" class="accp-b g" data-a="logout">Se déconnecter</button>`;
    majFav();
    if (r === 'produit') { majBuyW(); setTimeout(majBuyW, 400); }
    if (r && !R[r] && TITLES['404']) document.title = TITLES['404'] + ' | Truffières de Rabasse';
    if (LANG === 'en') {
      if (!PAGES_EN.includes(r || '')) { const h = $('#app > header'); if (h && !$('.x-enb')) h.insertAdjacentHTML('afterend', '<div class="x-enb">This page is being translated. You are viewing the French version.</div>'); }
      if (r === 'produit') { const acc = $('.fp .acc'); if (acc && !$('.x-enp')) acc.insertAdjacentHTML('beforebegin', '<p class="x-enp">Product descriptions are being translated into English.</p>'); }
      tr(document.getElementById('app'));
      $$('body > :not(#app):not(script)').forEach((el) => tr(el));
      const t = document.title.split(' | '); if (t[1]) document.title = trTxt(t[0]) + ' | ' + t[1];
    }
  };
  /* Tiroir du panier, toasts : traduits à leur apparition */
  new MutationObserver((ms) => { if (LANG !== 'en') return; ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1 && !n.closest('#app')) tr(n); })); }).observe(document.body, { childList: true, subtree: true });
};
