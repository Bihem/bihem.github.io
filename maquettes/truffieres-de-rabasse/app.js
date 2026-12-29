/* Prototype cliquable — Truffières de Rabasse, refonte v6 par Dikenga Design */
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const ic = (d, extra = '') => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" ${extra}>${d}</svg>`;
const icb = (k, dark, fill) => `<span class="icb${dark ? ' dk' : ''}${fill ? ' fill' : ''}">${I[k]}</span>`;
const I = {
  insta: ic('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none"/>'),
  li: ic('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.6v.1M11.5 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M11.5 10.5V16"/>'),
  fb: ic('<path d="M15.5 3H13a4 4 0 0 0-4 4v3H6.5v3.5H9V21h3.5v-7.5H15l.6-3.5h-3.1V7.6c0-.6.4-1.1 1.1-1.1h1.9z"/>'),
  cadeau: ic('<path d="M4.5 11v9.5h15V11"/><path d="M3.5 7.5h17V11h-17z"/><path d="M12 7.5v13"/><path d="M12 7.5c-.6-2.6-2.4-4.2-4-4-1.4.2-1.6 2 0 3 1 .6 2.6 1 4 1z"/><path d="M12 7.5c.6-2.6 2.4-4.2 4-4 1.4.2 1.6 2 0 3-1 .6-2.6 1-4 1z"/>', 'stroke-linecap="round" stroke-linejoin="round"'),
  paiement: ic('<rect x="2.5" y="4.5" width="16" height="11" rx="1.5"/><path d="M2.5 8.5h16M5.5 12.5h4"/><rect class="msk" x="13.5" y="14" width="8" height="6.5" rx="1.2"/><path d="M15.5 14v-1.6a2 2 0 0 1 4 0V14"/><path d="M17.5 16.6v1.4"/>', 'stroke-linecap="round" stroke-linejoin="round"'),
  sceau: ic('<path d="M12 3.3 Q13.85 1.41 14.69 3.91 Q17.17 3.01 16.85 5.63 Q19.48 5.9 18.04 8.12 Q20.3 9.5 18.04 10.88 Q19.48 13.1 16.85 13.37 Q17.17 15.99 14.69 15.09 Q13.85 17.59 12 15.7 Q10.15 17.59 9.31 15.09 Q6.83 15.99 7.15 13.37 Q4.52 13.1 5.96 10.88 Q3.7 9.5 5.96 8.12 Q4.52 5.9 7.15 5.63 Q6.83 3.01 9.31 3.91 Q10.15 1.41 12 3.3z"/><circle cx="12" cy="9.5" r="4.3"/><path d="m10.1 9.6 1.3 1.3 2.6-2.7"/><path d="M8.6 15.9 7.4 21.5l2.3-1.1 1.4 2 .6-5.1"/><path d="m15.4 15.9 1.2 5.6-2.3-1.1-1.4 2-.6-5.1"/>', 'stroke-linecap="round" stroke-linejoin="round"'),
  laurier: ic('<path d="M10.97 18.93A7.4 7.4 0 0 1 8.3 5.19"/><path d="M13.03 18.93A7.4 7.4 0 0 0 15.7 5.19"/><path d="M7.76 17.66Q5.93 16.06 3.87 17.35Q5.7 18.95 7.76 17.66z"/><path d="M5.05 14.13Q4.47 11.77 2.04 11.65Q2.62 14.01 5.05 14.13z"/><path d="M4.85 9.68Q5.73 7.42 3.81 5.93Q2.93 8.19 4.85 9.68z"/><path d="M7.24 5.93Q9.26 4.58 8.55 2.26Q6.53 3.61 7.24 5.93z"/><path d="M16.24 17.66Q18.3 18.95 20.13 17.35Q18.07 16.06 16.24 17.66z"/><path d="M18.95 14.13Q21.38 14.01 21.96 11.65Q19.53 11.77 18.95 14.13z"/><path d="M19.15 9.68Q21.07 8.19 20.19 5.93Q18.27 7.42 19.15 9.68z"/><path d="M16.76 5.93Q17.47 3.61 15.45 2.26Q14.74 4.58 16.76 5.93z"/><path d="M10 19.6c.8-.2 1.5-.1 2 .4.5-.5 1.2-.6 2-.4"/>', 'stroke-linecap="round" stroke-linejoin="round"'),
  brin: ic('<path d="M5.5 21C9 16 12.5 10 18 3.5"/><path d="M8.4 17.1Q9.86 13.59 7.03 11.05Q5.57 14.56 8.4 17.1z"/><path d="M10.56 14.04Q13.9 15.86 16.72 13.31Q13.38 11.49 10.56 14.04z"/><path d="M12.72 10.98Q14.18 7.47 11.35 4.93Q9.89 8.44 12.72 10.98z"/><path d="M14.88 7.92Q18.22 9.74 21.04 7.19Q17.7 5.37 14.88 7.92z"/><path d="M17.6 4.1Q20.04 2.86 19.96 0.72Q17.92 1.36 18 3.5z"/>', 'stroke-linecap="round" stroke-linejoin="round"'),
  trophee: ic('<path d="M7.5 3.5h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 5H5.2a.7.7 0 0 0-.7.7c0 2.2 1.4 3.9 3.4 4.3"/><path d="M16.5 5h2.3a.7.7 0 0 1 .7.7c0 2.2-1.4 3.9-3.4 4.3"/><path d="M12 13v3.5"/><path d="M9 20.5c0-2.2 1.3-4 3-4s3 1.8 3 4z"/><path d="M7.5 20.5h9"/>', 'stroke-linecap="round" stroke-linejoin="round"'),
  arrow: ic('<path d="M4 12h16M14 6l6 6-6 6"/>'),
  search: ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M5 20.5c1.4-3.6 3.9-5.5 7-5.5s5.6 1.9 7 5.5"/>'),
  bag: ic('<path d="M6 7h12l1 14H5L6 7z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'),
  truck: ic('<path d="M2.5 6.5h11v10h-11z"/><path d="M13.5 9.5h4l3 3.2v3.8h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  lock: ic('<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'),
  leaf: ic('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>'),
  heart: ic('<path d="M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3z"/>'),
  check: ic('<path d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10v-6L12 2.5z"/><path d="m8.8 12 2.2 2.2 4.4-4.4"/>'),
  tick: ic('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  cal: ic('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
  award: ic('<circle cx="12" cy="9" r="6"/><path d="m8.5 14.2-1.5 7.3 5-2.8 5 2.8-1.5-7.3"/>'),
  phone: ic('<path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.4a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
  mail: ic('<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/>'),
  pin: ic('<path d="M19.5 10c0 5.5-7.5 11.5-7.5 11.5S4.5 15.5 4.5 10a7.5 7.5 0 0 1 15 0z"/><circle cx="12" cy="10" r="2.6"/>'),
  menu: ic('<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>'),
};
const eur = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const btn = (label, href, cls = 'n', attrs = '') => `<a class="btn ${cls}" href="${href}" ${attrs}>${label}<i>${I.arrow}</i></a>`;

/* ---------- Panier (localStorage) ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('rabasse-' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('rabasse-' + k, JSON.stringify(v)); } catch {} },
};
let cart = store.get('cart', []);
let fav = store.get('fav', []);
/* Données relues depuis le navigateur : on ne garde que ce qui est valide (stockage abîmé ou ancien format) */
const ligneOk = (l) => l && typeof l === 'object' && P[l.id] && Number.isInteger(+l.q) && +l.q > 0 && +l.q < 1000 && (!P[l.id].fresh || (Number.isFinite(+l.w) && +l.w > 0 && +l.w <= 5000));
const nettoyerLignes = (a) => (Array.isArray(a) ? a.filter(ligneOk).map((l) => ({ ...l, q: +l.q, ...(P[l.id].fresh ? { w: +l.w } : {}), key: typeof l.key === 'string' && l.key ? l.key : l.id + (P[l.id].fresh ? '-' + l.w : '') })) : []);
cart = nettoyerLignes(cart);
fav = Array.isArray(fav) ? fav.filter((x) => typeof x === 'string' && P[x]) : [];
const lineInfo = (l) => {
  const p = P[l.id];
  if (l.id === 'carte-cadeau') return { p, unit: (l.w || 50) * 100, d: 'E-carte de ' + (l.w || 50) + '&nbsp;€', img: p.img };
  if (p.fresh) {
    const g = PER_G[l.id];
    return { p, unit: g * l.w, d: (l.id.includes('morceaux') ? 'Catégorie&nbsp;II, ' : 'Catégorie&nbsp;I, ') + l.w + ' g', img: p.img };
  }
  return { p, unit: p.pr, d: p.fmt, img: p.img };
};
/* Paiement express (maquette) : Apple Pay, Google Pay, PayPal */
const XP_APPLE = '<svg class="xp-a" viewBox="0 0 814 1000" aria-hidden="true"><path d="M788 341c-6 4-108 62-108 190 0 148 130 200 134 202-1 3-21 72-69 142-43 62-88 124-156 124s-86-40-164-40c-77 0-104 41-166 41s-106-57-156-127C45 791 0 666 0 548 0 358 124 257 246 257c65 0 119 43 160 43 39 0 100-45 174-45 28 0 130 3 208 86ZM554 160c31-36 52-87 52-137 0-7-1-14-2-20-49 2-108 33-143 74-28 32-54 82-54 134 0 8 1 15 2 18 3 0 8 1 13 1 45 0 101-30 132-70Z"/></svg>';
const XP_G = '<svg class="xp-g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.7v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.2Z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.5 46 24 46Z"/><path fill="#FBBC05" d="M11.8 28.3c-.4-1.3-.7-2.7-.7-4.3s.3-3 .7-4.3V14H4.5C3 17 2 20.4 2 24s1 7 2.5 10l7.3-5.7Z"/><path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.2 29.9 2 24 2 15.5 2 8.1 6.9 4.5 14l7.3 5.7c1.7-5.2 6.5-9 12.2-9Z"/></svg>';
const XP_PP = '<span class="xp-ppl" role="img" aria-label="PayPal"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#009CDE" d="M21.222 6.917a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"/><path fill="#003087" d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"/></svg><b aria-hidden="true"><i>Pay</i>Pal</b></span>';
const xpay = (pp, google = true, label = '') => `<div class="xpay${google ? '' : ' xp2'}" role="group" aria-label="Paiement express"><button type="button" class="xp" data-a="xpay" data-m="apple" aria-label="Payer avec Apple Pay">${label ? `<em class="xp-t">${label}</em>` : ''}${XP_APPLE}<span>Pay</span></button>${google ? `<button type="button" class="xp" data-a="xpay" data-m="google" aria-label="Payer avec Google Pay">${XP_G}<span>Pay</span></button>` : ''}${pp}</div>`;
const totals = () => {
  const sub = cart.reduce((a, l) => a + lineInfo(l).unit * l.q, 0);
  const ship = sub >= 7500 || sub === 0 ? 0 : 1400;
  return { sub, ship, tot: sub + ship, n: cart.reduce((a, l) => a + l.q, 0) };
};
const saveCart = () => { store.set('cart', cart); const b = $('.pan b'); if (b) b.textContent = totals().n; const m = document.querySelector('.mbar-n'); if (m) m.textContent = totals().n; };
function addToCart(id, q = 1, w) {
  const key = id + (w ? '-' + w : '');
  const l = cart.find((x) => x.key === key);
  if (l) l.q += q; else cart.push({ key, id, w, q });
  saveCart();
  document.querySelectorAll('.pan b').forEach((b) => { b.textContent = totals().n; });
  tiroir(key);
}
/* Panier en panneau latéral (façon maisons de luxe) : s'ouvre à droite après chaque ajout */
function tiroir(key) {
  const l = cart.find((x) => x.key === key); if (!l) return;
  const x = lineInfo(l), t = totals(), rest = 7500 - t.sub;
  let w = $('.tir-w');
  if (!w) { w = document.createElement('div'); w.className = 'tir-w'; w.innerHTML = '<div class="tir-v" data-a="tir-x"></div><aside class="tir" role="dialog" aria-modal="true" aria-labelledby="tir-t" tabindex="-1"></aside>'; document.body.appendChild(w); }
  w.querySelector('.tir').innerHTML = `<div class="tir-h"><h2 id="tir-t">Ajouté à votre panier</h2><button type="button" class="tir-x" data-a="tir-x" aria-label="Fermer le panier"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>
<div class="tir-it"><a class="tir-im" href="#/produit/${l.id}"><span class="bl${blS(x.p.fx, x.img)}"><img class="${x.p.fx || ''}" src="${x.img}" alt=""></span></a><div><b>${x.p.nm}</b><span>${x.d}</span><span>Quantité : ${l.q}</span><em>${eur(x.unit * l.q)}</em></div></div>
<div class="tir-ship">${rest <= 0 ? 'La livraison Chronopost vous est offerte.' : `Plus que <b>${eur(rest)}</b> pour profiter de la livraison offerte.`}<div class="bar2"><i style="width:${Math.min(100, (t.sub / 7500) * 100)}%"></i></div></div>
<div class="tir-tot"><span>Sous-total, ${t.n} article${t.n > 1 ? 's' : ''}</span><b>${eur(t.sub)}</b></div>
<div class="tir-b">${btn('Commander', '#/livraison', 'n full')}${btn('Voir le panier', '#/panier', 'ghost full')}<button type="button" class="tir-c" data-a="tir-x">Continuer mes achats</button></div>
${x.p.fresh ? '<p class="tir-n">Truffe fraîche expédiée du lundi au jeudi matin. À conserver au réfrigérateur, entre 2 °C et 5 °C.</p>' : ''}`;
  if (window.__lenis) window.__lenis.stop();
  w.__prev = document.activeElement;
  requestAnimationFrame(() => { w.classList.add('on'); setTimeout(() => w.querySelector('.tir').focus({ preventScroll: true }), 50); });
}
function tiroirFermer() { const w = $('.tir-w'); if (!w || !w.classList.contains('on')) return; w.classList.remove('on'); if (window.__lenis) window.__lenis.start(); if (w.__prev && w.__prev.focus) w.__prev.focus({ preventScroll: true }); }
addEventListener('hashchange', tiroirFermer);
addEventListener('keydown', (e) => { if (e.key === 'Escape') tiroirFermer(); });

let tt;
function toast(msg, cartLink = true) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
  t.innerHTML = `<span>${esc(msg)}</span>${cartLink ? '<a href="#/panier">Voir le panier</a>' : ''}`;
  t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200);
}

/* ---------- Gabarits communs ---------- */
const LINKS = [['La truffe', '#/la-truffe'], ['Les usages', '#/les-usages'], ['À propos', '#/a-propos'], ['Recettes', '#/recettes'], ['Journal', '#/journal'], ['Contact', '#/contact'], ['Boutique', '#/boutique']];
const logo = (w) => `<a class="logo${w ? ' w' : ''}" href="#/" aria-label="Truffières de Rabasse, accueil"><img src="${IMG.LOGO}" alt="Truffières de Rabasse"></a>`;
const nav = (dark, act) => `<header class="nav${dark ? ' ovl' : ''}">${logo(dark)}
<nav>${LINKS.map(([l, h]) => `<a href="${h}" class="${l === act ? 'on' : ''}">${l}</a>`).join('')}</nav>
<div class="d"><button type="button" class="srch" data-a="srch" aria-label="Rechercher" aria-haspopup="dialog">${I.search}</button><div class="accw hide-m"><a href="#/compte" aria-label="Mon compte" aria-haspopup="true">${I.user}</a><div class="accp" role="dialog" aria-label="Votre compte"><div class="accp-in"><p class="accp-t">Votre compte</p><form class="accp-f" onsubmit="return false"><label class="accp-l"><span>Adresse e-mail *</span><input type="email" autocomplete="email" required></label><label class="accp-l"><span>Mot de passe *</span><input type="password" autocomplete="current-password" required><button type="button" class="accp-eye" data-a="pw" aria-label="Afficher le mot de passe"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg></button></label><a class="accp-ou" href="#/compte" data-a="pwlost">Vous avez oublié votre mot de passe ?</a><button type="button" class="accp-b n" data-a="login">Se connecter</button></form><p class="accp-t accp-s">Nouveau client</p><a class="accp-b g" href="#/compte/creer">Créer votre compte</a><p class="accp-pro">Vous êtes un professionnel ? <a href="#/les-usages">Espace pro</a></p></div></div></div><a class="pan" href="#/panier" aria-label="Panier">${I.bag}<b>${totals().n}</b></a><button class="burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mnav" data-a="menu"><span></span><span></span><span></span></button></div>${megaHTML()}</header>
<div class="mnav" id="mnav"><span class="mnav-t">Menu</span><div class="mn-l">${mnavItems(act)}</div><div class="mnav-f"><a href="#/contact/carte">${I.pin}<span>Nous trouver</span></a><a href="#/compte">${I.user}<span>Mon compte</span></a><a href="#/favoris">${I.heart}<span>Mes favoris</span></a><button type="button" class="mn-lang" data-a="lang">${I.leaf}<span class="lg-txt">English version</span></button><a href="#/contact">${I.mail}<span>Nous contacter</span></a><a href="tel:+33490020120">${I.phone}<span>04 90 02 01 20</span></a><div class="mnav-soc" aria-label="Nous suivre"><a href="https://www.instagram.com/truffieres_de_rabasse/" target="_blank" rel="noopener" aria-label="Instagram (nouvel onglet)">${I.insta}</a><a href="https://www.facebook.com/truffieres?locale=fr_FR" target="_blank" rel="noopener" aria-label="Facebook (nouvel onglet)">${I.fb}</a><a href="https://www.linkedin.com/company/truffieres-de-rabasse/posts/" target="_blank" rel="noopener" aria-label="LinkedIn (nouvel onglet)">${I.li}</a></div></div></div>`;
const club = `<section class="nlr" aria-labelledby="nlr-t"><div class="ey">Le club des amateurs</div><h2 id="nlr-t">Dans les coulisses de la truffe</h2><p class="nlr-o">Tests produits, expériences culinaires, astuces de professionnels et actualités de la saison : rejoignez le club des amateurs Truffières&nbsp;de&nbsp;Rabasse.</p>
<div class="club-f"><form data-a="club" novalidate><label class="sr" for="club-mail">Votre adresse e-mail</label><input id="club-mail" name="email" type="email" required autocomplete="email" placeholder="Adresse e-mail" aria-describedby="club-msg club-rgpd"><button class="btn" type="submit">S’inscrire</button></form>
<p class="club-msg" id="club-msg" role="status" aria-live="polite"></p><p class="club-rgpd" id="club-rgpd">Une lettre par mois au plus, désinscription en un clic. Vos données restent chez Truffières de Rabasse : <a href="#/legal/confidentialite">politique de confidentialité</a>.</p></div></section>`;
const foot = `<section class="reasw"><div class="reas">${[['cadeau', 'Livraison offerte', 'dès 75 € d’achat', 'Livraison et retours', '#/legal/cgv'], ['paiement', 'Paiement sécurisé', 'carte bancaire ou PayPal', 'Conditions de vente', '#/legal/cgv'], ['sceau', 'Certifié IFS Food', 'sécurité et qualité', 'Nos labels', '#/a-propos/labels']].map(([k, t, p, l, h]) => `<div><a class="ra" href="${h}" aria-label="${t}, ${p} : ${l}">${icb(k, false, true)}<p><b>${t}</b><span>${p}</span></p></a></div>`).join('')}</div><button type="button" class="reas-fl reas-p" data-a="reas-p" aria-label="Engagement précédent">${ic('<path d="m15 5-7 7 7 7"/>')}</button><button type="button" class="reas-fl reas-n" data-a="reas-n" aria-label="Engagement suivant">${ic('<path d="m9 5 7 7-7 7"/>')}</button></section>
<footer class="foot">
<div class="c"><div>${logo(true)}<p style="margin:18px 0 22px;max-width:36ch">Suivez-nous</p>
<address class="coord" aria-label="Nous suivre sur les réseaux sociaux"><a href="https://www.instagram.com/truffieres_de_rabasse/" target="_blank" rel="noopener" aria-label="Instagram (nouvel onglet)" title="Instagram">${I.insta}</a><a href="https://www.facebook.com/truffieres?locale=fr_FR" target="_blank" rel="noopener" aria-label="Facebook (nouvel onglet)" title="Facebook">${I.fb}</a><a href="https://www.linkedin.com/company/truffieres-de-rabasse/posts/" target="_blank" rel="noopener" aria-label="LinkedIn (nouvel onglet)" title="LinkedIn">${I.li}</a></address></div>
<div class="fc"><h5><button type="button" class="fb" aria-expanded="false">Boutique<i aria-hidden="true"></i></button></h5><div class="fl"><div><a href="#/boutique/fraiche">Truffe fraîche</a><a href="#/boutique/verrine">Truffes en verrine</a><a href="#/boutique/condiments">Huiles et condiments</a><a href="#/boutique/coffrets">Coffrets cadeaux</a></div></div></div>
<div class="fc"><h5><button type="button" class="fb" aria-expanded="false">La maison<i aria-hidden="true"></i></button></h5><div class="fl"><div><a href="#/a-propos">Notre histoire</a><a href="#/a-propos">Le chef</a><a href="#/la-truffe">Notre terroir</a><a href="#/recettes">Recettes</a><a href="#/journal">Journal</a></div></div></div>
<div class="fc"><h5><button type="button" class="fb" aria-expanded="false">Service client<i aria-hidden="true"></i></button></h5><div class="fl"><div><a href="#/legal/cgv">Livraison et retours</a><a href="#/produit/carte-cadeau">Carte cadeau</a><a href="#/les-usages">Espace professionnel</a><a href="#/contact">Contact</a><a href="#/compte">Mon compte</a></div></div></div><div class="fc fc-leg"><h5><button type="button" class="fb" aria-expanded="false">Informations légales<i aria-hidden="true"></i></button></h5><div class="fl"><div><a href="#/legal/mentions">Mentions légales</a><a href="#/legal/cgv">CGV</a><a href="#/legal/confidentialite">Confidentialité</a><a href="#/legal/cookies">Cookies</a><button type="button" class="lienck" data-a="ck-pref">Paramètres des cookies</button></div></div></div></div>
<div class="b"><span>© 2027 Truffières de Rabasse</span><nav class="leg" aria-label="Informations légales"><a href="#/legal/mentions">Mentions légales</a><a href="#/legal/cgv">CGV</a><a href="#/legal/confidentialite">Confidentialité</a><a href="#/legal/cookies">Cookies</a><button type="button" class="lienck" data-a="ck-pref">Paramètres des cookies</button></nav><a class="credit" href="https://dikengadesign.fr" target="_blank" rel="noopener" aria-label="Conçu par Dikenga Design">Conçu par <span class="pied-marque">DIKENGA<sup>®</sup></span></a></div></footer>`;
/* Méga-menu façon Hermès : une barre descend sous l'en-tête au survol des rubriques (ordinateur) */
const MEGA = () => [
  ['La truffe noire', IMG.COUPE, [['Les variétés', '#/la-truffe/varietes'], ['La truffière', '#/la-truffe/truffiere'], ['Du cavage au marché', '#/la-truffe/cavage'], ['Questions fréquentes', '#/la-truffe/faq']], [['Truffe fraîche', '#/boutique/fraiche'], ['Truffes en verrine', '#/boutique/verrine']]],
  ['Nos trois gammes', IMG.BAN2, [['La truffe à cuisiner', '#/boutique/fraiche'], ['Les aides culinaires', '#/boutique/condiments'], ['Les prêts à déguster', '#/boutique/aperitif']], [['Espace professionnel', '#/les-usages/pros']]],
  ['Christian Étienne', IMG.PORTRAIT, [['Notre histoire', '#/a-propos/histoire'], ['Le chef', '#/a-propos/chef'], ['Engagements RSE', '#/a-propos/rse'], ['Labels et certifications', '#/a-propos/labels']], []],
  ['Les recettes du chef', IMG.EPI, RECETTES.slice(0, 4).map((r) => [r[1], '#/recettes']), [['Toutes les recettes', '#/recettes']]],
  ['Le journal', IMG.TRUFFIERE, GUIDES.slice(0, 4).map((g) => [g[1], g[4]]), [['Tout le journal', '#/journal']]],
  ['Nous rendre visite', IMG.CONTACT, [['Nous écrire', '#/contact'], ['Nous trouver', '#/contact/carte'], ['Espace professionnel', '#/les-usages/pros']], [['04 90 02 01 20', 'tel:+33490020120'], ['contact@truffieresderabasse.com', 'mailto:contact@truffieresderabasse.com']]],
  ['La boutique', IMG.FRAICHE, CATS.slice(0, 4).map(([c, l]) => [l, '#/boutique/' + c]), [...CATS.slice(4).map(([c, l]) => [l, '#/boutique/' + c]), ['Toute la boutique', '#/boutique']]],
];
/* Menu mobile façon Hermès : rubriques en capitales avec « + » qui déplie les sous-liens */
const mnavItems = (act) => { const M = MEGA(); const it = (l, h, k, sub) => `<div class="mn-i${l === act ? ' on' : ''}"><button type="button" class="mn-b" aria-expanded="false" aria-controls="mn-${k}">${l}<i aria-hidden="true"></i></button><div class="mn-s" id="mn-${k}"><div><a href="${h}">Voir tout</a>${sub.filter(([x, u]) => !/^(tel|mailto):/.test(u)).map(([x, u]) => `<a href="${u}">${x}</a>`).join('')}</div></div></div>`; return LINKS.filter(([l]) => l !== 'Boutique').map(([l, h], k) => it(l, h, k, [...M[k][2], ...M[k][3]])).join('') + it('Boutique', '#/boutique', 6, M[6][2].concat(M[6][3].filter(([x]) => x !== 'Toute la boutique'))); };
const megaHTML = () => `<div class="mega" inert><div class="mega-in">${MEGA().map(([t, im, a, b], k) => { let i = 0; const col = (l) => l.length ? `<div class="mp-c">${l.map(([x, h]) => `<a href="${h}" style="--i:${i++}">${x}</a>`).join('')}</div>` : ''; return `<div class="mp" data-k="${k}"><a class="mp-im" href="${a[0][1]}" tabindex="-1"><img src="${im}" alt="" loading="lazy" decoding="async"><span>${t}</span></a>${col(a)}${col(b)}</div>`; }).join('')}<div class="mg-u"><a href="#/contact/carte">${I.pin}<span>Nous trouver</span></a><a href="#/favoris">${I.heart}<span>Mes favoris</span><b class="fav-n">${fav.length || ''}</b></a><button type="button" class="lang" data-a="lang" aria-label="Changer de langue"><span class="lg-fr">FR</span><i>|</i><span class="lg-en">EN</span></button></div></div></div>`;
const page = (dark, act, body) => nav(dark, act) + body + club + foot;

/* Photos à fond blanc éclaircies : rendu en fond CSS (Safari iPhone ignore le fondu d'une image filtrée) */
const blS = (fx, src) => (fx && /\bb\d\b/.test(fx) && !/\bcov\b/.test(fx)) ? ` bg ${fx}" style="--im:url('${src}')` : '';
const card = (p) => `<article class="pc"><a class="im" href="#/produit/${p.id}">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<span class="bl${blS(p.fx, p.img)}"><img class="${p.fx}" src="${p.img}" alt="${esc(p.nm)}" loading="lazy"></span></a>
<button class="hrt${fav.includes(p.id) ? ' on' : ''}" data-a="fav" data-id="${p.id}" aria-label="Ajouter aux favoris">${I.heart}</button>
<h4><a href="#/produit/${p.id}">${p.nm}</a></h4><div class="s">${p.fmt.replace(/ (g|kg|cl|ml|l)\b/g, '&nbsp;$1')}</div>
<div class="l"><b>${p.fresh || p.id === 'carte-cadeau' ? 'Dès ' : ''}${eur(p.pr)}</b>${p.fresh || p.id === 'carte-cadeau' ? `<a class="add" href="#/produit/${p.id}" aria-label="${p.fresh ? 'Choisir le poids' : 'Choisir le montant'}">+</a>` : `<button class="add" data-a="add" data-id="${p.id}" aria-label="Ajouter au panier">+</button>`}</div></article>`;
// le cœur se positionne dans l'image : on le replace après rendu
const fixHearts = () => document.querySelectorAll('.pc').forEach((c) => { const h = c.querySelector('.hrt'); const im = c.querySelector('.im'); if (h && im && h.parentNode !== im) { h.style.position = ''; h.innerHTML = I.heart; im.appendChild(h); } });

/* ---------- Pages ---------- */
const R = {};

/* Film du hero (29/12/2026) : la truffe en ouverture, puis la Provence, la terre et la récolte, 23 s en boucle, sans son. La photo reste affichée si les animations sont réduites. */
const heroFond = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  ? `<img fetchpriority="high" decoding="async" src="${IMG.HERO}" alt="Truffes noires fraîches dans les mains d’un trufficulteur">`
  : `<video autoplay muted loop playsinline disablepictureinpicture preload="auto" aria-hidden="true" tabindex="-1" poster="video/hero-truffieres-affiche.jpg?v=261" src="video/hero-truffieres${innerWidth <= 960 ? '-mobile' : ''}.mp4?v=261"></video>`;
R[''] = () => page(true, '', `
<section class="hero">${heroFond()}<div class="t"><div class="ey">Le couturier de la truffe depuis 1996</div>
<h1>La truffe noire, <span class="nw">en haute couture</span></h1><p>Truffe noire de Provence, sélectionnée une à une depuis 1996.<span class="h-chef"> Créations du chef étoilé Christian Étienne.</span></p>
<div class="acts">${btn('Choisir ma truffe fraîche', '#/produit/truffes-noires-fraiches-entieres', 'w')}<a class="btn ghost" href="#/boutique/coffrets">Offrir un coffret<i>${I.arrow}</i></a></div></div>
<div class="kpi"><div><b>1996</b><span>Création de la maison</span></div><div><b>Chef étoilé</b><span>Christian Étienne<em class="m-off">, maître cuisinier de France</em></span></div><div><b>30 %</b><span>à l’export<em class="m-off"> (chiffre d’affaires)</em></span></div></div></section>
<section class="sec"><div class="tete"><div><div class="ey">L’art de la truffe en cuisine</div><h2>Trois gammes,<br>un seul savoir-faire</h2></div><a class="lk" href="#/boutique">Découvrir la boutique ${I.arrow}</a></div>
<div class="gam">${[['La truffe à cuisiner', 'Fraîche, en verrine, entière ou en copeaux', IMG.GAM1, 'fraiche'], ['Les aides culinaires', 'Huiles, vinaigres, sauces et condiments', IMG.BAN2, 'condiments'], ['Les prêts à déguster', 'Noix, tartinables et omelettes', IMG.GAM3, 'aperitif']].map(([t, s, im, c]) => `<a href="#/boutique/${c}" aria-label="${t} : ${s}"><img src="${im}" alt="" decoding="async"><div class="c"><div><h3>${t}</h3><span>${s}</span></div><span class="rd">${I.arrow}</span></div></a>`).join('')}</div></section>
<section class="kpi2" aria-label="La maison en chiffres"><div><b>1996</b><span>Création de la maison</span></div><div><b>Chef étoilé</b><span>Christian Étienne, maître cuisinier de France</span></div><div><b>30 %</b><span>du chiffre d’affaires à l’export</span></div></section>
<section class="chefb"><div class="im"><img src="${IMG.PORTRAIT}" alt="Christian Étienne sentant une truffe noire"></div>
<div class="t"><div class="ey">Le couturier de la truffe</div><h2 class="serif">Christian Étienne</h2><p class="nick">«&nbsp;Le pape de la truffe&nbsp;»</p>
<p>À l’image d’un créateur de mode, notre chef décline les parfums de la truffe au fil des collections.</p>
<div>${btn('Découvrir notre histoire', '#/a-propos')}</div></div></section>
<section class="sec"><div class="tete"><div><div class="ey">Coffrets et incontournables</div><h2>Notre sélection</h2></div><a class="lk" href="#/boutique">Toute la boutique ${I.arrow}</a></div>
<div class="grid">${['truffes-noires-fraiches-entieres', 'kit-brouillade', 'coffret-indispensable', 'coffret-special-pasta'].map((i) => card(P[i])).join('')}</div></section>
<section class="engag"><div class="big"><img src="${IMG.TRUFFIERE}" alt="Trufficulteur et son chien cherchant la truffe dans la truffière" style="position:absolute;inset:0;object-position:30% 50%" loading="lazy"><div class="t"><div class="ey" style="color:#C8C8C8">La Rabasse</div><h2>Née au pied du Ventoux</h2><p>À l’ombre du mont Ventoux, la plus grande truffière au monde, la truffe de Provence se récolte de mi-novembre à mars. Elle se vend sur les marchés de Carpentras et de Richerenches.</p>${btn('Tout savoir sur la truffe', '#/la-truffe', 'w')}</div></div>
<div class="lst"><h3>Nos engagements</h3><div><span class="icn">${I.sceau}</span><p><b>Certifié IFS Food</b><span>Sécurité et qualité des aliments</span></p></div><div><span class="icn">${I.brin}</span><p><b>Label PME+ depuis 2019</b><span>Démarche RSE évaluée chaque année</span></p></div><div><span class="icn">${I.trophee}</span><p><b>Entreprise innovante</b><span>Omelettes à la truffe primées en 2016</span></p></div><a class="lk lst-lien" href="#/a-propos/labels">Nos labels et certifications ${I.arrow}</a></div>
<div class="reasw eng-m"><h3>Nos engagements</h3><div class="reas">${[['sceau', 'Certifié IFS Food', 'sécurité et qualité des aliments'], ['brin', 'Label PME+ depuis 2019', 'démarche RSE évaluée chaque année'], ['trophee', 'Entreprise innovante', 'omelettes à la truffe primées en 2016']].map(([k, t, p]) => `<div>${icb(k, false, true)}<p><b>${t}</b><span>${p}</span></p></div>`).join('')}</div><button type="button" class="reas-fl reas-p" data-a="reas-p" aria-label="Engagement précédent">${ic('<path d="m15 5-7 7 7 7"/>')}</button><button type="button" class="reas-fl reas-n" data-a="reas-n" aria-label="Engagement suivant">${ic('<path d="m9 5 7 7-7 7"/>')}</button><a class="eng-lien" href="#/a-propos/labels">Nos labels et certifications</a></div></section>`);

R['la-truffe'] = () => page(true, 'La truffe', `
<section class="ph2"><img src="${IMG.COUPE}" alt="Truffe noire tranchée"><div class="t"><div class="fil"><a href="#/">Accueil</a> / La truffe</div><div class="ey">Patrimoine gastronomique</div><h1>La truffe</h1><p>Son parfum envoûtant, sa saveur inoubliable : elle fait partie du patrimoine gastronomique français. Si tout le monde la connaît, la déguster était le privilège des initiés. Aujourd’hui, tout le monde peut savourer cette expérience.</p></div></section>
<section class="sec" id="varietes"><div class="tete"><div><div class="ey">Les variétés</div><h2>Au fil des saisons<br>et des récoltes</h2></div><p>Les variétés rares sont exceptionnelles : on les découvre et on les apprécie en suivant le fil des saisons.</p></div>
<div class="var">${[['01', 'La truffe noire', 'Tuber melanosporum', 'Mi-novembre à fin mars', 'Aussi appelée truffe du Périgord, truffe noire ou truffe d’hiver. Ce diamant noir fait partie des incontournables de la cuisine des grands chefs : seuls les passionnés savent « l’apprivoiser ».', IMG.T_NOIRE], ['02', 'La truffe d’hiver', 'Tuber brumale', 'Saison hivernale', 'Récoltée en hiver comme sa cousine, elle est musquée, plus facile à trouver, moins renommée et plus tendre. Ses saveurs de sous-bois s’épicent de saveurs plus délicates.', IMG.T_BRUM], ['03', 'La truffe d’été', 'Tuber aestivum', 'Mai à juillet, parfois septembre', 'Moins parfumée que sa cousine d’hiver, elle s’apprivoise plus facilement en cuisine pour des recettes aux saveurs délicates.', IMG.T_ETE]].map(([n, t, l, s, p, im]) => `<div class="card"><div class="im"><img src="${im}" alt="${t}" loading="lazy"></div><div class="t"><span class="num">${n}</span><h3>${t}</h3><div class="lat">${l}</div><span class="pill">${s}</span><p>${p}</p></div></div>`).join('')}</div></section>
<section class="split dk" id="truffiere"><div class="im"><img src="${IMG.TRUFFIERE}" alt="Trufficulteur et son chien dans la truffière" loading="lazy"></div><div class="t"><div class="ey">La truffière</div><h2>C’est ici qu’elle grandit</h2><p>Dans un environnement préservé, à l’ombre des chênes et des noisetiers, gardiens de notre diamant noir. Elle ne se cultive pas : il faut la deviner.</p><p>Les ramasseurs font confiance au flair de leurs chiens, certains encore aux cochons ou à la mouche, et suivent la piste des « ronds de sorcières », ces zones brûlées au pied des arbres truffiers. Au pied du mont Ventoux, la plus grande truffière au monde, la truffe naît d’une symbiose entre une nature peu docile et une truffe parfois rebelle.</p></div></section>
<section class="sec"><div class="duo"><div><div class="ey">La Rabasse</div><h2>Une saveur unique, signature de Provence</h2><p>La truffe de Provence, la Rabasse comme on l’appelle ici, est la plus parfumée : le véritable diamant noir. Notre Tuber melanosporum se récolte de mi-novembre à mars, profondément dans son terroir provençal, et développe naturellement une riche palette aromatique.</p><p>Sa peau est sombre et rugueuse, à peine pourprée. À maturité, sa chair est noire ou marron foncé, parcourue de nervures claires qui disparaissent à la cuisson.</p></div><div class="ims"><div><img src="${IMG.TERRE}" alt="" loading="lazy"></div><div><img src="${IMG.ZOOM}" alt="" loading="lazy"></div></div></div></section>
<section class="dark" id="cavage"><div class="ey">Du cavage au marché</div><h2 style="font-size:clamp(34px,3.8vw,48px);line-height:1.06">De la truffière à votre table</h2>
<div class="steps4">${[['01', 'Au petit jour', 'Les hommes cherchent les indices : ronds de sorcières, vol d’une mouche particulière.'], ['02', 'Le cavage', 'Chien ou cochon marque la cachette ; la truffe est délicatement déterrée au picouloun, la griffe à truffes.'], ['03', 'Le marché', 'Elle est vendue aux courtiers sur les marchés de Carpentras ou de Richerenches.'], ['04', 'La sélection', 'Pesée, brossée, humée : chaque truffe est triée selon sa taille, son parfum et sa maturité.']].map(([n, t, p]) => `<div><span class="num" style="color:#A3A3A3">${n}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="sec" id="faq"><div class="intro2"><div><div class="ey">Questions fréquentes</div><h2>Tout savoir sur la truffe</h2><p style="margin-top:16px">Les conseils de la maison et de Christian Étienne pour choisir, conserver et cuisiner la truffe.</p>${btn('Choisir ma truffe fraîche', '#/produit/truffes-noires-fraiches-entieres')}</div>
<div class="faq">${[['Y a-t-il une saison de la truffe ?', 'La truffe fraîche de Provence se trouve surtout en hiver, sur les marchés comme celui de Carpentras, de fin novembre à fin mars. L’idéal est d’attendre la mi-décembre pour profiter de sa pleine maturité.'], ['Comment conserver les truffes ?', 'Une dizaine de jours au réfrigérateur, sur un lit de riz ou un papier absorbant, dans un bocal hermétique. Quelques mois au congélateur. Évitez l’huile ou l’alcool. En bocal entamé, consommez dans les 2 à 3 jours.'], ['Comment faire cuire la truffe ?', 'Christian Étienne conseille de l’ajouter à la toute dernière minute sur un plat bien chaud : la chaleur suffit à libérer ses parfums.'], ['La truffe est-elle un produit cher ?', 'Son prix suit le cours du marché, chaque semaine. Quelques grammes suffisent pourtant à parfumer un plat entier : 50 g parfument un repas pour quatre.'], ['Avec quels ingrédients l’associer ?', 'Les produits simples et gras la subliment : œufs, beurre, pommes de terre, pâtes fraîches, fromages à pâte molle, Saint-Jacques.']].map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`);

R['les-usages'] = () => page(true, 'Les usages', `
<section class="ph2"><img src="${IMG.BAN4}" alt="Produits Truffières de Rabasse"><div class="t"><div class="fil"><a href="#/">Accueil</a> / Les usages</div><div class="ey">Nos produits</div><h1>La truffe sous toutes ses formes</h1><p>Truffières de Rabasse est le spécialiste de la truffe, de la plus classique à la plus originale. Trois gammes de produits gourmands vous sont proposées.</p></div></section>
<section class="sec us">${[['01', 'La truffe à cuisiner', 'La truffe se prête à tous les grands plats : risotto, quelques copeaux sur un carpaccio de bœuf ou des Saint-Jacques à peine poêlées. Fraîche pendant la saison, elle se consomme dans les 2 à 3 semaines après la récolte. En verrine, entière ou coupée, elle se conserve plusieurs mois.', ['Truffe fraîche', 'Truffes entières en verrine', 'Brisures et carpaccio'], IMG.BAN2, 'fraiche', 'Voir la truffe à cuisiner'], ['02', 'Les aides culinaires', 'Un filet d’huile de truffe sur une salade ou une pizza gastronomique, une réduction de vinaigre balsamique à la truffe sur des fraises poêlées, une pincée de sel à la truffe sur une belle viande. Associés à la truffe blanche ou noire, à chaud ou à froid.', ['Huiles', 'Vinaigres', 'Sauces', 'Sels et condiments'], IMG.BAN3, 'condiments', 'Voir les aides culinaires'], ['03', 'Les prêts à déguster', 'Noix de cajou, de macadamia ou amandes à la truffe, en crumble ou à l’apéritif ; tartinables sucrés ou salés ; et les préparations pour omelettes, innovation primée en 2016 : on secoue, on verse, on cuit. Faciles à utiliser, ce sont nos produits coups de cœur.', ['Noix à la truffe', 'Tartinables', 'Omelettes'], IMG.CAJOU2, 'aperitif', 'Voir les prêts à déguster']].map(([n, t, p, ch, im, c, b]) => `<div class="row"><div class="im"><img src="${im}" alt="" loading="lazy"></div><div class="t"><span class="num">${n}</span><h2>${t}</h2><p>${p}</p><div class="chips">${ch.map((x) => `<span>${x}</span>`).join('')}</div>${btn(b, '#/boutique/' + c)}</div></div>`).join('')}</section>
<section class="dark" id="pros"><div class="tete"><div><div class="ey">Notre expertise</div><h2 style="font-size:clamp(34px,3.8vw,48px);line-height:1.06">La truffe dans tous ses états, pour tous</h2></div><p style="color:#D4D4D4">Épiceries fines, restaurants, industriels et distributeurs à l’export : la maison accompagne chaque métier avec la même exigence.</p></div>
<div class="pros">${[['GMS et épiceries fines', 'Les mêmes produits qu’en boutique', 'Réseaux et indépendants retrouvent toute la gamme de la boutique en ligne.'], ['Restauration', 'Le produit star des chefs', 'Les chefs intègrent plus facilement la truffe à leur carte, tout en maîtrisant leur budget.'], ['Industriels', 'Fabricant de PAI', 'Produits alimentaires intermédiaires : innovation et savoir-faire unique, en partenariat de choix.'], ['Export', 'Sous marque de distributeur', 'Le plus important représentant de la truffe française à l’international : 30 % du chiffre d’affaires, fabricant innovant avec possibilité de MDD, certification en cours.']].map(([e, t, p]) => `<div><div class="num" style="color:#A3A3A3">${e}</div><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
<div class="stats"><div><b>30 %</b><span>du chiffre d’affaires à l’export</span></div><div><b>1996</b><span>Création de la maison</span></div><div><b>IFS Food</b><span>Certification de fabrication</span></div><span style="margin-left:auto">${btn('Espace professionnel', '#/contact', 'w')}</span></div></section>`);

R['a-propos'] = () => page(true, 'À propos', `
<section class="ph2"><img src="${IMG.LEGENDE}" alt="Plat à la truffe noire"><div class="t"><div class="fil"><a href="#/">Accueil</a> / À propos</div><div class="ey">Truffières de Rabasse</div><h1>Le couturier de la truffe depuis 1996</h1></div></section>
<section class="sec" id="histoire"><div class="intro2"><div><div class="ey">Histoire d’une légende</div><h2>Une tradition transmise de génération en génération</h2></div><div><p>Les origines de la truffe se perdent dans les limbes de l’histoire. À mi-chemin entre le rêve et la réalité, son histoire a toujours exacerbé les passions des hommes, qui retrouvaient dans ce diamant noir une part de mystère immuable.</p><p>Des hommes ont diffusé sa tradition dans l’intimité des truffières et des marchés. Héritier de cette tradition, Truffières de Rabasse perpétue cette légende sur un mode innovant.</p></div></div>
<div class="trio">${[['Le chef', 'Christian Étienne', 'Chef étoilé avignonnais, maître cuisinier de France.'], ['L’amateur', 'Alain Braud', 'Amateur de truffes, passionné par le diamant noir.'], ['Le courtier', 'Un troisième homme', 'Courtier en truffes, dont nous tairons le nom.']].map(([r, n, p]) => `<div><span class="num">${r}</span><h3>${n}</h3><p>${p}</p></div>`).join('')}</div>
<p style="margin-top:24px;color:var(--tx);max-width:80ch">Trois caractères aux profils atypiques, réunis autour d’une même passion. De la récolte aux créations gastronomiques expédiées à l’autre bout du monde, ils ont fait le pari de décliner ce savoir-faire unique.</p></section>
<section class="split dk chef" id="chef"><div class="im" style="position:relative"><img src="${IMG.PORTRAIT}" alt="Christian Étienne" style="filter:grayscale(1)"></div><div class="t"><div class="ey">L’art de la truffe</div><h2 class="serif">Christian Étienne</h2><p class="nick">«&nbsp;Le pape de la truffe&nbsp;»</p><p>Chef étoilé, maître cuisinier de France et associé de l’entreprise, figure emblématique de la gastronomie française, il veille sur la transmission de son savoir. Sa passion est l’ingrédient mystère qui donne un supplément d’âme à nos recettes.</p><p>À l’image d’un créateur de mode, il décline les parfums de la truffe au fil des collections. Son fameux « menu tout truffe » a fait sa légende à Avignon.</p><div class="chips"><span>Chef étoilé</span><span>Maître cuisinier de France</span><span>Associé de la maison</span></div></div></section>
<section class="split rev dk"><div class="im"><img src="${IMG.AMB}" alt="" loading="lazy"></div><div class="t"><div class="ey">Recherche et qualité</div><h2>L’artisanat et l’innovation, cousus main</h2><p>Toutes les créations du chef sont élaborées avec notre Pôle de Recherche et Développement, pour des produits traditionnels et originaux, adaptés aux gourmets initiés ou non.</p><p>Telle une grande maison de couture, Truffières de Rabasse provoque les tendances gastronomiques : sa griffe est la signature d’une entreprise innovante qui propose du « sur-mesure » à ses clients. Labellisée entreprise innovante depuis sa création, la maison a été récompensée par de multiples prix pour le style de ses créations.</p><p>Cette exigence, nous la travaillons jour après jour avec notre Service Qualité, unique dans le secteur de la truffe, en parallèle de démarches de certification (IFS, Bio…). Notre vocation : transmettre le goût de la truffe et la populariser à la table de tous les gourmets.</p></div></section>
<section class="sec" id="rse"><div class="tete"><div><div class="ey">Nos engagements RSE</div><h2>Une responsabilité qui va au-delà de notre activité</h2></div><p>Portée par un comité RSE dédié, notre démarche est mesurée chaque année et partagée avec nos clients, nos collaborateurs et nos partenaires.</p></div>
<div class="lab" id="labels"><div><img src="${IMG.PME}" alt="Label PME+"><div><h3>Label PME+ depuis 2019</h3><p>Engagement des PME françaises dans une démarche de responsabilité sociétale, évaluée chaque année par un organisme indépendant.</p></div></div><div><img src="${IMG.IFS}" alt="IFS Food"><div><h3>Certification IFS Food</h3><p>Référentiel international de sécurité et de qualité des aliments et de maîtrise des processus de fabrication.</p></div></div></div>
<div class="rse">${[['Préserver nos ressources', 'Réduire nos consommations, nos déchets et l’impact de nos emballages.', ['Emballages éco-conçus', 'Déchets triés et valorisés', 'Énergie suivie et réduite', 'PVC progressivement supprimé']], ['Prendre soin des collaborateurs', 'Améliorer les conditions de travail, développer les compétences et le bien-être au travail.', ['Formation', 'Santé et sécurité', 'Échanges et cohésion']], ['Un approvisionnement local', 'Construire des relations durables avec nos fournisseurs et privilégier les partenaires français.', ['Fournisseurs français privilégiés', 'Relations durables', 'Critères RSE dans les achats']], ['Qualité et sécurité', 'Maîtriser la sécurité alimentaire et améliorer en continu la qualité de nos produits.', ['Amélioration continue', 'Sécurité alimentaire IFS', 'Nouvelles recettes']], ['Faire vivre le territoire', 'Contribuer à notre territoire, transmettre nos compétences et faire connaître notre démarche.', ['Partenariats locaux', 'Accueil de stagiaires', 'Transmission du savoir-faire']]].map(([t, d, l], i) => `<div><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
<div class="rse-k"><h3>Nos résultats</h3><div>${[['1 t', 'de cartons économisés', '2024–2025'], ['12 000', 'cartons non assemblés', '2024–2025'], ['−33 %', 'de gaz par kg de produit fabriqué', '2024–2025'], ['−25 %', 'd’électricité par kg de produit fabriqué', '2024–2025'], ['6,5 t', 'de déchets triés', '2025'], ['300 kg', 'd’huiles valorisées en biocarburant', '2025'], ['5 m³', 'de verre collecté pour le tri', '2025'], ['90 %', 'de nos fournisseurs situés en France', '2025']].map(([b, s, y]) => `<div><b>${b}</b><span>${s}</span><em>${y}</em></div>`).join('')}</div></div></div></section>`);

const RECETTES = [['Truffe à cuisiner', 'La brouillade à la truffe', 'Un classique : quelques lamelles sur des œufs brouillés, ou le Kit Brouillade pour la réussir à coup sûr.', IMG.W_KIT, 'kit-brouillade'], ['Truffe à cuisiner', 'Saint-Jacques et copeaux de truffe', 'Quelques copeaux en touche élégante sur des Saint-Jacques à peine rôties.', IMG.EPI, 'truffes-noires-fraiches-entieres'], ['Prêts à déguster', 'Le « trunch » du week-end', 'Un brunch à la truffe : omelette en brouillade ou nature, en petites bouchées.', IMG.PARTAGE, 'kit-brouillade'], ['Aides culinaires', 'Fraises poêlées au balsamique truffé', 'Une réduction de vinaigre balsamique à la truffe sur une poêlée de fraises : étonnant.', IMG.BAN3, 'huile-olive-truffe'], ['Prêts à déguster', 'Thon en crumble de noix truffées', 'Des noix de cajou à la truffe concassées au pilon, sur une belle tranche de thon.', IMG.CAJOU2, 'noix-cajou-truffe-ete'], ['Le conseil du chef', 'À la dernière minute', 'Ajoutez la truffe sur le plat bien chaud, juste avant de servir : la chaleur suffit à libérer ses parfums.', IMG.ZOOM, 'truffes-noires-fraiches-entieres']];
R['recettes'] = () => page(true, 'Recettes', `
<section class="ph2"><img src="${IMG.BRIE}" alt="Brie à la truffe"><div class="t"><div class="fil"><a href="#/">Accueil</a> / Recettes</div><div class="ey">Les recettes</div><h1>La déguster, enfin à la portée de tous</h1><p>Si elle est connue de tous, la déguster était le privilège des initiés. Jusqu’à aujourd’hui.</p></div></section>
<section class="sec"><div class="tete"><div><div class="ey">Les idées du chef</div><h2>Dans le secret de ses fourneaux</h2></div><p>Christian Étienne élabore toutes les recettes que vous retrouvez en boutique. Voici quelques façons de les mettre en scène.</p></div>
<div class="rgrid">${RECETTES.map(([c, t, p, im, id]) => `<a href="#/recettes/${recSlug(t)}"><div class="im"><img src="${im}" alt="" loading="lazy"></div><small>${c}</small><h3>${t}</h3><p>${p}</p></a>`).join('')}</div></section>
<section class="split rcp"><div class="im"><img src="${IMG.BRIE}" alt="" loading="lazy"></div><div class="t form2"><div class="ey">À vous de jouer</div><h2>Proposez votre recette</h2><p>Testez l’expérience avec nos produits et envoyez-nous votre création : elle sera publiée sur cette page.</p>
<form data-a="form" data-msg="Merci ! Votre recette a bien été envoyée." style="margin-top:14px"><div class="r2"><label class="fld"><span>Prénom *</span><input required placeholder=" " autocomplete="given-name"></label><label class="fld"><span>Adresse e-mail *</span><input type="email" required placeholder=" " autocomplete="email"></label></div><label class="fld"><span>Nom de la recette *</span><input required placeholder="Risotto crémeux à la truffe noire"></label><label class="fld"><span>Produits utilisés</span><input placeholder="Truffe fraîche, huile d’olive saveur truffe"></label><label class="fld"><span>Votre recette</span><textarea placeholder="Les étapes, le temps de préparation…"></textarea></label><button class="btn n">Envoyer ma recette <i>${I.arrow}</i></button></form></div></section>`);

R['contact'] = () => page(false, 'Contact', `
<section class="ph2" style="min-height:420px"><img src="${IMG.CONTACT}" alt=""><div class="t"><div class="fil"><a href="#/">Accueil</a> / Contact</div><div class="ey">Nous contacter</div><h1>Du ramassage à l’assiette, il n’y a qu’un pas</h1></div></section>
<section class="ct"><div class="co"><div class="ey" style="color:#A3A3A3">Où nous trouver ?</div><h2>Au cœur du Vaucluse</h2><p>L’entreprise est située dans le berceau séculaire du diamant noir de Provence, là où se tiennent les plus importants marchés aux truffes de France, à Carpentras et Richerenches, non loin de la ville d’Avignon où officie Christian Étienne.</p>
<a class="l" href="tel:+33490020120">${icb('phone', true)}<p><span>Téléphone</span>04 90 02 01 20</p></a><a class="l" href="mailto:contact@truffieresderabasse.com">${icb('mail', true)}<p><span>E-mail</span>contact@<wbr>truffieresderabasse.com</p></a><a class="l" href="#/contact/carte">${icb('pin', true)}<p><span>Adresse</span>140 impasse les Archers, 84310 Morières-lès-Avignon</p></a><div class="im"><img src="${IMG.TRUFFIERE}" alt="" loading="lazy"></div></div>
<div class="box" style="margin:0;padding:40px"><h2 style="font-size:34px">Écrivez-nous</h2><p style="color:var(--tx);margin:6px 0 20px">Particulier ou professionnel, nous vous répondons rapidement.</p>
<div class="sujets" data-a="seg">${['Une commande', 'Espace professionnel', 'Export', 'Autre demande'].map((s, i) => `<button type="button" class="${i ? '' : 'on'}">${s}</button>`).join('')}</div>
<form data-a="form" data-msg="Merci, votre message a bien été envoyé. Nous vous répondons rapidement."><div class="r2"><label class="fld"><span>Nom *</span><input required placeholder=" " autocomplete="name"></label><label class="fld"><span>Adresse e-mail *</span><input type="email" required placeholder=" " autocomplete="email"></label></div><div class="r2"><label class="fld"><span>Téléphone</span><input type="tel" placeholder=" " autocomplete="tel"></label><label class="fld"><span>Objet</span><input placeholder=" "></label></div><label class="fld"><span>Message *</span><textarea required placeholder=" "></textarea></label><label class="chk"><input type="checkbox" required>J’accepte que mes données soient utilisées pour répondre à ma demande.</label><button class="btn n" style="margin-top:10px">Envoyer le message <i>${I.arrow}</i></button></form></div></section>
<section class="sec" style="padding-top:20px"><div class="trio" style="margin-top:0">${[['Particuliers', 'Une question sur une commande, la livraison réfrigérée ou la conservation de vos truffes ? Service client boutique : <a href="tel:+33490023612">04 90 02 36 12</a>, <a href="mailto:boutique@truffieresderabasse.com">boutique@truffieresderabasse.com</a>.'], ['Restaurants et épiceries', 'Formats professionnels, tarifs, truffe fraîche et aides culinaires.'], ['Industriels et export', 'Produits alimentaires intermédiaires et marque de distributeur.']].map(([t, p]) => `<div><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="sec carte" id="carte"><div class="tete"><div><div class="ey">Nous trouver</div><h2>Morières-lès-Avignon, Vaucluse</h2></div><p>140 impasse les Archers, 84310 Morières-lès-Avignon. À quelques minutes d’Avignon, entre les marchés aux truffes de Carpentras et de Richerenches.</p></div>
<div class="map"><iframe title="Carte : Truffières de Rabasse, Morières-lès-Avignon" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Truffi%C3%A8res+de+Rabasse,+140+Imp.+des+Archers,+84310+Mori%C3%A8res-l%C3%A8s-Avignon&z=16&hl=fr&output=embed"></iframe></div>
<div class="mapa">${btn('Itinéraire', 'https://www.google.com/maps/dir/?api=1&destination=Truffi%C3%A8res+de+Rabasse,+140+Imp.+des+Archers,+84310+Mori%C3%A8res-l%C3%A8s-Avignon', 'n', 'target="_blank" rel="noopener"')}</div></section>`);


/* Journal (blog) : guides vers les contenus du site + annonces réelles publiées sur le blog */
const GUIDES = [
  ['Les variétés', 'Truffe noire, d’hiver ou d’été : comment les reconnaître', 'Tuber melanosporum, brumale et aestivum : leurs saisons, leurs parfums et leurs usages en cuisine.', IMG.T_NOIRE, '#/la-truffe'],
  ['Conseils', 'Bien conserver et cuire la truffe fraîche', 'Lit de riz, bocal hermétique, ajout à la toute dernière minute : les gestes qui préservent ses arômes.', IMG.ZOOM, '#/la-truffe'],
  ['Terroir', 'Du cavage au marché de Carpentras', 'Au pied du mont Ventoux, le chien marque la cachette et le picouloun déterre la truffe.', IMG.TRUFFIERE, '#/la-truffe'],
  ['Recettes', 'Les idées du chef Christian Étienne', 'Brouillade, Saint-Jacques, fraises au balsamique truffé : la truffe à la portée de tous.', IMG.EPI, '#/recettes'],
  ['Savoir-faire', 'La truffe sous toutes ses formes', 'Fraîche, en verrine, en huile ou à l’apéritif : les trois gammes de la maison.', IMG.BAN2, '#/les-usages'],
];
const NEWS = [
  ['avis-de-fusion-truffieres-de-rabasse', 'Avis de fusion – Truffières de Rabasse', '1 août 2023', 'Avis de projet de fusion par voie d’absorption de Le Moulin de Baptiste (société absorbée) par Truffières de Rabasse.'],
  ['avis-de-fusion-moulin-de-baptiste', 'Avis de fusion – Moulin de Baptiste', '1 août 2023', 'Avis de projet de fusion par voie d’absorption de Le Moulin de Baptiste (société absorbée) par Truffières de Rabasse.'],
];
R['journal'] = (slug) => {
  const n = NEWS.find((x) => x[0] === slug);
  if (n) return page(false, 'Journal', `<section class="art"><div class="fil"><a href="#/">Accueil</a> / <a href="#/journal">Journal</a> / Annonce</div><span class="pill">Annonce</span><h1>${n[1]}</h1><p class="dt">Publié le ${n[2]}</p><p class="lead2">${n[3]}</p><p>Le texte complet de l’avis légal est reproduit sur cette page dans le site final.</p><a class="lk back" href="#/journal">${I.arrow} Retour au journal</a></section>`);
  const [f, ...rest] = GUIDES;
  return page(false, 'Journal', `
<section class="bh jh"><div><div class="fil"><a href="#/">Accueil</a> / Journal</div><h1>Le journal</h1></div><p>Tout savoir sur l’univers de la truffe : variétés, conseils de conservation, terroir de Provence et recettes du chef Christian Étienne.</p></section>
<section class="sec" style="padding-top:40px"><a class="jf" href="${f[4]}"><div class="im"><img src="${f[3]}" alt=""></div><div class="t"><span class="pill">${f[0]}</span><h2>${f[1]}</h2><p>${f[2]}</p><span class="lk">Lire le guide ${I.arrow}</span></div></a>
<div class="jg">${rest.map(([c, t, p, im, h]) => `<a href="${h}"><div class="im"><img src="${im}" alt="" loading="lazy"></div><small>${c}</small><h3>${t}</h3><p>${p}</p></a>`).join('')}</div></section>
<section class="sec"><div class="tete"><div><div class="ey">Vie de la maison</div><h2>Annonces</h2></div></div>
<div class="news">${NEWS.map(([sl, t, d, ex]) => `<a href="#/journal/${sl}"><span class="dt">${d}</span><div><h3>${t}</h3><p>${ex}</p></div><span class="icb">${I.arrow}</span></a>`).join('')}</div></section>`);
};

/* Boutique */
R['boutique'] = (cat) => {
  const groups = CATS.map(([k, l]) => [k, l, PRODUCTS.filter((p) => p.cat === k)]);
  const shown = cat ? groups.filter((g) => g[0] === cat) : groups;
  return page(false, 'Boutique', `
<section class="bh"><div><div class="fil"><a href="#/">Accueil</a> / Boutique</div><div class="ey">Maison fondée en 1996</div><h1>La boutique</h1></div><div><p>Truffe noire fraîche de Provence, verrines, huiles, sauces et coffrets, imaginés avec le chef Christian Étienne.</p></div></section>
<div class="bar"><div class="ch"><button class="${cat ? '' : 'on'}" data-go="#/boutique">Tout<small>${PRODUCTS.length}</small></button>${groups.map(([k, l, ps]) => `<button class="${cat === k ? 'on' : ''}" data-go="#/boutique/${k}">${l}<small>${ps.length}</small></button>`).join('')}</div><div class="tri dd" data-sort="1"><button type="button" class="dd-b" data-a="dd" aria-haspopup="listbox" aria-expanded="false" aria-label="Trier par : Popularité">Trier par <b>Popularité</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><ul class="dd-l" role="listbox" aria-label="Trier les produits">${[['', 'Popularité'], ['asc', 'Prix croissant'], ['desc', 'Prix décroissant']].map(([v, l], i) => `<li role="option" tabindex="0" class="${i ? '' : 'on'}" data-a="tri" data-v="${v}">${l}</li>`).join('')}</ul></div></div>
${!cat || cat === 'fraiche' ? `<section class="feat"><div class="im"><img src="${IMG.FRAICHE}" alt="Truffe noire fraîche râpée sur des pâtes"></div><div class="t"><div class="ey">Saison de mi-novembre à mars</div><h2>La truffe noire fraîche est arrivée</h2><p>Tuber melanosporum de Provence, choisie une à une. Le prix suit le cours du marché.</p><div class="px"><div><b>1,85 € / g</b><span>Entière, catégorie&nbsp;I</span></div><div><b>1,52 € / g</b><span>En morceaux, catégorie&nbsp;II</span></div></div>${btn('Choisir mon poids', '#/produit/truffes-noires-fraiches-entieres', 'w')}</div></section>` : ''}
<div id="groups">${shown.map(([k, l, ps]) => `<section class="grp" id="g-${k}"><div class="gh"><h2>${l}</h2><span>${ps.length} produit${ps.length > 1 ? 's' : ''}</span></div><div class="grid">${ps.map(card).join('')}</div></section>`).join('')}</div>
<section class="pro"><div><b>Vous êtes un professionnel ?</b><span>Restaurants, épiceries fines, industriels et export : truffe fraîche entière ou en morceaux en 500 g, 750 g, 1 kg et 2 kg, prix sur demande.</span></div>${btn('Espace professionnel', '#/les-usages')}</section>`);
};

/* Fiche produit */
let gal = 0, wSel = 100, qSel = 1;
R['produit'] = (id) => {
  const p = P[id]; if (!p) return R['boutique']();
  const sugg = ['rape-a-truffe', 'sel-camargue-truffe', 'huile-olive-truffe', 'kit-brouillade'].filter((x) => x !== id).slice(0, 4);
  if (sugg.length < 4) sugg.push('coffret-indispensable');
  const catName = CATS.find((c) => c[0] === p.cat)[1];
  let gallery = [[p.img, 0]];
  if (p.fresh) gallery = [[IMG.W_FRESH, 0], [IMG.W_ENT1, 0], [IMG.W_MORC, 0], [IMG.MACRO, 1], [IMG.HERO, 1]];
  if (id.includes('morceaux')) gallery = [[IMG.W_MORC, 0], [IMG.W_FRESH, 0], [IMG.MACRO, 1], [IMG.HERO, 1]];
  if (gal >= gallery.length) gal = 0;
  const gc = id === 'carte-cadeau'; if (gc && !GC_AMOUNTS.includes(wSel)) wSel = 50;
  const unit = p.fresh ? PER_G[id] * wSel : gc ? wSel * 100 : p.pr;
  const epuise = id === 'truffes-noires-fraiches-entieres' && wSel === 400;
  const D = DESC[id] || ['', '', ''];
  const desc = (D[0] ? `<b>${D[0]}</b> ` : '') + D[1];
  return page(false, 'Boutique', `
<section style="padding:22px var(--px) 18px"><div class="fil"><a href="#/">Accueil</a> / <a href="#/boutique">Boutique</a> / <a href="#/boutique/${p.cat}">${catName}</a> / ${p.nm}</div></section>
<section class="fp"><div class="th">${gallery.map(([s, cov], i) => `<button class="${i === gal ? 'on' : ''} ${cov ? '' : 'w'}" data-a="gal" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${s}" alt=""></button>`).join('')}</div>
<div class="main">${p.tag && p.fresh ? `<span class="tag" style="top:20px;left:20px">${p.tag}</span>` : ''}<span class="bl${blS(gallery[gal][1] ? 'cov' : (gal === 0 && !p.fresh && p.fx ? p.fx : ''), gallery[gal][0])}"><img class="${gallery[gal][1] ? 'cov' : (gal === 0 && !p.fresh && p.fx ? p.fx : '')}" src="${gallery[gal][0]}" alt="${esc(p.nm)}"></span></div>
<div class="inf"><div class="ey">${catName}</div><h1>${p.nm}</h1>${p.fresh ? '<div class="lat">Tuber melanosporum</div>' : `<div class="lat">${p.fmt}${NUTRI[id] ? ` · ${NUTRI[id][1]}` : ''}</div>`}
<div class="prix"><b>${eur(unit)}</b>${p.fresh ? `<span>soit ${eur(PER_G[id])} le gramme</span>` : ''}</div>
${p.fresh ? `<div class="note">${I.cal}<p><b>Prix du marché.</b> Le cours de la truffe fraîche varie chaque semaine selon la récolte.</p></div>
<div class="lbl">Présentation</div><div class="seg"><button class="${id.includes('entieres') ? 'on' : ''}" data-go="#/produit/truffes-noires-fraiches-entieres">Entière<span>Catégorie&nbsp;I, 1,85 € / g</span></button><button class="${id.includes('morceaux') ? 'on' : ''}" data-go="#/produit/truffe-noire-fraiche-en-morceaux">En morceaux<span>Catégorie&nbsp;II, 1,52 € / g</span></button></div>
<div class="lbl">Poids <span>Quelques copeaux suffisent à parfumer un plat</span></div><div class="wts">${WEIGHTS.map((w) => { const out = id === 'truffes-noires-fraiches-entieres' && w === 400; return `<button class="${w === wSel ? 'on' : ''}${out ? ' out' : ''}" data-a="w" data-w="${w}"><span class="r"></span>${w} g<b>${out ? 'Épuisé' : eur(PER_G[id] * w)}</b></button>`; }).join('')}</div>${epuise ? '<p class="x-out">Les grosses pièces de 400&nbsp;g sont parties cette semaine. Laissez-nous votre e-mail : nous vous écrivons dès le prochain arrivage.</p>' : ''}` : ''}${gc ? `<div class="lbl">Montant <span>E-carte envoyée par e-mail, valable un an</span></div><div class="wts">${GC_AMOUNTS.map((a) => `<button class="${a === wSel ? 'on' : ''}" data-a="w" data-w="${a}"><span class="r"></span>${a}&nbsp;€<b>E-carte</b></button>`).join('')}</div>` : ''}
<div class="opts"><div class="opt-l"><span id="q-l">Quantité</span><div class="qty" role="group" aria-labelledby="q-l"><button data-a="q" data-d="-1" aria-label="Moins">−</button><span aria-live="polite">${qSel}</span><button data-a="q" data-d="1" aria-label="Plus">+</button></div></div></div>
${epuise ? `<div class="buy"><button class="btn n" data-a="notify" data-id="${id}">M’avertir du prochain arrivage<i>${I.arrow}</i></button></div>` : `<div class="buy"><button class="btn n" data-a="buy" data-id="${id}">Ajouter au panier<span class="bp">&nbsp;– ${eur(unit * qSel)}</span><i>${I.arrow}</i></button></div>

${xpay(`<button type="button" class="xp xp-pp" data-a="buynow" data-id="${id}" aria-label="Payer avec PayPal">${XP_PP}</button>`, false, 'Acheter avec')}`}
<div class="ass"><div>${I.truck}Livraison offerte dès 75 € d’achat</div><div>${I.lock}Paiement sécurisé : carte, Apple Pay, Google Pay ou PayPal</div><div>${I.leaf}${p.fresh ? 'Truffe de Provence, récoltée de mi-novembre à mars' : gc ? 'Utilisable sur toute la boutique, en une ou plusieurs fois' : 'Fabriqué en France, certifié IFS Food'}</div></div>
<div class="acc"><details open><summary>Description</summary><p>${desc}</p></details>${D[2] ? `<details><summary>${/^Composition/.test(D[2]) ? 'Composition' : 'Ingrédients'}</summary><p>${D[2].replace(/^Composition : /, '')}</p></details>` : ''}${p.fresh ? `<details open><summary>Conservation</summary><p>Conservez la truffe dans une boîte hermétique avec du papier absorbant, à changer tous les deux jours, au réfrigérateur entre 2 °C et 5 °C. Dégustez-la rapidement : les truffes de début de saison sont plus délicates. Elle peut aussi se congeler pour prolonger sa conservation.</p></details>` : ''}${NUTRI[id] ? `<details><summary>Valeurs nutritionnelles</summary><p class="den">${NUTRI[id][0]}</p><table class="nut"><caption>Valeurs nutritionnelles moyennes pour 100 g</caption><tbody>${NUTRI_L.map((l, n) => NUTRI[id][2][n] == null ? '' : `<tr><th scope="row">${l}</th><td>${NUTRI[id][2][n]}</td></tr>`).join('')}</tbody></table></details>` : ''}<details><summary>Livraison</summary><p>${gc ? 'E-carte envoyée par e-mail au destinataire de votre choix, à la date de votre choix. Aucun frais de livraison.' : p.fresh ? 'Nos truffes sont expédiées du lundi au jeudi matin, aucun envoi le week-end. Le prix de la truffe fraîche varie chaque semaine en fonction du marché : nous ne pouvons donc pas différer vos livraisons. Photos non contractuelles.' : 'Livraison à domicile, offerte dès 75 € d’achat.'}</p></details></div></div></section>
<section class="split dk chef" style="margin-top:96px"><div class="im"><img src="${IMG.PORTRAIT}" alt="Christian Étienne" style="filter:grayscale(1)" loading="lazy"></div><div class="t"><div class="ey">Le conseil de Christian Étienne</div><h2 class="serif">À la toute dernière minute</h2><p>Ajoutez la truffe sur le plat bien chaud, juste avant de servir : la chaleur suffit à libérer ses parfums. Elle sublime une omelette, une brouillade, un risotto ou des Saint-Jacques à peine rôties.</p><div>${btn('Voir les recettes', '#/recettes', 'w')}</div></div></section>
<section class="sec" style="padding-top:96px"><div class="tete"><div><div class="ey">Pour l’accompagner</div><h2>Complétez votre panier</h2></div></div><div class="grid">${sugg.map((x) => card(P[x])).join('')}</div></section>`);
};

/* Tunnel */
const ckHead = (st) => (st < 4 ? `<h1 class="sr">${st === 1 ? 'Livraison' : 'Paiement'}</h1>` : '') + `<header class="ckh">${logo()}<span class="sec2">${I.lock}Paiement 100 % sécurisé</span></header>
<div class="steps">${[['Panier', '#/panier'], ['Livraison', '#/livraison'], ['Paiement', '#/paiement'], ['Confirmation', '']].map(([s, h], i) => i < st ? `<a class="ok" href="${h}"><i>✓</i>${s}</a>` : `<span class="${i === st ? 'on' : ''}"><i>${st === 4 ? '✓' : i + 1}</i>${s}</span>`).join('')}</div>`;
const ckFoot = `<footer class="ckf"><span>© 2027 Truffières de Rabasse, 04 90 02 01 20</span><span class="leg"><a href="#/legal/cgv">Conditions générales de vente</a> · <a href="#/legal/mentions">Mentions légales</a> · <a href="#/legal/confidentialite">Confidentialité</a></span></footer>`;
const summary = (extra = '', items = cart) => { const t = totals(); const edit = !/confirmation/.test(location.hash); return `<aside><div class="sum"><div class="sumh"><h3>Votre commande</h3>${edit ? '<a class="lk" href="#/panier">Modifier</a>' : ''}</div>${items.map((l) => { const x = lineInfo(l); return `<div class="it"><div class="im"><img src="${x.img}" alt=""><em>${l.q}</em></div><div><b>${x.p.nm}</b><span>${x.d}</span>${edit ? `<button type="button" class="rmv" data-a="rm" data-k="${l.key}">Retirer</button>` : ''}</div><div class="p">${eur(x.unit * l.q)}</div></div>`; }).join('')}
<div class="tl"><span>Sous-total</span><span>${eur(t.sub)}</span></div><div class="tl"><span>Livraison Chronopost</span><span style="font-weight:600;color:var(--n)">${t.ship ? eur(t.ship) : 'Offerte'}</span></div>${store.get('gift', false) && !items.every((l) => l.id === 'carte-cadeau') ? '<div class="tl"><span>Emballage cadeau</span><span style="font-weight:600;color:var(--n)">Offert</span></div>' : ''}
<div class="tt"><span>Total<small>TVA incluse</small></span><b>${eur(t.tot)}</b></div>${extra}
<div class="gar"><div>${I.lock}<p><b>Paiement sécurisé</b><span>Carte, Apple Pay, Google Pay ou PayPal, transactions chiffrées</span></p></div><div>${I.truck}<p><b>Livraison offerte</b><span>Dès 75 € d’achat, en Chronopost</span></p></div><div>${I.check}<p><b>Fabrication certifiée</b><span>Certification IFS Food</span></p></div><div>${I.phone}<p><b>Besoin d’aide ?</b><span>Notre équipe vous répond au <a href="tel:+33490020120">04&nbsp;90&nbsp;02&nbsp;01&nbsp;20</a></span></p></div></div></div></aside>`; };

R['panier'] = () => {
  const t = totals();
  if (!cart.length) return page(false, '', `<section class="empty"><h1 class="sr">Votre panier</h1><h2>Votre panier est vide</h2><p>La truffe noire fraîche de Provence est de saison, de mi-novembre à mars.</p>${btn('Découvrir la boutique', '#/boutique')}</section><section class="sec" style="padding-top:20px"><div class="grid">${['truffes-noires-fraiches-entieres', 'kit-brouillade', 'coffret-indispensable', 'huile-olive-truffe'].map((i) => card(P[i])).join('')}</div></section>`);
  const rest = 7500 - t.sub;
  return page(false, '', `<section style="padding:48px var(--px) 0"><div class="fil"><a href="#/">Accueil</a> / Panier</div><h1 style="font-size:clamp(46px,5vw,64px);line-height:1">Votre panier</h1></section>
<section class="ck" style="padding-top:32px"><div class="box cart"><div class="ship">${rest <= 0 ? '<b>Bonne nouvelle : la livraison est offerte.</b> Votre commande dépasse 75 €.' : `Plus que <b>${eur(rest)}</b> pour profiter de la livraison offerte.`}<div class="bar2"><i style="width:${Math.min(100, (t.sub / 7500) * 100)}%"></i></div></div>
<div class="hd"><span>Produit</span><span></span><span>Quantité</span><span style="text-align:right">Total</span><span></span></div>
${cart.map((l) => { const x = lineInfo(l); return `<div class="row"><a class="im" href="#/produit/${l.id}"><img src="${x.img}" alt=""></a><div><b>${x.p.nm}</b><span>${x.d}</span><br><span>${eur(x.unit)} l’unité</span></div><div class="q"><button data-a="cq" data-k="${l.key}" data-d="-1" aria-label="Moins">−</button>${l.q}<button data-a="cq" data-k="${l.key}" data-d="1" aria-label="Plus">+</button></div><div class="pr">${eur(x.unit * l.q)}</div><button class="x" data-a="rm" data-k="${l.key}" aria-label="Retirer">×</button></div>`; }).join('')}
<label class="x-gift"><input type="checkbox" data-a="gift"${store.get('gift', false) ? ' checked' : ''}><span><b>Emballage cadeau offert</b>Papier de soie noir, ruban et carte manuscrite. Aucun prix n’apparaît sur le colis.</span></label>
<div style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-top:22px"><a class="lk back" href="#/boutique">${I.arrow} Continuer mes achats</a><span style="font-size:13.5px;color:var(--gr)">Une truffe fraîche se conserve une dizaine de jours au réfrigérateur.</span></div></div>
${summary(`<form class="promo" data-a="promo"><input placeholder="Code promo" aria-label="Code promo"><button>Appliquer</button></form>${btn('Valider ma commande', '#/livraison', 'n full', 'style="margin-top:14px;padding-left:28px"')}${xpay(`<button type="button" class="xp xp-pp" data-go="#/paiement" aria-label="Payer avec PayPal">${XP_PP}</button>`)}`)}</section>
<section class="sec" style="padding-top:24px"><div class="tete"><div><div class="ey">Vous aimerez aussi</div><h2>Pour sublimer votre truffe</h2></div></div><div class="grid">${['huile-olive-truffe', 'brisures-truffe-ete', 'kit-brouillade', 'coffret-indispensable'].map((i) => card(P[i])).join('')}</div></section>`);
};

/* Jours d'expédition de la truffe fraîche : les 4 prochains lundis à jeudis */
const joursExp = () => { const out = [], d = new Date(); d.setHours(12, 0, 0, 0); while (out.length < 4) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w >= 1 && w <= 4) { const l = new Date(d); l.setDate(l.getDate() + 1); out.push({ v: d.toISOString().slice(0, 10), j: d.toLocaleDateString('fr-FR', { weekday: 'long' }), n: d.getDate(), m: d.toLocaleDateString('fr-FR', { month: 'long' }), l: l.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }) }); } } return out; };
const CLIENT0 = { email: '', prenom: '', nom: '', adresse: '', cp: '', ville: '', tel: '', pays: 'France' };
let client = store.get('client', CLIENT0);
client = client && typeof client === 'object' && !Array.isArray(client) ? { ...CLIENT0, ...Object.fromEntries(Object.entries(client).filter(([, v]) => typeof v === 'string')) } : { ...CLIENT0 };
const f = (k, l, type = 'text', extra = '') => `<label class="fld"><span>${l}</span><input name="${k}" type="${type}" value="${esc(client[k] || '')}" ${/placeholder=/.test(extra) ? '' : 'placeholder=" "'} ${extra}></label>`;
R['livraison'] = () => {
  if (!cart.length) return R['panier']();
  return ckHead(1) + `<section class="ck"><form data-a="liv" novalidate>
<div class="xpw"><p class="xpt">Paiement express</p>${xpay(`<button type="button" class="xp xp-pp" data-go="#/paiement" aria-label="Payer avec PayPal">${XP_PP}</button>`)}<p class="xpo"><span>ou renseignez vos informations</span></p></div>
<div class="box"><h3>Contact <span>Déjà client ? <a href="#/compte">Se connecter</a></span></h3>${f('email', 'Adresse e-mail', 'email', 'required autocomplete="email"')}<label class="chk"><input type="checkbox" checked>Recevoir les recettes du chef et l’ouverture des récoltes, une fois par mois</label></div>
<div class="box"><h3>Adresse de livraison</h3><div class="r2">${f('prenom', 'Prénom', 'text', 'required autocomplete="given-name"')}${f('nom', 'Nom', 'text', 'required autocomplete="family-name"')}</div>${f('societe', 'Entreprise (facultatif)', 'text', 'autocomplete="organization"')}${f('adresse', 'Adresse', 'text', 'required autocomplete="street-address"')}${f('cplt', 'Appartement, étage, digicode (facultatif)')}<div class="r3">${f('cp', 'Code postal', 'text', 'required autocomplete="postal-code"')}${f('ville', 'Ville', 'text', 'required autocomplete="address-level2"')}</div><div class="r2"><div class="fld dd dd-f" data-name="pays"><span>Pays</span><input type="hidden" name="pays" value="${esc(client.pays || 'France métropolitaine')}"><button type="button" class="dd-b" data-a="dd" aria-haspopup="listbox" aria-expanded="false"><b>${esc(client.pays || 'France métropolitaine')}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><ul class="dd-l" role="listbox" aria-label="Trier les produits">${['France métropolitaine', 'Corse'].map((p) => `<li role="option" tabindex="0" class="${p === (client.pays || 'France métropolitaine') ? 'on' : ''}" data-a="tri" data-v="${p}">${p}</li>`).join('')}</ul></div>${f('tel', 'Téléphone', 'tel', 'required autocomplete="tel"')}</div><label class="chk"><input type="checkbox" checked>Utiliser cette adresse pour la facturation</label></div>
<div class="box"><h3>Livraison <span>Expéditions du lundi au jeudi</span></h3><div class="opt on"><span class="r"></span><div><b>Livraison Chronopost à domicile</b><span>Truffe fraîche expédiée du lundi au jeudi matin, aucun envoi le week-end</span></div><b>${totals().ship ? eur(totals().ship) : 'Offerte'}</b></div><p style="font-size:13.5px;color:var(--gr);margin-top:6px">À réception, conservez la truffe au réfrigérateur, entre 2 °C et 5 °C.</p></div>${cart.some((l) => P[l.id].fresh) ? `<div class="box"><h3>Jour d’expédition <span>Truffe fraîche, du lundi au jeudi matin</span></h3><div class="jx" role="radiogroup" aria-label="Jour d’expédition souhaité">${joursExp().map((j, i) => `<button type="button" role="radio" class="jx-o${(client.exp || joursExp()[0].v) === j.v ? ' on' : ''}" aria-checked="${(client.exp || joursExp()[0].v) === j.v}" data-a="exp" data-v="${j.v}"><small>${j.j}</small><b>${j.n}</b><span>${j.m}</span><em>Livrée ${j.l}</em></button>`).join('')}</div></div>` : ''}
<div class="box"><h3>Un message à joindre ? <span>Facultatif, idéal pour un cadeau</span></h3><label class="fld"><span>Votre message, imprimé sur une carte</span><textarea name="msg" placeholder=" ">${esc(client.msg || '')}</textarea></label></div>
<p class="errm" style="color:#A4322A;font-size:14px;display:none;margin-bottom:10px">Merci de compléter les champs indiqués en rouge.</p>
<div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap"><a class="lk back" href="#/panier">${I.arrow} Retour au panier</a><button class="btn n" style="padding:8px 8px 8px 30px;gap:40px">Continuer vers le paiement<i>${I.arrow}</i></button></div></form>${summary()}</section>` + ckFoot;
};

let payMode = 'cb';
R['paiement'] = () => {
  if (!cart.length) return R['panier']();
  const c = client, t = totals();
  const adr = c.adresse ? `${esc(c.prenom)} ${esc(c.nom)}, ${esc(c.adresse)}, ${esc(c.cp)} ${esc(c.ville)}, ${esc(c.pays)}` : 'À renseigner';
  return ckHead(2) + `<section class="ck"><form data-a="pay">
<div class="box"><h3>Récapitulatif</h3><div class="rec"><div><span>Contact</span><b style="font-weight:500">${esc(c.email) || 'À renseigner'}</b><a href="#/livraison">Modifier</a></div><div><span>Livrer à</span><b style="font-weight:500">${adr}</b><a href="#/livraison">Modifier</a></div><div><span>Livraison</span><b style="font-weight:500">Livraison Chronopost, ${t.ship ? eur(t.ship) : 'offerte'}${cart.some((l) => P[l.id].fresh) ? `<br><span style="font-weight:400;color:var(--gr)">Expédition le ${new Date((c.exp || joursExp()[0].v) + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>` : ''}</b><a href="#/livraison">Modifier</a></div></div></div>
<div class="box"><h3>Paiement <span>Toutes les transactions sont chiffrées et sécurisées</span></h3>
<div class="pay" style="${payMode === 'cb' ? '' : 'border-color:var(--bd);border-width:1px'}"><button type="button" class="opt ${payMode === 'cb' ? 'on' : ''}" data-a="pm" data-m="cb"><span class="r"></span><b>Carte bancaire</b><span class="cards"><em>CB</em><em>VISA</em><em>MASTERCARD</em><em>AMEX</em></span></button>
${payMode === 'cb' ? `<div class="bd2"><p style="font-size:12.5px;color:var(--gr);margin-bottom:10px">Prototype : aucun paiement réel, n’entrez pas de vraie carte.</p><label class="fld"><span>Numéro de carte</span><input inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="off"></label><div class="r2"><label class="fld"><span>Date d’expiration (MM/AA)</span><input placeholder="08 / 28" autocomplete="off"></label><label class="fld"><span>Code de sécurité</span><input placeholder="•••" autocomplete="off"></label></div><label class="fld"><span>Titulaire de la carte</span><input placeholder=" " value="${esc((c.prenom + ' ' + c.nom).trim())}"></label></div>` : ''}</div>
<button type="button" class="opt ${payMode === 'pp' ? 'on' : ''}" data-a="pm" data-m="pp"><span class="r"></span><div><b>PayPal</b><span>Vous serez redirigé vers PayPal pour finaliser le paiement</span></div><b style="color:#003087;font-weight:700"><span style="color:#009cde;font-size:15px">Pay</span>Pal</b></button></div>
<div class="box"><h3>Adresse de facturation</h3><button type="button" class="opt on"><span class="r"></span><b>Identique à l’adresse de livraison</b><span></span></button><button type="button" class="opt"><span class="r"></span><b>Utiliser une autre adresse</b><span></span></button></div>
<div class="box"><label class="chk"><input type="checkbox" required><span>J’ai lu et j’accepte les <a href="#/legal/cgv" target="_blank"><u>conditions générales de vente</u></a> et la <a href="#/legal/confidentialite" target="_blank"><u>politique de confidentialité</u></a>.</span></label>
<button class="btn n full" style="margin-top:18px;padding:8px 8px 8px 30px;font-size:16px;font-weight:600">${payMode === 'pp' ? 'Continuer avec PayPal' : 'Payer ' + eur(t.tot)}<i style="width:44px;height:44px">${I.arrow}</i></button>
<p style="display:flex;justify-content:center;gap:8px;align-items:center;font-size:13px;color:var(--gr);margin-top:14px">${I.lock}Paiement sécurisé, vos données bancaires ne sont jamais conservées</p></div>
<a class="lk back" href="#/livraison">${I.arrow} Retour à la livraison</a></form>${summary()}</section>` + ckFoot;
};

R['confirmation'] = () => {
  let o = store.get('order', null);
  if (o && typeof o === 'object' && o.client && typeof o.client === 'object') o = { ...o, client: { ...CLIENT0, ...o.client }, items: nettoyerLignes(o.items), num: String(o.num || ''), tot: Number.isFinite(+o.tot) ? +o.tot : 0 }; else o = null;
  if (!o) { setTimeout(() => { location.hash = '#/boutique'; }, 0); return R['boutique'](); }
  const c = o.client;
  return ckHead(4) + `<div class="okh"><div class="big">✓</div><h1>Merci ${esc(c.prenom)},<br>votre commande est confirmée</h1><p>Commande n° ${o.num}. Un e-mail de confirmation vient d’être envoyé à ${esc(c.email)}.</p></div>
<section class="ck"><div><div class="box"><h3>Suivi de votre commande</h3><div class="tl2"><div class="on"><b>Commande confirmée</b>Aujourd’hui</div><div><b>Préparation</b>Truffes triées, brossées et canifées à la main</div><div><b>Expédition</b>Du lundi au jeudi matin, aucun envoi le week-end</div></div></div>
<div class="box"><h3>Informations</h3><div class="info"><div><span>Livraison</span>${esc(c.prenom)} ${esc(c.nom)}<br>${esc(c.adresse)}<br>${esc(c.cp)} ${esc(c.ville)}, ${esc(c.pays)}</div><div><span>Paiement</span>${o.mode === 'pp' ? 'PayPal' : 'Carte bancaire'}<br>${eur(o.tot)}, TVA incluse</div></div></div>
<div class="chefc"><img src="${IMG.PORTRAIT}" alt=""><div><h3>En attendant votre truffe</h3><p>Le conseil de Christian Étienne : ajoutez-la à la toute dernière minute, sur un plat bien chaud. Retrouvez ses recettes pour la sublimer.</p>${btn('Voir les recettes', '#/recettes', 'w')}</div></div>
<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">${btn('Continuer mes achats', '#/boutique')}<a class="btn o" href="#/compte/creer">Créer mon compte</a></div>
<p style="font-size:13.5px;color:var(--gr);margin-top:18px">Une question ? 04 90 02 01 20 ou contact@truffieresderabasse.com</p></div>${summaryFrom(o)}</section>` + ckFoot;
};
function summaryFrom(o) { const keep = cart; cart = o.items; const h = summary(); cart = keep; return h; }


/* ---------- Pages légales (contenu définitif fourni par le client) ---------- */
const LEGAL = {
  mentions: ['Mentions légales', [['Éditeur du site', 'Truffières de Rabasse, SAS au capital de 362 440 €. SIREN 404 765 844, RCS Avignon. SIRET 404 765 844 00034. TVA intracommunautaire FR37404765844. Siège social&nbsp;: 140 impasse les Archers, 84310 Morières-lès-Avignon. Téléphone&nbsp;: 04 90 02 01 20. E-mail&nbsp;: contact@truffieresderabasse.com.'], ['Directeur de la publication', 'Olivier Chavanon, contact@truffieresderabasse.com.'], ['Délégué à la protection des données', 'Olivier Chavanon, contact@truffieresderabasse.com.'], ['Hébergement', 'OVH SAS, 2 rue Kellermann, BP 80157, 59053 Roubaix Cedex 1, téléphone 1007.'], ['Propriété intellectuelle', 'Truffières de Rabasse est propriétaire des droits de propriété intellectuelle et détient les droits d’usage sur tous les éléments du site&nbsp;: textes, images, graphismes, logos, vidéos, icônes et sons. Toute reproduction, modification ou publication, même partielle, est interdite sans autorisation écrite préalable.'], ['Données personnelles et cookies', 'Vous disposez d’un droit d’accès, de modification et de suppression des informations collectées, à exercer auprès de contact@truffieresderabasse.com. Aucun cookie n’est déposé sans votre consentement&nbsp;; les cookies sont conservés 13 mois au maximum.'], ['Droit applicable', 'Tout litige relatif à l’utilisation du site est soumis au droit français, avec attribution de juridiction aux tribunaux compétents d’Avignon.']]],
  cgv: ['Conditions générales de vente', [['Vendeur', 'Truffières de Rabasse, SAS au capital de 362 440 €, 140 impasse les Archers, 84310 Morières-lès-Avignon. RCS Avignon 404 765 844, TVA FR37404765844. Téléphone&nbsp;: 04 90 02 01 20.'], ['Prix', 'Les prix sont indiqués en euros toutes taxes comprises, hors frais de livraison. Le prix de la truffe fraîche varie chaque semaine selon le marché. Livraison offerte dès 75 € d’achat.'], ['Paiement', 'Paiement comptant à la commande, par carte bancaire (CB, Visa, Mastercard) via le système sécurisé Stripe, ou par PayPal. La commande est confirmée par e-mail.'], ['Livraison', 'Livraison en France métropolitaine et en Corse. Les commandes sont traitées sous 72 h, du lundi au vendredi, dans la limite des stocks. La truffe fraîche est expédiée du lundi au jeudi matin, en transport express réfrigéré ou avec des pains de glace&nbsp;; aucun envoi le week-end. Délai maximal de livraison&nbsp;: 30 jours.'], ['Réclamations', 'En cas de commande incomplète ou de produit endommagé, contactez le service client sous 2 jours&nbsp;: 04 90 02 36 12, boutique@truffieresderabasse.com. Pour un colis endommagé, notez vos réserves sur le bon du transporteur.'], ['Droit de rétractation', 'Vous disposez de 14 jours à compter de la réception pour retourner à vos frais, scellés et dans leur état d’origine, les produits commandés, à l’exception des produits frais comme la truffe fraîche.'], ['Droit applicable', 'Les présentes conditions sont soumises à la loi française. Litiges avec des professionnels&nbsp;: tribunaux d’Avignon.']]],
  confidentialite: ['Politique de confidentialité', [['Données collectées', 'Adresse e-mail, téléphone, nom, prénom et adresse de livraison, uniquement pour traiter vos commandes, répondre à vos messages et, si vous l’acceptez, vous envoyer nos offres et la lettre d’information.'], ['Durée de conservation', 'Les données sont conservées pendant la durée nécessaire à la relation commerciale puis archivées selon les obligations légales.'], ['Vos droits', 'Vous disposez d’un droit d’accès, de rectification, d’opposition et de suppression de vos données, à exercer auprès de notre délégué à la protection des données, Olivier Chavanon&nbsp;: contact@truffieresderabasse.com. Vous pouvez aussi saisir la CNIL.']]],
  cookies: ['Gestion des cookies', [['Cookies utilisés', 'Le site utilise des cookies nécessaires à son fonctionnement (panier, préférences). Les cookies de mesure d’audience ne sont déposés qu’avec votre accord et sont conservés 13 mois au maximum.'], ['Modifier vos choix', 'Vous pouvez modifier vos préférences à tout moment depuis le lien « Cookies » en bas de page, ou depuis les réglages de votre navigateur.']]],
};
R['legal'] = (k) => {
  const [t, secs] = LEGAL[k] || LEGAL.mentions;
  return page(false, '', `<section class="sec legal"><div class="fil"><a href="#/">Accueil</a> / ${t}</div><h1>${t}</h1><p class="maj">Textes repris du site actuel de Truffières de Rabasse, à faire valider avant la mise en ligne.</p>${secs.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('')}<nav class="leg-n">${Object.entries(LEGAL).filter(([x]) => x !== k).map(([x, [l]]) => `<a href="#/legal/${x}">${l}</a>`).join('')}</nav></section>`);
};

/* ---------- Routeur ---------- */
const TITLES = { '': 'La truffe noire, en haute couture', 'la-truffe': 'La truffe', 'les-usages': 'Les usages', 'a-propos': 'À propos', recettes: 'Recettes', contact: 'Contact', legal: 'Informations légales', journal: 'Journal', boutique: 'Boutique', panier: 'Panier', livraison: 'Livraison', paiement: 'Paiement', confirmation: 'Confirmation' };
function render() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const [r, arg] = parts;
  const fn = R[r] || (r ? (R['404'] || R['']) : R['']);
  if (r === 'produit' && arg !== render.last) { gal = 0; qSel = 1; wSel = 100; }
  render.last = arg;
  document.body.dataset.r = r;
  if (window.__base === undefined) window.__base = r;
  app.innerHTML = fn(arg).replace(/« /g, '«&nbsp;').replace(/ »/g, '&nbsp;»').replace(/ ([:;!?])(?=[\s<])/g, '&nbsp;$1');
  document.title = (r === 'produit' && P[arg] ? P[arg].nm : TITLES[r] || TITLES['']) + ' | Truffières de Rabasse';
  if (window.__apresRendu) window.__apresRendu();
  if (window.__plusApres) window.__plusApres(r, arg);
  if (window.animer) animer();
  if (r === 'boutique' && arg && render.scroll !== false) { /* catégorie : on remonte en haut de liste */ }
}
window.addEventListener('hashchange', () => {
  const aller = () => { render(); if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); if (window.__apresRendu) window.__apresRendu(); goCarte(); };
  /* Transition native entre les pages (View Transitions API), avec repli simple */
  const base = location.hash.replace(/^#\/?/, '').split('/')[0], memeRubrique = base === window.__base && base === 'boutique'; window.__base = base;
  const calmeVT = matchMedia('(prefers-reduced-motion: reduce)').matches || memeRubrique; /* filtres de la boutique : changement immédiat, sans fondu de page */
  if (document.startViewTransition && !calmeVT) {
    /* l'ancienne page s'efface, puis la nouvelle apparaît ; ses animations d'entrée attendent la fin du fondu */
    window.__vtDelai = 240;
    try { const t = document.startViewTransition(aller); [t.ready, t.finished, t.updateCallbackDone].forEach((x) => x && x.catch(() => {})); } catch (e) { aller(); }
  } else if (!calmeVT) {
    /* navigateurs sans transition native : même fondu, fait à la main */
    const app = document.getElementById('app'); clearTimeout(window.__pgT);
    app.classList.add('pg-sort');
    window.__pgT = setTimeout(() => { window.__vtDelai = 120; aller(); app.classList.remove('pg-sort'); app.classList.add('pg-entre'); requestAnimationFrame(() => requestAnimationFrame(() => app.classList.remove('pg-entre'))); }, 230);
  } else aller();
});
const zoomPage = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--z')) || 1;
function goCarte() { const ancre = location.hash.split('/')[2]; if (ancre && ancre !== 'carte' && !location.hash.startsWith('#/produit') && !location.hash.startsWith('#/boutique') && !location.hash.startsWith('#/legal') && !location.hash.startsWith('#/journal')) setTimeout(() => { const c = document.getElementById(ancre); if (c) { if (window.__lenis) window.__lenis.scrollTo(c, { offset: -110 * zoomPage() }); else c.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 400); if (location.hash === '#/contact/carte') setTimeout(() => { const c = document.getElementById('carte'); if (c) { if (window.__lenis) window.__lenis.scrollTo(c, { offset: -90 * zoomPage() }); else c.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 60); }

/* ---------- Interactions ---------- */
/* Accordéons (menu mobile et bas de page) : hauteur animée en douceur, plusieurs rubriques ouvrables */
const accordeon = (item, panel, btn) => {
  const on = !item.classList.contains('ouvert'), h0 = panel.getBoundingClientRect().height;
  item.classList.toggle('ouvert', on); btn.setAttribute('aria-expanded', on);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const h1 = on ? panel.scrollHeight : 0;
  panel.getAnimations().forEach((x) => x.cancel());
  panel.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: on ? 520 : 420, easing: on ? 'cubic-bezier(.16,1,.3,1)' : 'cubic-bezier(.65,0,.35,1)' });
  const inner = panel.firstElementChild;
  if (inner) inner.animate(on ? [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }], { duration: on ? 480 : 260, easing: 'ease-out', delay: on ? 60 : 0, fill: 'backwards' });
};
document.addEventListener('click', (e) => {
  const m = e.target.closest('.mn-b');
  if (m) { accordeon(m.parentNode, m.parentNode.querySelector('.mn-s'), m); return; }
  const f = e.target.closest('.foot .fb');
  if (f && !matchMedia('(min-width:961px)').matches) { const c = f.closest('.fc'); accordeon(c, c.querySelector('.fl'), f); }
});
/* ---------- Méga-menu (ordinateur, survol) ---------- */
const mqMega = matchMedia('(min-width:961px) and (hover:hover)');
let megaT = 0, megaY = 0;
const megaVoile = () => { let v = document.querySelector('.mega-voile'); if (!v) { v = document.createElement('div'); v.className = 'mega-voile'; document.body.appendChild(v); } return v; };
let megaS = 0;
const megaFermer = () => { clearTimeout(megaT); megaT = 0; const bc = document.body.classList; if (bc.contains('mega-on')) { bc.add('mega-sort'); clearTimeout(megaS); megaS = setTimeout(() => bc.remove('mega-sort'), 600); } bc.remove('mega-on'); const m = document.querySelector('.mega'); if (m) m.inert = true; };
const megaOuvrir = (k) => {
  clearTimeout(megaT); megaT = 0; const m = document.querySelector('.mega'); if (!m) return; megaVoile();
  m.querySelectorAll('.mp').forEach((p) => p.classList.toggle('on', p.dataset.k === String(k)));
  m.inert = false; megaY = scrollY; clearTimeout(megaS); document.body.classList.remove('mega-sort'); document.body.classList.add('mega-on');
};
document.addEventListener('mouseover', (e) => {
  if (!mqMega.matches || document.body.classList.contains('menu-on')) return;
  const t = e.target, ouvert = document.body.classList.contains('mega-on');
  const l = t.closest('.nav nav a'), b = t.closest('.nav .d .btn');
  if (l || b) { const k = l ? [...l.parentNode.children].indexOf(l) : 6; clearTimeout(megaT); megaT = setTimeout(() => megaOuvrir(k), ouvert ? 40 : 110); return; }
  // tant que la souris reste dans l'en-tête ou dans la barre, on ne referme pas
  if (t.closest('.mega') || t.closest('header.nav')) { if (ouvert) { clearTimeout(megaT); megaT = 0; } else { clearTimeout(megaT); megaT = 0; } return; }
  if (ouvert) { clearTimeout(megaT); megaT = setTimeout(megaFermer, 320); } else { clearTimeout(megaT); megaT = 0; }
});
document.documentElement.addEventListener('mouseleave', () => { if (document.body.classList.contains('mega-on')) { clearTimeout(megaT); megaT = setTimeout(megaFermer, 320); } });
window.addEventListener('scroll', () => { if (document.body.classList.contains('mega-on') && Math.abs(scrollY - megaY) > 120) megaFermer(); }, { passive: true });
window.addEventListener('hashchange', megaFermer);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') megaFermer(); });

/* ---------- Recherche plein écran (façon maisons de luxe) ---------- */
const normT = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const PAGES_R = [['La truffe', '#/la-truffe', 'Variétés, truffière, cavage, questions fréquentes'], ['Les usages', '#/les-usages', 'Trois gammes et espace professionnel'], ['À propos', '#/a-propos', 'Histoire, chef Christian Étienne, engagements'], ['Recettes', '#/recettes', 'Les idées du chef'], ['Journal', '#/journal', 'Conseils et actualités'], ['Contact', '#/contact', 'Nous écrire, nous trouver']];
const rechResultats = (q) => {
  const n = normT(q.trim()); if (n.length < 2) return '';
  const pr = PRODUCTS.filter((p) => normT(p.nm + ' ' + (p.fmt || '') + ' ' + (CATS.find((c) => c[0] === p.cat) || ['', ''])[1]).includes(n)).sort((x, y) => (normT(y.nm).includes(n) ? 1 : 0) - (normT(x.nm).includes(n) ? 1 : 0)).slice(0, 8);
  const pg = PAGES_R.filter(([t, , d]) => normT(t + ' ' + d).includes(n));
  if (!pr.length && !pg.length) return `<p class="rch-v">Aucun résultat pour « ${esc(q)} ». Essayez « huile », « coffret » ou « truffe fraîche ».</p>`;
  return (pr.length ? `<div class="rch-t">Produits <span>${pr.length}</span></div><div class="rch-g">${pr.map((p) => `<a href="#/produit/${p.id}"><span class="rch-im"><span class="bl${blS(p.fx, p.img)}"><img class="${p.fx || ''}" src="${p.img}" alt=""></span></span><b>${p.nm}</b><span>${p.fmt || ''}</span></a>`).join('')}</div>` : '') + (pg.length ? `<div class="rch-t">Pages</div><div class="rch-p">${pg.map(([t, h, d]) => `<a href="${h}"><b>${t}</b><span>${d}</span></a>`).join('')}</div>` : '');
};
const rechOuvrir = () => {
  let o = $('.rch');
  if (!o) {
    o = document.createElement('div'); o.className = 'rch'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Recherche');
    o.innerHTML = `<div class="rch-in"><div class="rch-h"><label class="rch-f">${I.search}<input type="search" placeholder="Que recherchez-vous ?" aria-label="Rechercher un produit ou une page" autocomplete="off"></label><button type="button" class="rch-x" data-a="rch-x" aria-label="Fermer la recherche"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><div class="rch-s"><div class="rch-t">Suggestions</div><div class="rch-c">${['Truffe fraîche', 'Coffret', 'Huile', 'Sauce', 'Noix', 'Râpe'].map((x) => `<button type="button" data-a="rch-sg">${x}</button>`).join('')}</div></div><div class="rch-r" aria-live="polite"></div></div>`;
    document.body.appendChild(o);
    const inp = o.querySelector('input');
    inp.addEventListener('input', () => { o.querySelector('.rch-r').innerHTML = rechResultats(inp.value); o.classList.toggle('a-res', inp.value.trim().length > 1); });
  }
  if (window.__lenis) window.__lenis.stop();
  o.__prev = document.activeElement;
  requestAnimationFrame(() => { o.classList.add('on'); setTimeout(() => o.querySelector('input').focus({ preventScroll: true }), 120); });
};
const rechFermer = () => { const o = $('.rch'); if (!o || !o.classList.contains('on')) return; o.classList.remove('on'); if (window.__lenis) window.__lenis.start(); if (o.__prev && o.__prev.focus) o.__prev.focus({ preventScroll: true }); };
addEventListener('hashchange', rechFermer);
addEventListener('keydown', (e) => { if (e.key === 'Escape') rechFermer(); });
/* ---------- Cookies : carte discrète + centre de préférences (codes Bottega Veneta / Chanel) ---------- */
const CK = 'rabasse-cookies';
const ckLire = () => { try { const v = JSON.parse(localStorage.getItem(CK)); return v && typeof v === 'object' ? v : null; } catch (e) { return null; } };
const ckCacher = () => { const b = document.querySelector('.ckb'); if (!b) return; b.classList.remove('on'); b.classList.add('off'); setTimeout(() => b.remove(), 900); };
const ckFermerModale = () => { const m = document.querySelector('.ckm'); if (m && m.open) m.close(); };
const ckSauver = (mesure) => { try { localStorage.setItem(CK, JSON.stringify({ mesure, date: Date.now() })); } catch (e) {} ckCacher(); ckFermerModale(); toast(mesure ? 'Vos préférences sont enregistrées' : 'Seuls les cookies nécessaires sont utilisés', false); };
const ckBandeau = () => {
  if (ckLire() || document.querySelector('.ckb')) return;
  const b = document.createElement('section'); b.className = 'ckb'; b.setAttribute('aria-label', 'Gestion des cookies');
  b.innerHTML = `<div class="ckb-in"><p class="ckb-tx">Nous utilisons des cookies nécessaires au fonctionnement du site (panier, préférences, sécurité de la navigation) et, avec votre accord, des cookies de mesure d’audience qui nous aident à améliorer le site. Vous pouvez les accepter, les refuser ou choisir lesquels vous autorisez, et changer d’avis à tout moment depuis le bas de page. Pour en savoir plus sur les cookies utilisés, <a href="#/legal/cookies">cliquez ici</a>.</p><div class="ckb-a"><button type="button" class="btn ln" data-a="ck-pref">Paramétrer les cookies</button><button type="button" class="btn n" data-a="ck-non">Refuser les cookies optionnels</button><button type="button" class="btn n" data-a="ck-oui">Accepter les cookies optionnels</button></div></div>`;
  document.body.appendChild(b); requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add('on')));
};
const ckModale = () => {
  let m = document.querySelector('.ckm');
  if (!m) {
    m = document.createElement('dialog'); m.className = 'ckm'; m.setAttribute('aria-labelledby', 'ckm-titre');
    m.innerHTML = `<div class="ckm-h"><h2 id="ckm-titre">Paramètres des cookies</h2><button type="button" class="ckm-x" data-a="ck-x" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>
<div class="ckm-b"><p>Lors de votre visite, le site peut déposer des cookies sur votre appareil. Certains sont indispensables à son fonctionnement, d’autres nous aident à mesurer l’audience. Vous choisissez ceux que vous acceptez, et vous pouvez changer d’avis à tout moment depuis le bas de page.</p>
<div class="ckm-r"><div><b>Cookies strictement nécessaires</b><span>Panier, préférences et sécurité de la navigation. Ils ne peuvent pas être désactivés.</span></div><em>Toujours actifs</em></div>
<div class="ckm-r"><div><b id="ck-l-mesure">Mesure d’audience</b><span>Statistiques de fréquentation pour améliorer le site. Conservés 13 mois au maximum.</span></div><input class="sw" type="checkbox" role="switch" id="ck-mesure" aria-labelledby="ck-l-mesure"></div></div>
<div class="ckm-f"><button type="button" class="btn ln" data-a="ck-non">Tout refuser</button><button type="button" class="btn n" data-a="ck-ok">Confirmer la sélection</button></div>`;
    document.body.appendChild(m);
    m.addEventListener('close', () => { if (window.__lenis) window.__lenis.start(); });
  }
  const c = ckLire(); m.querySelector('#ck-mesure').checked = !!(c && c.mesure);
  if (window.__lenis) window.__lenis.stop();
  m.showModal();
};
setTimeout(ckBandeau, 1600);
/* Carte newsletter : une seule fois par visiteur, après le choix des cookies et un peu de lecture */
const NL = 'rabasse-nl', nlDebut = Date.now();
const nlVue = () => { try { return !!localStorage.getItem(NL); } catch (e) { return true; } };
const nlMarquer = (v) => { try { localStorage.setItem(NL, JSON.stringify({ v, date: Date.now() })); } catch (e) {} };
const nlFermer = (v = 'ferme') => { const c = document.querySelector('.nlc'); if (!c) return; nlMarquer(v); c.classList.remove('on'); c.classList.add('off'); const vl = document.querySelector('.nlc-v'); if (vl) { vl.classList.remove('on'); setTimeout(() => vl.remove(), 900); } setTimeout(() => c.remove(), 900); };
const nlCarte = () => {
  if (matchMedia('(max-width:960px)').matches) return;
  if (nlVue() || document.querySelector('.nlc')) return;
  const c = document.createElement('section'); c.className = 'nlc'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-labelledby', 'nlc-t');
  c.innerHTML = `<div class="nlc-im"><img src="${IMG.CANIF}" alt="Une truffe noire tranchée au canif, entre les mains d’un trufficulteur" decoding="async"></div>
<div class="nlc-c"><button type="button" class="nlc-x" data-a="nl-x" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
<p class="nlc-ey">Le club des amateurs</p><h2 id="nlc-t">Dans les coulisses de la truffe</h2><p class="nlc-p">Tests produits, expériences culinaires, astuces de professionnels et actualités de la saison, directement dans votre boîte mail.</p>
<form data-a="club" data-nl="1" novalidate><label class="sr" for="nlc-mail">Votre adresse e-mail</label><input id="nlc-mail" name="email" type="email" required autocomplete="email" placeholder="Votre adresse e-mail" aria-describedby="nlc-msg nlc-rgpd"><button class="btn n" type="submit">S’inscrire</button></form>
<p class="club-msg" id="nlc-msg" role="status" aria-live="polite"></p><p class="nlc-rgpd" id="nlc-rgpd">Une lettre par mois au plus, désinscription en un clic. <a href="#/legal/confidentialite">Confidentialité</a></p></div>`;
  const v = document.createElement('div'); v.className = 'nlc-v'; v.dataset.a = 'nl-x';
  document.body.append(v, c); requestAnimationFrame(() => requestAnimationFrame(() => { c.classList.add('on'); v.classList.add('on'); }));
};
const nlTester = () => {
  if (matchMedia('(max-width:960px)').matches) return;
  if (nlVue() || document.querySelector('.nlc') || !ckLire() || document.querySelector('.ckb')) return;
  if (Date.now() - nlDebut < 9000 || scrollY < innerHeight * 0.9) return;
  if (/^#\/(panier|livraison|paiement|confirmation)/.test(location.hash)) return;
  const b = document.body.classList; if (b.contains('menu-on') || b.contains('mega-on') || document.querySelector('.tir-w.on, .rch.on, dialog[open]')) return;
  nlCarte();
};
addEventListener('scroll', nlTester, { passive: true });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.querySelector('.nlc.on')) nlFermer(); });
addEventListener('hashchange', () => { if (/^#\/(panier|livraison|paiement|confirmation)/.test(location.hash)) { document.querySelectorAll('.nlc, .nlc-v').forEach((x) => x.remove()); } });

document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]');
  if (g) { location.hash = g.dataset.go; return; }
  const a = e.target.closest('[data-a]'); if (!a) return;
  const d = a.dataset, act = d.a;
  const keep = () => { const y = scrollY; render(); scrollTo(0, y); };
  if (act === 'menu') { const on = $('.mnav').classList.toggle('on'); document.body.classList.toggle('menu-on', on); a.setAttribute('aria-expanded', on); a.setAttribute('aria-label', on ? 'Fermer le menu' : 'Ouvrir le menu'); if (on && e.detail === 0) setTimeout(() => { const f = $('.mnav .mn-b'); if (f) f.focus(); }, 60); }
  else if (act === 'reas-p' || act === 'reas-n') { const r = a.parentNode.querySelector('.reas'), w = r.clientWidth, max = r.scrollWidth - w, d = act === 'reas-n' ? 1 : -1; let x = Math.round(r.scrollLeft / w + d) * w; if (x > max + 2) x = 0; if (x < -2) x = max; r.scrollTo({ left: x, behavior: 'smooth' }); }
  else if (act === 'tir-x') tiroirFermer();
  else if (act === 'srch') { if (document.body.classList.contains('menu-on')) { const bu = $('.burger'); if (bu) bu.click(); } rechOuvrir(); }
  else if (act === 'rch-x') rechFermer();
  else if (act === 'rch-sg') { const i = $('.rch input'); i.value = a.textContent; i.dispatchEvent(new Event('input')); i.focus(); }
  else if (act === 'ck-oui') ckSauver(true);
  else if (act === 'ck-non') ckSauver(false);
  else if (act === 'ck-ok') ckSauver(!!document.querySelector('#ck-mesure')?.checked);
  else if (act === 'ck-pref') ckModale();
  else if (act === 'nl-x') nlFermer();
  else if (act === 'ck-x') ckFermerModale();
  else if (act === 'pw') { const i = a.parentNode.querySelector('input'); const v = i.type === 'password'; i.type = v ? 'text' : 'password'; a.setAttribute('aria-label', v ? 'Masquer le mot de passe' : 'Afficher le mot de passe'); a.classList.toggle('on', v); }
  else if (act === 'soon') { e.preventDefault(); toast('L’espace client sera disponible à la mise en ligne du site', false); }
  else if (act === 'add') { addToCart(d.id); a.classList.add('ajoute'); a.setAttribute('aria-label', 'Ajouté au panier'); clearTimeout(a.__t); a.__t = setTimeout(() => { a.classList.remove('ajoute'); a.setAttribute('aria-label', 'Ajouter au panier'); }, 1800); }
  else if (act === 'fav') { fav = fav.includes(d.id) ? fav.filter((x) => x !== d.id) : [...fav, d.id]; store.set('fav', fav); a.classList.toggle('on'); }
  else if (act === 'gal') { gal = +d.i; keep(); }
  else if (act === 'w') { wSel = +d.w; keep(); }
  else if (act === 'q') { qSel = Math.max(1, qSel + +d.d); keep(); }
  else if (act === 'buy' || act === 'buynow') { const p = P[d.id]; addToCart(d.id, qSel, p.fresh || d.id === 'carte-cadeau' ? wSel : undefined); if (act === 'buynow') location.hash = '#/livraison'; else { const b = $('.pan b'); if (b) b.textContent = totals().n; } }
  else if (act === 'cq') { const l = cart.find((x) => x.key === d.k); l.q = Math.max(1, l.q + +d.d); saveCart(); keep(); }
  else if (act === 'rm') { const fm = /livraison/.test(location.hash) && $('.ck form'); if (fm) { client = { ...client, ...Object.fromEntries(new FormData(fm)) }; store.set('client', client); } cart = cart.filter((x) => x.key !== d.k); saveCart(); document.querySelectorAll('.pan b').forEach((b) => { b.textContent = totals().n; }); if (!cart.length && /livraison|paiement/.test(location.hash)) location.hash = '#/panier'; else keep(); }
  else if (act === 'pm') { payMode = d.m; keep(); }
  else if (act === 'exp') { client.exp = d.v; store.set('client', client); a.parentNode.querySelectorAll('.jx-o').forEach((b) => { const on = b === a; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); }
  else if (act === 'seg') { const b = e.target.closest('button'); if (b) { a.querySelectorAll('button').forEach((x) => x.classList.remove('on')); b.classList.add('on'); } }
});
function trier(v) {
  document.querySelectorAll('.grp .grid').forEach((gr) => { const cards = [...gr.children]; const pr = (c) => P[c.querySelector('.im').getAttribute('href').split('/').pop()].pr; cards.sort((x, y) => (v === 'asc' ? pr(x) - pr(y) : v === 'desc' ? pr(y) - pr(x) : PRODUCTS.indexOf(P[x.querySelector('.im').getAttribute('href').split('/').pop()]) - PRODUCTS.indexOf(P[y.querySelector('.im').getAttribute('href').split('/').pop()]))); cards.forEach((c) => gr.appendChild(c)); });
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a="dd"]'), o = e.target.closest('[data-a="tri"]');
  const cur = (b || o) ? (b || o).closest('.dd') : null;
  document.querySelectorAll('.dd.open').forEach((d) => { if (d !== cur || o) { d.classList.remove('open'); d.querySelector('.dd-b').setAttribute('aria-expanded', 'false'); } });
  if (b) { const on = cur.classList.toggle('open'); b.setAttribute('aria-expanded', on); return; }
  if (o) {
    cur.querySelectorAll('li').forEach((li) => li.classList.toggle('on', li === o));
    cur.querySelector('.dd-b b').textContent = o.textContent; if (cur.classList.contains('tri')) cur.querySelector('.dd-b').setAttribute('aria-label', 'Trier par : ' + o.textContent);
    if (cur.dataset.sort) trier(o.dataset.v);
    if (cur.dataset.name) cur.querySelector('input[type="hidden"]').value = o.dataset.v;
  }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.dd.open').forEach((d) => d.classList.remove('open')); if (e.key === 'Escape' && document.body.classList.contains('menu-on')) { const b = $('.burger'); if (b) { b.click(); b.focus(); } } if (e.key === 'Tab' && document.body.classList.contains('menu-on')) { const f = [$('.burger'), ...document.querySelectorAll('.mnav a')].filter(Boolean); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } if (e.key === 'Enter' && e.target.matches('.dd-l li')) e.target.click(); });
document.addEventListener('change', (e) => {
  if (e.target.matches('[data-a="sort"]')) {
    const v = e.target.value;
    document.querySelectorAll('.grp .grid').forEach((gr) => { const cards = [...gr.children]; const pr = (c) => P[c.querySelector('.im').getAttribute('href').split('/').pop()].pr; if (v) cards.sort((x, y) => (v === 'asc' ? pr(x) - pr(y) : pr(y) - pr(x))); cards.forEach((c) => gr.appendChild(c)); });
  }
});
document.addEventListener('submit', (e) => {
  const fm = e.target, act = fm.dataset.a; e.preventDefault();
  if (act === 'club') {
    const inp = fm.querySelector('input'), msg = fm.parentElement.querySelector('.club-msg'), v = inp.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    fm.classList.toggle('err', !ok); inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok) { msg.className = 'club-msg err'; msg.textContent = v ? 'Cette adresse e-mail ne semble pas valide. Vérifiez-la, par exemple prenom@domaine.fr.' : 'Indiquez votre adresse e-mail pour vous inscrire.'; inp.focus(); return; }
    fm.classList.add('ok'); fm.querySelector('button').disabled = true; inp.readOnly = true;
    msg.className = 'club-msg ok'; msg.textContent = `Merci ! Un e-mail de confirmation vient d’être envoyé à ${v}.`;
    if (fm.dataset.nl) { nlMarquer('inscrit'); setTimeout(() => nlFermer('inscrit'), 3200); } else nlMarquer('inscrit');
  }
  else if (act === 'form') { if (!fm.reportValidity()) return; fm.innerHTML = `<p style="padding:20px 0;font-size:17px">${fm.dataset.msg}</p>`; }
  else if (act === 'promo') { const i = fm.querySelector('input'); i.value = ''; i.placeholder = 'Ce code n’est pas valide'; }
  else if (act === 'liv') {
    let ok = true;
    fm.querySelectorAll('input[required]').forEach((i) => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.closest('.fld').classList.toggle('err', bad); if (bad) ok = false; });
    fm.querySelector('.errm').style.display = ok ? 'none' : 'block';
    if (!ok) { fm.querySelector('.err input').focus(); return; }
    const data = Object.fromEntries(new FormData(fm)); client = { ...client, ...data }; store.set('client', client);
    location.hash = '#/paiement';
  } else if (act === 'pay') {
    if (!fm.reportValidity()) return;
    const order = { num: 'TR-' + (20000 + Math.floor(Math.random() * 9000)), items: cart, tot: totals().tot, client, mode: payMode };
    store.set('order', order); cart = []; saveCart();
    location.hash = '#/confirmation';
  }
});

if (window.__plus) window.__plus();
render();
goCarte();
/* Bouton « remonter en haut » */
const haut = document.querySelector('.haut');
const majHaut = () => { if (!haut) return; const f = document.querySelector('.foot'); const pres = f && f.getBoundingClientRect().top < innerHeight - 80; haut.classList.toggle('on', scrollY > 600 && !pres); };
window.addEventListener('scroll', majHaut, { passive: true }); majHaut();
haut && haut.addEventListener('click', () => { if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 }); else window.scrollTo({ top: 0, behavior: 'smooth' }); });
/* En-tête fixe : bascule en blanc dès qu'on défile */
const NAV_SEUIL = 160;
let navMinuteur;
const majNav = () => {
  const b = document.body, ovl = !!document.querySelector('.nav.ovl');
  if (b.classList.contains('saisie')) return; /* clavier ouvert : l'en-tête ne bouge pas */
  if (!ovl) { b.classList.remove('navout', 'navback'); b.classList.toggle('sc', scrollY > 40); return; }
  const veut = scrollY > NAV_SEUIL;
  if (veut && (!b.classList.contains('sc') || b.classList.contains('navout'))) {
    clearTimeout(navMinuteur); b.classList.remove('navout', 'navback'); b.classList.add('sc');
  } else if (!veut && b.classList.contains('sc') && !b.classList.contains('navout')) {
    b.classList.add('navout');
    navMinuteur = setTimeout(() => {
      if (scrollY <= NAV_SEUIL) { b.classList.remove('sc', 'navout'); b.classList.add('navback'); navMinuteur = setTimeout(() => b.classList.remove('navback'), 500); }
      else b.classList.remove('navout');
    }, 480);
  }
};
window.addEventListener('hashchange', () => { clearTimeout(navMinuteur); document.body.classList.remove('sc', 'navout', 'navback'); setTimeout(majNav, 0); });
window.addEventListener('scroll', majNav, { passive: true }); majNav();
/* Hauteur réelle de l'en-tête, pour décaler la page */
const majNavh = () => { const n = document.querySelector('header.nav'); document.body.classList.toggle('ovlp', !!document.querySelector('.nav.ovl')); if (n) document.documentElement.style.setProperty('--navh', n.offsetHeight + 'px'); };
/* Recalcul juste après chaque rendu de page (la transition de page rend la page un peu plus tard que l'événement hashchange) */
window.__apresRendu = () => { if (matchMedia('(max-width:960px)').matches) document.querySelectorAll('.reasw .reas [class*="a-"]').forEach((e) => e.classList.add('vu', 'fini')); clearTimeout(navMinuteur); document.body.classList.remove('navout', 'navback'); if (document.querySelector('.nav.ovl') && scrollY <= NAV_SEUIL) document.body.classList.remove('sc'); majNavh(); majNav(); };
setTimeout(() => { if (matchMedia('(max-width:960px)').matches) document.querySelectorAll('.reasw .reas [class*="a-"]').forEach((e) => e.classList.add('vu', 'fini')); }, 0);
window.addEventListener('resize', majNavh); window.addEventListener('hashchange', () => setTimeout(majNavh, 0)); window.addEventListener('scroll', majNavh, { passive: true }); majNavh();

/* Mobile façon abazdeco.fr : barre d'actions en bas, menu fermé à chaque page */
const mbar = document.createElement('div');
mbar.className = 'mbar';
mbar.innerHTML = `<a class="mbar-s" href="#/boutique">Boutique</a>`;
document.body.appendChild(mbar);
const majMbar = () => {
  const r = location.hash.replace(/^#\/?/, '').split('/')[0];
  const exclu = ['boutique', 'panier', 'livraison', 'paiement', 'confirmation', 'produit'].includes(r);
  const f = document.querySelector('.foot');
  const pres = f && f.getBoundingClientRect().top < innerHeight - 40;
  mbar.classList.toggle('on', !exclu && scrollY > 240 && !pres);
};
window.addEventListener('scroll', majMbar, { passive: true });
/* Fiche produit mobile : prix et bouton d'achat toujours à portée de pouce */
const mbuy = document.createElement('div');
mbuy.className = 'mbuy';
document.body.appendChild(mbuy);
mbuy.addEventListener('click', (e) => { if (e.target.closest('button')) { const b = document.querySelector('.buy [data-a="buy"]'); if (b) b.click(); } });
const majMbuy = () => {
  const b = document.querySelector('.buy [data-a="buy"]');
  if (!b || !location.hash.startsWith('#/produit/')) { mbuy.classList.remove('on'); document.body.classList.remove('mbuy-on'); if (mbuy.dataset.h) { mbuy.innerHTML = ''; mbuy.dataset.h = ''; } return; }
  const r = b.getBoundingClientRect();
  const f = document.querySelector('.foot');
  const pres = f && f.getBoundingClientRect().top < innerHeight - 40;
  const prix = (document.querySelector('.fp .prix b') || {}).textContent || '';
  const nom = (document.querySelector('.fp h1') || {}).textContent || '';
  const im = (document.querySelector('.fp .main img') || {}).src || '';
  const sous = (document.querySelector('.fp .lat') || {}).textContent || '';
  const bp = (document.querySelector('.fp .buy .bp') || {}).textContent || '';
  const html = `<img class="mb-im" src="${im}" alt=""><p><span>${nom}</span><small>${sous}</small><b>${prix}</b></p><button type="button" aria-label="Ajouter au panier${bp}">Ajouter au panier<em>${bp}</em></button>`;
  if (mbuy.dataset.h !== html) { mbuy.innerHTML = html; mbuy.dataset.h = html; }
  const bureau = matchMedia('(min-width:961px)').matches;
  mbuy.classList.toggle('on', (r.bottom < 72 || (!bureau && r.top > innerHeight)) && !pres);
  document.body.classList.toggle('mbuy-on', mbuy.classList.contains('on'));
};
window.addEventListener('scroll', majMbuy, { passive: true });
window.addEventListener('hashchange', () => setTimeout(majMbuy, 80));
document.addEventListener('click', () => setTimeout(majMbuy, 80));
majMbuy();

window.addEventListener('hashchange', () => { document.body.classList.remove('menu-on'); setTimeout(majMbar, 50); });
majMbar();


/* ---------- Mouvement premium (sur le modèle d'abazdeco.fr, sans flou ni rideau) ----------
   Entrées longues et amples (courbe expo), titres par la gauche, titres sur photo par le bas,
   surtitres lettre par lettre, mots qui s'allument au défilement, icônes une par une,
   photos qui suivent la souris, onde au clic, boutons magnétiques, défilement fluide (Lenis)
   et transitions natives entre les pages (View Transitions). */
(() => {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const souris = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const TUNNEL = ['panier', 'livraison', 'paiement', 'confirmation'];
  const route = () => location.hash.replace(/^#\/?/, '').split('/')[0];

  /* 1. Défilement fluide, uniquement à la souris / au pavé tactile */
  if (!calme && souris && window.Lenis) {
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, anchors: false });
    window.__lenis = lenis;
    const boucle = (t) => { lenis.raf(t); requestAnimationFrame(boucle); };
    requestAnimationFrame(boucle);
    new MutationObserver(() => (document.body.classList.contains('menu-on') ? lenis.stop() : lenis.start())).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  /* 2. Qui s'anime, et comment */
  const MASQUE = '.hero h1';                                       // titre du hero : sort par le bas, ligne par ligne
  const DU_BAS = '.ph2 h1, .gam h3, .engag .big h2';               // titres posés sur une photo : montent depuis le bas
  const TITRES = 'h1, h2, .trio h3, .rse h3, .lab h3, .steps4 h3, .engag .lst h3, .pros h3, .rgrid h3, .jg h3, .foot .c>div:first-child .logo'; // arrivent par la gauche
  const ICONES = '.icb, .ass svg, .note svg, .gam .rd, .lk svg';    // arrivent une par une
  const MOTS = '.chefb .t>p:not(.nick), .split.chef .t>p:not(.nick), .engag .big .t>p';  // s'allument au défilement
  const APPARAIT = ['.fil', '.hero p', '.ph2 p', '.acts .btn', '.kpi>div', '.facts>div', '.stats>div', '.chefb .t p', '.chefb .btn', '.split .t>*:not(h2):not(.ey)',
    '.tete .lk', '.intro2 p', '.intro2 .btn', '.pc', '.rgrid small', '.rgrid p', '.jg small', '.jg p', '.jf', '.trio p', '.lab p', '.lab img', '.rse p', '.pros p', '.steps4 p', '.var>*', '.faq details',
    '.us .t>*:not(h2):not(.ey)', '.engag .big .t>*:not(h2):not(.ey)', '.engag .lst p', '.reas p', '.nlr .nlr-o', '.nlr .club-f', '.ct .co>*:not(h2):not(.ey)', '.ct form', '.news a',
    '.legal p', '.fp .inf>*:not(h1):not(.ey)', '.fp .main', '.bar', '.feat .t>*:not(.ey)', '.info>*', '.tl2>*', '.duo .t>*:not(.ey)', '.chefc', '.foot .c h5', '.foot .c>div:not(:first-child) a', '.foot .c p', '.foot .b>*'];
  const PHOTOS = '.gam a, .chefb .im, .split .im, .engag .big, .us .im, .rgrid .im, .jg .im, .jf .im, .duo .ims>div, .ct .co .im';
  const PARALLAXE = [['.hero>img', .1], ['.hero>video', .1], ['.ph2>img', .08], ['.engag .big>img', .06], ['.chefb .im>img', .05], ['.split .im img', .05]];
  let io = null, io2 = null, dernier = null, premiere = true;

  // film du hero : lecture seulement quand il est à l'écran
  const ioFilm = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
    if (!v.isConnected) { ioFilm.unobserve(v); return; }
    if (isIntersecting) { v.muted = true; const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
  }));

  window.animer = () => {
    const app = document.getElementById('app');
    if (!app) return;
    app.querySelectorAll('.hero>video').forEach((v) => ioFilm.observe(v));
    if (calme || TUNNEL.includes(route())) { app.classList.add('anim-off'); return; }
    app.classList.remove('anim-off');
    const nouvellePage = location.hash !== dernier;
    dernier = location.hash;
    const cibles = [];
    const pris = new Set();
    const ajoute = (e, cls) => { if (pris.has(e)) return; pris.add(e); e.classList.add(cls); cibles.push(e); };
    const exclu = (e) => e.closest('.pc, .mnav, .box, .sum, .nav');
    app.querySelectorAll(MASQUE).forEach((h) => { if (!h.querySelector(':scope > .rl')) h.innerHTML = `<span class="rl"><span>${h.innerHTML}</span></span>`; ajoute(h, 'a-masque'); });
    app.querySelectorAll(DU_BAS).forEach((h) => ajoute(h, 'a-bas'));
    app.querySelectorAll(TITRES).forEach((h) => { if (!exclu(h)) ajoute(h, 'a-gauche'); });
    // surtitres : lettre par lettre (le petit trait se dessine d'abord)
    app.querySelectorAll('.ey').forEach((e) => {
      if (exclu(e)) return;
      if (!e.querySelector('.ey-t')) { const t = e.textContent; e.innerHTML = `<span class="ey-t" aria-label="${t.replace(/"/g, '&quot;')}">${[...t].map((c, i) => `<span aria-hidden="true" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</span>`; }
      ajoute(e, 'a-lettres');
    });
    // grandes phrases : les mots s'allument avec le défilement
    app.querySelectorAll(MOTS).forEach((p) => {
      if (!p.querySelector('.mot')) p.innerHTML = p.innerHTML.split(/(\s+)/).map((w) => (/\S/.test(w) && !/[<>]/.test(w) ? `<span class="mot">${w}</span>` : w)).join('');
      p.classList.add('a-mots'); pris.add(p);
    });
    APPARAIT.forEach((sel) => app.querySelectorAll(sel).forEach((e) => {
      if (pris.has(e) || e.closest('.a-a, details, .nav, .a-mots')) return;
      ajoute(e, 'a-a');
    }));
    app.querySelectorAll(ICONES).forEach((e) => { if (!e.closest('.nav, .mnav, .box')) ajoute(e, 'a-i'); });
    app.querySelectorAll(PHOTOS).forEach((e) => ajoute(e, 'a-p'));
    // cascades : éléments frères ; icônes une par une dans chaque bloc
    const groupes = new Map();
    cibles.forEach((e) => {
      const ic = e.classList.contains('a-i');
      const cle = ic ? (e.closest('section, footer, .lst, .reas, .ass, .soc') || e.parentElement) : e.parentElement;
      if (!groupes.has(cle)) groupes.set(cle, { i: [], x: [] });
      groupes.get(cle)[ic ? 'i' : 'x'].push(e);
    });
    groupes.forEach((g) => {
      g.x.forEach((e, n) => e.style.setProperty('--d', Math.min(n * 0.1, 0.6).toFixed(2) + 's'));
      g.i.forEach((e, n) => e.style.setProperty('--d', (0.2 + n * 0.15).toFixed(2) + 's'));
    });
    PARALLAXE.forEach(([sel, f]) => app.querySelectorAll(sel).forEach((img) => { img.dataset.px = f; img.classList.add('a-x'); }));
    // en-tête : entrée orchestrée au premier chargement (liens, icônes, bouton Boutique par la droite)
    const nav = app.querySelector('.nav');
    if (nav && premiere) { nav.classList.add('a-nav'); requestAnimationFrame(() => setTimeout(() => nav.classList.add('vu'), 80)); setTimeout(() => nav.classList.add('nav-fini'), 3200); }
    premiere = false;
    if (!nouvellePage) { // mise à jour sur place (quantité, poids…) : rien ne se rejoue
      cibles.forEach((e) => e.classList.add('vu', 'fini'));
      parallaxe(); mots(); aimants(); return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      const g = en.target.closest('.gam');
      (g ? [...g.querySelectorAll('.a-p, .a-bas, .a-i')] : [en.target]).forEach(montrer);
    }), { rootMargin: '0px 0px -8% 0px' });
    // cartes des gammes : leur entrée démarre un peu avant qu'elles arrivent à l'écran, pour ne jamais laisser de vide (24/12/2026)
    if (io2) io2.disconnect();
    io2 = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { const g = en.target.closest('.gam'); io2.unobserve(en.target); [...g.querySelectorAll('.a-p, .a-bas, .a-i')].forEach(montrer); } }), { rootMargin: '0px 0px 25% 0px' });
    const delai = window.__vtDelai || 0, obs = io; window.__vtDelai = 0;
    cibles.forEach((e) => { if (e.closest('.hero, .ph2')) setTimeout(() => montrer(e), 60 + delai); else if (delai) setTimeout(() => { if (io === obs && e.isConnected) obs.observe(e); }, delai); else if (e.closest('.gam')) io2.observe(e); else io.observe(e); });
    parallaxe(); mots(); aimants();
  };
  function montrer(t) {
    if (io) io.unobserve(t);
    if (io2) io2.unobserve(t);
    const img = t.classList.contains('a-p') && t.querySelector('img');
    if (img && !img.complete) { // jamais de cadre vide : la photo apparaît une fois chargée
      const go = () => t.classList.add('vu'); img.addEventListener('load', go, { once: true }); img.addEventListener('error', go, { once: true }); setTimeout(go, 4000); return;
    }
    t.classList.add('vu');
  }
  // une fois l'entrée terminée, l'élément retrouve son état normal (les survols reprennent la main)
  document.addEventListener('animationend', (e) => {
    const t = e.target.closest('.a-masque, .a-bas, .a-gauche, .a-a, .a-i, .a-p, .a-lettres');
    if (t && t.classList.contains('vu')) setTimeout(() => t.classList.add('fini'), 2200);
  });
  // tout en bas de page, on affiche ce qui reste (la dernière ligne n'entre jamais dans la zone observée)
  addEventListener('scroll', () => {
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) document.querySelectorAll('#app .foot [class*="a-"]:not(.vu)').forEach(montrer);
  }, { passive: true });

  /* 3. Parallaxe douce des grandes images (ordinateur) et mots qui s'allument */
  let attente = false;
  function parallaxe() {
    if (calme || innerWidth < 961) return;
    const vh = innerHeight;
    document.querySelectorAll('#app .a-x').forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      img.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * -img.dataset.px).toFixed(1) + 'px');
    });
  }
  function mots() {
    if (calme) return;
    const vh = innerHeight;
    document.querySelectorAll('#app .a-mots').forEach((p) => {
      const r = p.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return;
      const k = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.48)));
      const m = p.querySelectorAll('.mot'), n = m.length;
      m.forEach((w, i) => { const v = Math.min(1, Math.max(0, k * (n + 6) / 6 - i / 6)); w.style.opacity = (0.5 + 0.5 * v).toFixed(3); });
    });
  }
  addEventListener('scroll', () => { if (!attente) { attente = true; requestAnimationFrame(() => { attente = false; parallaxe(); mots(); }); } }, { passive: true });
  addEventListener('resize', () => { parallaxe(); mots(); });

  /* 4. Boutons et icônes magnétiques */
  function aimants() {
    if (calme || !souris) return;
    document.querySelectorAll('#app .btn, #app .rd, #app .icb, #app .add, #app .hrt, .nav .pan, .nav .d>a, .haut, .burger').forEach((b) => {
      if (b.dataset.aimant) return;
      b.dataset.aimant = '1';
      const force = b.classList.contains('btn') ? 0.22 : 0.35;
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * force).toFixed(1) + 'px');
        b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * force).toFixed(1) + 'px'); b.classList.add('aim');
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
  }

  /* 5. Cartes photo (trois gammes) : la photo suit la souris, le texte part à l'opposé */
  function photosSouris() {
    if (calme || !souris) return;
    document.querySelectorAll('#app .gam a').forEach((c) => {
      if (c.dataset.suit) return;
      c.dataset.suit = '1';
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
        c.style.setProperty('--gx', (-dx * 26).toFixed(1) + 'px'); c.style.setProperty('--gy', (-dy * 18).toFixed(1) + 'px');
        c.style.setProperty('--gtx', (dx * 10).toFixed(1) + 'px'); c.style.setProperty('--gty', (dy * 6).toFixed(1) + 'px');
      });
      c.addEventListener('pointerleave', () => ['--gx', '--gy', '--gtx', '--gty'].forEach((k) => c.style.setProperty(k, '0px')));
    });
  }

  /* 6. Onde au clic / au toucher sur les boutons */
  if (!calme) document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest && e.target.closest('.btn, .ppb, .mbar a, .mbuy button, .bar .ch button, .wts button, .seg button');
    if (!b) return;
    const r = b.getBoundingClientRect(), t = Math.max(r.width, r.height) * 2.2, o = document.createElement('span');
    o.className = 'p-onde'; o.setAttribute('aria-hidden', 'true');
    o.style.width = o.style.height = t + 'px';
    o.style.left = (e.clientX - r.left - t / 2) + 'px'; o.style.top = (e.clientY - r.top - t / 2) + 'px';
    b.appendChild(o); setTimeout(() => o.remove(), 800);
  }, { passive: true });

  /* 7. FAQ : ouverture et fermeture fluides (hauteur animée, réponse en fondu) */
  if (!calme) document.addEventListener('click', (e) => {
    const s = e.target.closest && e.target.closest('.faq summary');
    if (!s || !s.parentElement.animate) return;
    const d = s.parentElement, rep = d.lastElementChild;
    if (!rep || rep === s) return;
    e.preventDefault();
    if (d.__a) d.__a.cancel();
    const h0 = d.offsetHeight; d.style.overflow = 'hidden';
    if (!d.open) {
      d.open = true; const h1 = d.offsetHeight;
      d.__a = d.animate({ height: [h0 + 'px', h1 + 'px'] }, { duration: 460, easing: 'cubic-bezier(.33,1,.68,1)' });
      rep.animate({ opacity: [0, 1], transform: ['translateY(-8px)', 'none'] }, { duration: 460, easing: 'cubic-bezier(.33,1,.68,1)' });
      d.__a.onfinish = () => { d.style.overflow = ''; d.__a = null; };
    } else {
      const hf = h0 - rep.offsetHeight;
      d.__a = d.animate({ height: [h0 + 'px', hf + 'px'] }, { duration: 420, easing: 'cubic-bezier(.33,1,.68,1)' });
      rep.animate({ opacity: [1, 0] }, { duration: 260, easing: 'ease-out', fill: 'forwards' });
      d.__a.onfinish = () => { d.open = false; d.style.overflow = ''; d.__a = null; };
    }
  });
  animer();
})();

/* Saisie au clavier sur mobile : pendant qu'un champ est actif, les barres flottantes se retirent et l'en-tête reste immobile,
   pour que la page ne saute pas quand le clavier s'ouvre ou se ferme */
(() => {
  const champ = (e) => e && e.matches && e.matches('input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), textarea, select');
  let t = 0;
  document.addEventListener('focusin', (e) => { if (champ(e.target)) { clearTimeout(t); document.body.classList.add('saisie'); } });
  document.addEventListener('focusout', (e) => { if (champ(e.target)) { clearTimeout(t); t = setTimeout(() => { if (!champ(document.activeElement)) document.body.classList.remove('saisie'); }, 350); } });
  addEventListener('hashchange', () => { if (!champ(document.activeElement)) document.body.classList.remove('saisie'); });
})();

/* ---------- Photos produits à la même taille ----------
   Chaque produit est recadré d'après son contour (BOX dans data.js) pour tenir
   dans un même carré centré, quelle que soit la marge blanche de la photo d'origine. */
(() => {
  const BOXU = {};
  PRODUCTS.forEach((p) => { if (BOX[p.id]) BOXU[p.img] = BOX[p.id]; });
  const imp = (el, k, v) => el.style.setProperty(k, v, 'important');
  const taille = (c) => {
    if (c.closest('.fp .main')) return 0.56;
    if (c.closest('.pc .im')) return 0.62;
    return 0.8;
  };
  const caler = () => {
    document.querySelectorAll('img').forEach((img) => {
      const b = BOXU[img.getAttribute('src')];
      if (!b) return;
      const bl = img.parentElement && img.parentElement.classList.contains('bl') ? img.parentElement : null;
      const t = bl || img;
      const c = t.parentElement;
      if (!c || !c.matches('.pc .im, .fp .main, .tir-im, .rch-im, .it .im, .cart .row .im')) return;
      const w = c.clientWidth, h = c.clientHeight;
      if (!w || !h) return;
      const [x0, y0, x1, y1, a] = b;
      const bw = x1 - x0, bh = y1 - y0, S = taille(c) * Math.min(w, h);
      const iw = (bw * a) / bh >= 1 ? S / bw : (S / bh) * a, ih = iw / a;
      if (getComputedStyle(c).position === 'static') c.style.position = 'relative';
      imp(t, 'position', 'absolute'); imp(t, 'inset', 'auto'); imp(t, 'padding', '0'); imp(t, 'margin', '0');
      imp(t, 'width', iw + 'px'); imp(t, 'height', ih + 'px'); imp(t, 'max-width', 'none'); imp(t, 'max-height', 'none');
      imp(t, 'left', (w / 2 - ((x0 + x1) / 2) * iw) + 'px'); imp(t, 'top', (h / 2 - ((y0 + y1) / 2) * ih) + 'px');
      if (bl) { imp(img, 'width', '100%'); imp(img, 'height', '100%'); imp(img, 'padding', '0'); imp(img, 'position', 'static'); }
      imp(img, 'object-fit', 'contain'); imp(img, 'scale', '1');
    });
  };
  let f = 0;
  const plus_tard = () => { cancelAnimationFrame(f); f = requestAnimationFrame(caler); };
  new MutationObserver(plus_tard).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', plus_tard);
  plus_tard();
})();

/* Panneau « Votre compte » : la molette au-dessus du panneau ne fait pas défiler la page */
window.addEventListener('wheel', (e) => { if (e.target.closest && e.target.closest('.accp')) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, passive: false });

/* Panneau « Votre compte » : la touche Échap le referme */
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; const w = document.activeElement && document.activeElement.closest && document.activeElement.closest('.accw'); if (w) { const a = w.querySelector(':scope > a'); a.focus(); a.blur(); } });
