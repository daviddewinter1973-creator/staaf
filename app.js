/* Staaf: de hele site in één script. Pagina's worden vooraf opgebouwd (tools/prerender.py);
   dit script neemt het daarna over, haalt de actuele status op en regelt winkelwagen en betalen. */
(function () {
'use strict';

/* ---------- Taal ---------- */
var L = location.pathname.indexOf('/en') === 0 && (location.pathname.length === 3 || location.pathname[3] === '/') ? 'en' : 'nl';
var STR = {
  nl: {
    skip: 'Naar de inhoud', gallery: 'Galerie Staaf · Bloemgracht 158', other: 'English', cart: 'Winkelwagen',
    nav: ['Werk', 'Prints', 'In opdracht', 'Toen we daar zo zaten', 'Over Staaf'],
    seeForSale: 'Bekijk wat te koop is', allSeries: 'Alle reeksen', commission: 'Schilderij in opdracht',
    work: 'Werk', all: 'Alles', forSale: 'Te koop', sold: 'Verkocht', reserved: 'Gereserveerd', unframedNote: 'Dit doek is van het frame gehaald en wordt niet meer actief aangeboden. Toch interesse? Stel je vraag, dan spreken we samen een prijs af.', notForSale: 'Niet te koop',
    works: function (n) { return n === 1 ? '1 werk' : n + ' werken'; }, none: 'Hier staat (nog) niets. Kies een andere reeks.',
    allWorks: 'Alle werken', medium: 'Techniek', size: 'Formaat', frame: 'Lijst', frameYes: 'Zwarte houten baklijst', series: 'Reeks',
    addCart: 'In winkelwagen', inCart: 'In je winkelwagen', toCart: 'Naar winkelwagen', added: 'Toegevoegd aan je winkelwagen',
    reserve: 'Reserveren', ask: 'Stel een vraag', priceOnRequest: 'Prijs op aanvraag', held: 'Iemand rekent dit werk op dit moment af.',
    soldNote: 'Dit werk heeft een thuis. Iets vergelijkbaars, maar dan van jou?', soldCta: 'Laat een schilderij maken',
    resNote: 'Dit werk is gereserveerd. Laat je gegevens achter, dan hoor je het als het weer vrijkomt.',
    nfsNote: 'Dit werk is niet te koop.',
    printOf: 'Er is een gesigneerde print van dit werk', viewPrint: 'Bekijk de print',
    pickupNote: 'Ophalen in de galerie aan de Bloemgracht, of bezorgen in overleg. Kijken voor je koopt kan ook: stuur een berichtje.',
    askTitle: { res: 'Reserveren', q: 'Vraag over dit werk', wait: 'Hou me op de hoogte' },
    askIntro: { res: 'Je zit nergens aan vast. We nemen binnen een dag contact met je op om het te regelen.', q: 'We antwoorden meestal dezelfde dag.', wait: 'Je hoort het zodra dit werk weer vrijkomt.' },
    name: 'Naam', email: 'E-mail', phone: 'Telefoon (mag leeg)', message: 'Bericht', send: 'Versturen', sending: 'Bezig…',
    sent: 'Dank je! Je bericht is binnen, we nemen contact met je op.', sendErr: 'Versturen lukte niet. Mail of app ons gerust direct.',
    moreFrom: 'Meer uit', moreWork: 'Meer werk',
    printsKick: 'Gesigneerde fine art prints', printsTitle: 'Prints',
    printsLede: 'Drie schilderijen uit Mokum in olie als Baryta fine art print. Met de hand gesigneerd en genummerd, in een oplage van 50 per formaat, met certificaat van echtheid. Los, of op dibond in een zwarte houten lijst.',
    format: 'Formaat', finish: 'Uitvoering', loose: 'Los', framed: 'Ingelijst', framedLong: 'Op dibond, zwarte houten lijst',
    edition: 'Oplage', editionVal: '50 per formaat, gesigneerd en genummerd', paper: 'Papier', paperVal: 'Baryta fine art', left: function (n) { return 'Nog ' + n + ' van de 50'; },
    soldOut: 'Uitverkocht', from: 'vanaf', originalSold: 'Het origineel is verkocht', originalAvail: 'Het origineel is te koop', viewOriginal: 'Bekijk het origineel',
    printShip: 'Losse prints sturen we per post in een stevige koker. Ingelijste prints: ophalen of bezorgen in overleg.',
    tiles: [['Prints', 'Gesigneerde prints in een oplage van 50'], ['In opdracht', 'Jouw plek, jouw mensen, in olieverf'], ['Toen we daar zo zaten', 'Een jaar lang Amsterdamse terrassen']],
    cartTitle: 'Winkelwagen', cartEmpty: 'Je winkelwagen is leeg.', cartBrowse: 'Bekijk het werk', original: 'Origineel', print: 'Print',
    remove: 'Verwijder', subtotal: 'Subtotaal', shipping: 'Verzending', total: 'Totaal', free: 'Gratis', inOverleg: 'In overleg',
    howGet: 'Hoe wil je het ontvangen?', pickup: 'Ophalen in de galerie', pickupSub: 'Bloemgracht 158, Amsterdam. We spreken samen een moment af.',
    deliver: 'Bezorgen', deliverSub: 'Een origineel of ingelijste print brengen we zelf of laten we vervoeren. Kosten en dag spreken we na de bestelling af.',
    post: 'Per post', you: 'Jouw gegevens', street: 'Straat en huisnummer', zip: 'Postcode', city: 'Plaats', country: 'Land',
    pay: 'Afrekenen', paying: 'Even geduld…', payNote: 'Je betaalt veilig via Mollie met iDEAL, creditcard, Apple Pay, PayPal, Bancontact of directe bankbetaling. Je hebt 14 dagen bedenktijd, zie de <a href="/voorwaarden">voorwaarden</a>.',
    unavailable: 'Niet meer beschikbaar',
    thanksTitle: 'Dank je wel!', thanksText: 'Je bestelling is binnen. We nemen contact met je op over ophalen of bezorgen.', thanksPickup: 'Je bestelling is binnen. We nemen binnen een paar dagen contact met je op om af te spreken wanneer je het komt ophalen, aan de Bloemgracht 158.', thanksDeliver: 'Je bestelling is binnen. We nemen binnen een paar dagen contact met je op om af te spreken wanneer we het bij je komen brengen.', thanksPost: 'Je bestelling is binnen. We sturen hem binnen een paar werkdagen op.',
    thanksBack: 'Terug naar het werk',
    aboutTitle: 'Over Staaf',
    seenTitle: 'Gezien bij',
    seen: [['2026', 'Hee Amsterdam, SBK Amsterdam'], ['2023', 'Overzichtstentoonstelling 50 jaar Staaf, Vrij Paleis'], ['2021', 'Boek Toen we daar zo zaten · Design Market Museumplein'], ['2019', 'Affordable Art Fair · Hotel Mercier'], ['2018', 'Wekelijkse rubriek Toen we daar zo zaten in Het Parool · Museum Identities · Sille Galerie, Oudewater'], ['2014', 'KunstRai · Mythe &amp; Muse, Loods 6'], ['2009', 'Affordable Art Fair'], ['sinds 2008', 'Open Ateliers Jordaan']],
    olderWork: 'Oudere reeksen',
    terms3: 'Liever in termijnen? Je kunt renteloos in termijnen betalen. Stel een vraag, dan regelen we het.',
    giftTitle: 'Cadeaubon', giftText: 'Liever de ander laten kiezen? Er is ook een cadeaubon van Galerie Staaf, voor een bedrag naar keuze. Te besteden aan een schilderij, een print of een schilderij in opdracht. Bestel hem via mail of WhatsApp.', giftMail: 'Cadeaubon Galerie Staaf',
    visit: 'Langskomen', whatsapp: 'WhatsApp', route: 'Route', directorLink: 'Werk als regisseur', commissionsLink: 'Schilderijen in opdracht',
    soldHead: 'Al verkocht', soldIntro: 'Deze werken hebben een thuis gevonden. Iets in deze geest, maar dan van jou? Dat kan in opdracht.',
    legal: { terms: 'Voorwaarden', privacy: 'Privacy', withdraw: 'Bestelling annuleren' },
    wdIntro: 'Je hebt 14 dagen bedenktijd vanaf de dag dat je je bestelling ontvangt. Wil je de koop annuleren? Vul dit formulier in. Je hoeft geen reden te geven. Je krijgt per mail een bevestiging.',
    wdOrder: 'Wat heb je gekocht?', wdDate: 'Besteld of ontvangen op', wdSend: 'Ik annuleer mijn koop', wdDone: 'Je annulering is binnen. We sturen je binnen een werkdag een bevestiging met de volgende stappen.',
    wdNote: 'Annuleren kan ook per mail of brief, met dezelfde gegevens. Schilderijen in opdracht vallen buiten de bedenktijd: die zijn speciaal voor jou gemaakt.'
  },
  en: {
    skip: 'Skip to content', gallery: 'Galerie Staaf · Bloemgracht 158', other: 'Nederlands', cart: 'Cart',
    nav: ['Work', 'Prints', 'Commissions', 'Toen we daar zo zaten', 'About'],
    seeForSale: 'See what is for sale', allSeries: 'All series', commission: 'Commission a painting',
    work: 'Work', all: 'All', forSale: 'For sale', sold: 'Sold', reserved: 'Reserved', unframedNote: 'This canvas has been taken off its stretcher and is no longer actively offered. Interested anyway? Ask us and we will agree on a price together.', notForSale: 'Not for sale',
    works: function (n) { return n === 1 ? '1 work' : n + ' works'; }, none: 'Nothing here (yet). Try another series.',
    allWorks: 'All work', medium: 'Medium', size: 'Size', frame: 'Frame', frameYes: 'Black wooden box frame', series: 'Series',
    addCart: 'Add to cart', inCart: 'In your cart', toCart: 'Go to cart', added: 'Added to your cart',
    reserve: 'Reserve', ask: 'Ask a question', priceOnRequest: 'Price on request', held: 'Someone is checking out this work right now.',
    soldNote: 'This work has found a home. Want something like it, made for you?', soldCta: 'Commission a painting',
    resNote: 'This work is reserved. Leave your details and we will let you know if it becomes available again.',
    nfsNote: 'This work is not for sale.',
    printOf: 'There is a signed print of this work', viewPrint: 'View the print',
    pickupNote: 'Collect at the gallery on the Bloemgracht, or delivery by arrangement. Want to see it first? Just send a message.',
    askTitle: { res: 'Reserve', q: 'Question about this work', wait: 'Keep me posted' },
    askIntro: { res: 'No obligation. We will get in touch within a day to arrange it.', q: 'We usually reply the same day.', wait: 'We will let you know as soon as this work becomes available.' },
    name: 'Name', email: 'Email', phone: 'Phone (optional)', message: 'Message', send: 'Send', sending: 'Sending…',
    sent: 'Thank you! Your message is in, we will be in touch.', sendErr: 'Sending failed. Feel free to email or message us directly.',
    moreFrom: 'More from', moreWork: 'More work',
    printsKick: 'Signed fine art prints', printsTitle: 'Prints',
    printsLede: 'Three paintings from Mokum in oil as Baryta fine art prints. Signed and numbered by hand, in an edition of 50 per size, with a certificate of authenticity. Unframed, or on dibond in a black wooden frame.',
    format: 'Size', finish: 'Finish', loose: 'Unframed', framed: 'Framed', framedLong: 'On dibond, black wooden frame',
    edition: 'Edition', editionVal: '50 per size, signed and numbered', paper: 'Paper', paperVal: 'Baryta fine art', left: function (n) { return n + ' of 50 left'; },
    soldOut: 'Sold out', from: 'from', originalSold: 'The original has been sold', originalAvail: 'The original is for sale', viewOriginal: 'View the original',
    printShip: 'Unframed prints are posted in a sturdy tube. Framed prints: collect at the gallery or delivery by arrangement.',
    tiles: [['Prints', 'Signed prints in an edition of 50'], ['Commissions', 'Your place, your people, in oil'], ['Toen we daar zo zaten', 'A year of Amsterdam terraces']],
    cartTitle: 'Cart', cartEmpty: 'Your cart is empty.', cartBrowse: 'See the work', original: 'Original', print: 'Print',
    remove: 'Remove', subtotal: 'Subtotal', shipping: 'Shipping', total: 'Total', free: 'Free', inOverleg: 'By arrangement',
    howGet: 'How would you like to receive it?', pickup: 'Collect at the gallery', pickupSub: 'Bloemgracht 158, Amsterdam. We will agree on a time together.',
    deliver: 'Delivery', deliverSub: 'We deliver originals and framed prints ourselves or by art transport. Cost and day are agreed after your order.',
    post: 'By post', you: 'Your details', street: 'Street and number', zip: 'Postcode', city: 'City', country: 'Country',
    pay: 'Checkout', paying: 'One moment…', payNote: 'Pay securely through Mollie with iDEAL, credit card, Apple Pay, PayPal, Bancontact or direct bank payment. You have 14 days to change your mind, see the <a href="/en/terms">terms</a>.',
    unavailable: 'No longer available',
    thanksTitle: 'Thank you!', thanksText: 'Your order is in. We will contact you about collection or delivery.', thanksPickup: 'Your order is in. We will contact you within a few days to arrange when you can collect it at Bloemgracht 158.', thanksDeliver: 'Your order is in. We will contact you within a few days to arrange when we bring it to you.', thanksPost: 'Your order is in. We will post it within a few working days.',
    thanksBack: 'Back to the work',
    aboutTitle: 'About Staaf',
    seenTitle: 'Shown at',
    seen: [['2026', 'Hee Amsterdam, SBK Amsterdam'], ['2023', 'Retrospective 50 years of Staaf, Vrij Paleis'], ['2021', 'Book Toen we daar zo zaten · Design Market Museumplein'], ['2019', 'Affordable Art Fair · Hotel Mercier'], ['2018', 'Weekly column Toen we daar zo zaten in Het Parool · Museum Identities · Sille Galerie, Oudewater'], ['2014', 'KunstRai · Mythe &amp; Muse, Loods 6'], ['2009', 'Affordable Art Fair'], ['since 2008', 'Open Ateliers Jordaan']],
    olderWork: 'Earlier series',
    terms3: 'Prefer to pay in instalments? You can pay interest-free in instalments. Ask us and we will arrange it.',
    giftTitle: 'Gift voucher', giftText: 'Rather let them choose? There is also a Galerie Staaf gift voucher, for any amount you like. It can be spent on a painting, a print or a commissioned painting. Order it by email or WhatsApp.', giftMail: 'Gift voucher Galerie Staaf',
    visit: 'Visit', whatsapp: 'WhatsApp', route: 'Directions', directorLink: 'Work as a director', commissionsLink: 'Commissioned paintings',
    soldHead: 'Already sold', soldIntro: 'These works have found a home. Want something in this spirit, made for you? That is what commissions are for.',
    legal: { terms: 'Terms', privacy: 'Privacy', withdraw: 'Cancel an order' },
    wdIntro: 'You have 14 days to change your mind, counting from the day you receive your order. Want to cancel? Fill in this form. You do not need to give a reason. We will confirm by email.',
    wdOrder: 'What did you buy?', wdDate: 'Ordered or received on', wdSend: 'I cancel my purchase', wdDone: 'Your cancellation is in. Within one working day we will email you a confirmation with the next steps.',
    wdNote: 'You can also cancel by email or letter with the same details. Commissioned paintings are excluded: they are made specially for you.'
  }
};
var T = STR[L];
// Vaste teksten: standaard uit data.json, aanpasbaar in /beheer (komt mee met /api/state).
function override(k) { var o = LIVE && LIVE.texts && LIVE.texts[k]; return o && o[L] ? o[L] : ''; }
function tx(k) { var d = DATA && DATA.texts && DATA.texts[k]; return override(k) || (d ? d[L] : ''); }
function serIntro(s) { return override('reeks:' + s.id) || (s.intro ? tl(s.intro) : ''); }

/* ---------- Adressen ---------- */
var PATHS = {
  nl: { home: '/', work: '/werk/', prints: '/prints', print: '/prints/', commissions: '/opdrachten', about: '/over', cart: '/winkelwagen', thanks: '/bedankt', terms: '/voorwaarden', privacy: '/privacy', withdraw: '/annuleren', tw: '/toen-we-daar-zo-zaten', twprint: '/toen-we-daar-zo-zaten/' },
  en: { home: '/en/', work: '/en/work/', prints: '/en/prints', print: '/en/prints/', commissions: '/en/commissions', about: '/en/about', cart: '/en/cart', thanks: '/en/thanks', terms: '/en/terms', privacy: '/en/privacy', withdraw: '/en/cancel', tw: '/en/toen-we-daar-zo-zaten', twprint: '/en/toen-we-daar-zo-zaten/' }
};
function url(name, slug, lang) { var p = PATHS[lang || L][name]; return slug ? p + slug : p; }
function parse(path) {
  path = path.replace(/\/+$/, '') || '/';
  var P = PATHS[L];
  var keys = ['work', 'print', 'twprint'];
  for (var i = 0; i < keys.length; i++) {
    var pre = P[keys[i]];
    if (path.indexOf(pre) === 0 && path.length > pre.length) return { name: keys[i], slug: decodeURIComponent(path.slice(pre.length)) };
  }
  for (var k in P) if ((P[k].replace(/\/+$/, '') || '/') === path) return { name: k };
  if (path === '/en' || path === '/') return { name: 'home' };
  return { name: 'home', notfound: true };
}

/* ---------- Hulpjes ---------- */
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function eur(c) { var v = c / 100; return '€ ' + v.toLocaleString(L === 'en' ? 'en-GB' : 'nl-NL', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
function tl(o) { return o ? (o[L] || o.nl) : ''; }
var SIZES = [600, 1200, 2000];
function pic(item, n, size, isPrint) {
  if (item.tw) return item.book ? '/img/tw/boek.webp' : '/img/tw/thumb/' + item.slug + '-420.webp';
  var p = item.pics[n] || item.pics[0];
  var base = p.u || '/img/w/' + (isPrint ? 'print-' : '') + item.slug + '-' + n;
  return base + '-' + Math.min(size, p.max) + '.webp';
}
function srcset(item, n, isPrint) {
  var p = item.pics[n] || item.pics[0];
  return SIZES.filter(function (s) { return s <= p.max; }).map(function (s) { return pic(item, n, s, isPrint) + ' ' + s + 'w'; }).join(', ');
}
function img(item, n, sizes, opts) {
  opts = opts || {};
  var p = item.pics[n] || item.pics[0];
  var w = 600, h = Math.round(600 / p.r);
  return '<img src="' + pic(item, n, opts.src || 600, opts.print) + '" srcset="' + srcset(item, n, opts.print) + '" sizes="' + sizes + '" width="' + w + '" height="' + h + '" alt="' + esc(opts.alt || '') + '"' +
    (opts.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"') + (opts.cls ? ' class="' + opts.cls + '"' : '') + '>';
}

/* ---------- Data ---------- */
var DATA = null, LIVE = null, WORKS = [];
function mergeLive() {
  var list = DATA.works.slice();
  if (LIVE && LIVE.extra) list = LIVE.extra.concat(list);
  WORKS = list.map(function (w) {
    var o = LIVE && LIVE.works[w.slug];
    if (!o) return w;
    var m = {}; for (var k in w) m[k] = w[k]; for (var j in o) m[j] = o[j];
    return m;
  }).map(function (w) { // Verleiding: van het frame gehaald, niet meer te koop (behalve op aanvraag)
    if (w.series && w.series.indexOf('verleiding') >= 0 && w.status === 'beschikbaar' && w.slug !== 'doe-dan') { var c = {}; for (var k in w) c[k] = w[k]; c.status = 'niet te koop'; c.price = null; c.frame = false; return c; }
    return w;
  }).map(function (w) { // de reeks 'laag' is opgegaan in 'ouder' (eerder werk)
    if (w.series && (w.series.indexOf('laag') >= 0 || w.series.indexOf('kaalkopjes') >= 0)) { var c = {}; for (var k in w) c[k] = w[k]; c.series = w.series.map(function (s) { return s === 'laag' || s === 'kaalkopjes' ? 'ouder' : s; }).filter(function (s, i, a) { return a.indexOf(s) === i; }); return c; }
    return w;
  }).filter(function (w) { return !w.hidden; });
}
function work(slug) { return WORKS.filter(function (w) { return w.slug === slug; })[0]; }
function printBy(slug) { return DATA.prints.filter(function (p) { return p.slug === slug; })[0]; }
// Eén oplage per print, voor alle formaten en uitvoeringen samen.
function stock(slug) {
  if (LIVE && LIVE.prints) { var n = LIVE.prints[slug]; if (typeof n === 'number') return n; }
  var p = printBy(slug);
  return p ? p.stock : 0;
}
function inCartPrints(slug) { return CART.reduce(function (a, l) { return a + (l.kind === 'print' && l.slug === slug ? l.qty : 0); }, 0); }
function seriesName(id) { var s = DATA.series.filter(function (x) { return x.id === id; })[0]; return s ? tl(s) : id; }
function forSale(w) { return w.status === 'beschikbaar'; }

/* ---------- Winkelwagen ---------- */
var CART = [];
try { CART = JSON.parse(localStorage.getItem('staaf-cart') || '[]') || []; } catch (e) { CART = []; }
function saveCart() { try { localStorage.setItem('staaf-cart', JSON.stringify(CART)); } catch (e) {} updateCount(); }
function updateCount() {
  var n = CART.reduce(function (a, l) { return a + l.qty; }, 0), el = $('.cart-count');
  if (el) { el.textContent = n; el.hidden = !n; }
}
function inCart(kind, slug, variant) { return CART.filter(function (l) { return l.kind === kind && l.slug === slug && (kind === 'work' || l.variant === variant); })[0]; }
function addToCart(line) {
  var ex = inCart(line.kind, line.slug, line.variant);
  if (ex) { if (line.kind === 'print') ex.qty = Math.min(10, ex.qty + 1); }
  else CART.push(line);
  saveCart(); toast(T.added);
}

/* ---------- Kop en voet in de juiste taal ---------- */
function chrome() {
  document.documentElement.lang = L;
  $('.skip').textContent = T.skip;
  var tb = $('.topbar-link[data-nav="about"]'); tb.textContent = T.gallery; tb.href = url('about');
  var cl = $('.cart-link'); cl.firstChild.nodeValue = T.cart; cl.href = url('cart');
  $('.logo').href = url('home');
  var navs = $$('.nav a'), names = ['home', 'prints', 'commissions', 'tw', 'about'];
  navs.forEach(function (a, i) { a.textContent = T.nav[i]; if (names[i]) a.href = url(names[i]); });
  var lab = $$('.foot .label'); if (L === 'en' && lab.length) { lab[2].textContent = 'Follow'; }
  $$('.foot-legal [data-legal]').forEach(function (a) { var k = a.dataset.legal; a.textContent = T.legal[k]; a.href = url(k); });
}
function langLink(r) {
  var other = L === 'nl' ? 'en' : 'nl';
  var a = $('.lang'); a.textContent = T.other; a.lang = other; a.hreflang = other;
  var href = url(r.name, r.slug, other);
  if (r.name === 'home' && location.search) href += location.search;
  a.href = href;
}
function setNav(name) {
  var map = { work: 'home', print: 'prints', thanks: 'cart', twprint: 'tw' };
  var cur = map[name] || name;
  $$('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.dataset.nav === cur); });
}

/* ---------- Pagina's ---------- */
var R = {};

function card(w) {
  var state = w.status === 'verkocht' ? '<span class="tag">' + T.sold + '</span>' : w.status === 'gereserveerd' ? '<span class="tag res">' + T.reserved + '</span>' : '';
  var meta = [];
  if (w.medium) meta.push(esc(tl(w.medium)));
  if (w.size) meta.push(esc(w.size));
  var price = forSale(w) ? (w.price ? '<b>' + eur(w.price) + '</b>' : '<b>' + T.priceOnRequest + '</b>') : '';
  return '<a class="card" data-slug="' + esc(w.slug) + '" href="' + url('work', w.slug) + '"><div class="ph">' + img(w, 0, '(max-width:860px) 46vw, 22vw', { alt: tl(w.title) }) + state + '</div>' +
    '<h3>' + esc(tl(w.title)) + '</h3><p class="meta">' + meta.join(' · ') + (price ? (meta.length ? '<br>' : '') + price : '') + '</p></a>';
}

function filterState() {
  var q = new URLSearchParams(location.search);
  // Zonder keuze: Mokum in olie, het werk van nu. 'alle' toont alles.
  var reeks = q.get(L === 'en' ? 'series' : 'reeks') || DATA.series[0].id;
  var st = q.get('status') || '';
  if (!DATA.series.some(function (s) { return s.id === reeks; })) reeks = '';
  if (['te-koop', 'verkocht', 'for-sale', 'sold'].indexOf(st) < 0) st = '';
  return { reeks: reeks, status: st === 'for-sale' ? 'te-koop' : st === 'sold' ? 'verkocht' : st };
}
function filterHref(reeks, status) {
  var q = [];
  if (reeks !== DATA.series[0].id) q.push((L === 'en' ? 'series=' : 'reeks=') + (reeks || (L === 'en' ? 'all' : 'alle')));
  if (status) q.push('status=' + (L === 'en' ? (status === 'te-koop' ? 'for-sale' : 'sold') : status));
  return url('home') + (q.length ? '?' + q.join('&') : '') + '#werk';
}

function grids(list, f) {
  if (!list.length) return '<p class="empty">' + T.none + '</p>';
  if (f.status) return '<div class="grid">' + list.map(card).join('') + '</div>';
  var now = list.filter(function (w) { return w.status !== 'verkocht'; }), gone = list.filter(function (w) { return w.status === 'verkocht'; });
  return (now.length ? '<div class="grid">' + now.map(card).join('') + '</div>' : '') +
    (gone.length ? '<div class="sold-head"><h3 class="h3">' + T.soldHead + '</h3><p>' + T.soldIntro + ' <a href="' + url('commissions') + '">' + T.commissionsLink + '</a></p></div><div class="grid sold">' + gone.map(card).join('') + '</div>' : '');
}

function giftNote() {
  var c = DATA.contact;
  return '<section class="gift"><h2 class="h3">' + T.giftTitle + '</h2><p>' + T.giftText + '</p><p class="links"><a class="textlink" href="mailto:' + c.email + '?subject=' + encodeURIComponent(T.giftMail) + '">' + c.email + '</a><a class="textlink" href="' + c.whatsapp + '">WhatsApp</a></p></section>';
}

R.home = function () {
  var f = filterState();
  var feat = work(DATA.featured) || WORKS.filter(forSale)[0] || WORKS[0];
  var list = WORKS.filter(function (w) {
    if (f.reeks && w.series.indexOf(f.reeks) < 0) return false;
    if (f.status === 'te-koop' && !forSale(w)) return false;
    if (f.status === 'verkocht' && w.status !== 'verkocht') return false;
    return true;
  });
  if (!f.status) list.sort(function (a, b) { return (forSale(b) ? 1 : 0) - (forSale(a) ? 1 : 0); });
  var ser = DATA.series.filter(function (s) { return s.id === f.reeks; })[0];
  var sl = '<div class="filters" role="group" aria-label="' + T.series + '">' +
    DATA.series.map(function (s, i) { return (i === 2 ? '<span class="flabel">' + T.olderWork + ':</span>' : '') + '<a href="' + filterHref(s.id, f.status) + '"' + (f.reeks === s.id ? ' class="on" aria-current="true"' : '') + '>' + esc(tl(s)) + '</a>'; }).join('') +
    '<a href="' + filterHref('', f.status) + '"' + (!f.reeks ? ' class="on" aria-current="true"' : '') + '>' + T.allSeries + '</a></div>';
  var st = '<div class="filters" role="group" aria-label="Status">' +
    [['', T.all], ['te-koop', T.forSale], ['verkocht', T.sold]].map(function (x) {
      return '<a href="' + filterHref(f.reeks, x[0]) + '"' + (f.status === x[0] ? ' class="on" aria-current="true"' : '') + '>' + x[1] + '</a>';
    }).join('') + '</div>';
  var tiles = [
    ['prints', url('prints'), '/img/w/print-' + DATA.prints[0].slug + '-0-1200.webp'],
    ['commissions', url('commissions'), '/img/opdracht/c01.webp'],
    ['twdzz', url('tw'), '/img/twdzz.webp']
  ];
  return '<section class="hero">' +
      '<div><p class="kicker">' + esc(tx('heroKick')) + '</p><h1 class="display">' + esc(tx('heroTitle')) + '</h1><p class="lede">' + esc(tx('heroLede')) + '</p>' +
      '<div class="links"><a class="textlink" href="' + filterHref(DATA.series[0].id, 'te-koop') + '">' + T.seeForSale + '</a><a class="textlink" href="' + url('commissions') + '">' + T.commission + '</a></div></div>' +
      '<figure class="hero-art"><a href="' + url('work', feat.slug) + '">' + img(feat, 0, '(max-width:860px) 90vw, 50vw', { alt: tl(feat.title), eager: true, src: 1200 }) + '</a>' +
      '<figcaption><a href="' + url('work', feat.slug) + '">' + esc(tl(feat.title)) + '</a>' + (feat.size ? ', ' + esc(feat.size) : '') + (forSale(feat) && feat.price ? '. ' + eur(feat.price) : '') + '</figcaption></figure>' +
    '</section>' +
    '<div class="section-head" id="werk"><div class="row"><h2 class="h2">' + (ser ? esc(tl(ser)) : T.work) + '</h2><span class="count">' + T.works(list.length) + '</span></div>' +
      '<div class="filterbar">' + sl + st + '</div></div>' +
    (ser && serIntro(ser) ? '<p class="series-intro">' + esc(serIntro(ser)) + '</p>' : '') +
    '<div id="werkgrid">' + grids(list, f) + '</div>' +
    '<section class="tiles">' + tiles.map(function (t, i) {
      return '<a class="tile" href="' + t[1] + '"><div class="ph"><img src="' + t[2] + '" alt="" loading="lazy" width="600" height="450"></div><h3 class="h3">' + T.tiles[i][0] + '</h3><p>' + T.tiles[i][1] + '</p></a>';
    }).join('') + '</section>' + giftNote();
};

function buyBox(w) {
  var h = '';
  var p = DATA.prints.filter(function (x) { return x.slug === w.slug; })[0];
  if (forSale(w)) {
    h += w.price ? '<p class="price">' + eur(w.price) + '</p>' : '<p class="price">' + T.priceOnRequest + '</p>';
    var c = inCart('work', w.slug);
    h += '<div class="buttons">';
    if (w.price && !w.held) h += c ? '<a class="btn wide" href="' + url('cart') + '">' + T.inCart + ' →</a>' : '<button class="btn wide" data-buy="' + esc(w.slug) + '">' + T.addCart + '</button>';
    h += '<button class="btn outline wide" data-ask="res">' + T.reserve + '</button>';
    h += '<button class="btn outline wide" data-ask="q">' + T.ask + '</button></div>';
    if (w.held) h += '<p class="note">' + T.held + '</p>';
    h += '<p class="note">' + T.pickupNote + '</p>';
    if (w.price) h += '<p class="note">' + T.terms3 + '</p>';
  } else if (w.status === 'gereserveerd') {
    h += '<p class="state res">' + T.reserved + '</p><p class="note" style="margin:0 0 16px">' + T.resNote + '</p><div class="buttons"><button class="btn outline wide" data-ask="wait">' + T.askTitle.wait + '</button></div>';
  } else if (w.status === 'niet te koop') {
    h += '<p class="state sold">' + T.notForSale + '</p>' + (w.series.indexOf('verleiding') >= 0 ? '<p class="note" style="margin:0 0 16px">' + T.unframedNote + '</p>' : '') + '<div class="buttons"><button class="btn outline wide" data-ask="q">' + T.ask + '</button></div>';
  } else {
    h += '<p class="state sold">' + T.sold + '</p><p class="note" style="margin:0 0 16px">' + T.soldNote + '</p><div class="buttons"><a class="btn wide" href="' + url('commissions') + '">' + T.soldCta + '</a></div>';
  }
  if (p) h += '<p class="note">' + T.printOf + ': <a href="' + url('print', p.slug) + '">' + T.viewPrint + '</a>.</p>';
  h += '<div id="ask"></div>';
  return h;
}

R.work = function (r) {
  var w = work(r.slug);
  if (!w) return null;
  var views = w.pics.length > 1 ? '<div class="views">' + w.pics.map(function (p, i) {
    return '<button type="button" data-view="' + i + '"' + (i ? '' : ' class="on" aria-current="true"') + ' aria-label="' + (i + 1) + '/' + w.pics.length + '"><img src="' + pic(w, i, 600) + '" alt="" loading="lazy" width="72" height="72"></button>';
  }).join('') + '</div>' : '';
  var specs = [];
  if (w.medium) specs.push([T.medium, esc(tl(w.medium))]);
  if (w.size) specs.push([T.size, esc(w.size)]);
  if (w.frame) specs.push([T.frame, T.frameYes]);
  if (w.series && w.series.length) specs.push([T.series, w.series.map(function (s) { return '<a href="' + filterHref(s, '') + '">' + esc(seriesName(s)) + '</a>'; }).join(', ')]);
  var more = WORKS.filter(function (x) { return x.slug !== w.slug && x.series[0] === w.series[0]; });
  more.sort(function (a, b) { return (forSale(b) ? 1 : 0) - (forSale(a) ? 1 : 0); });
  more = more.slice(0, 4);
  return '<a class="crumb" href="' + (w.series[0] ? filterHref(w.series[0], '') : url('home')) + '">← ' + esc(w.series[0] ? seriesName(w.series[0]) : T.allWorks) + '</a>' +
    '<div class="product"><figure class="stage"><div class="wall">' + img(w, 0, '(max-width:860px) 92vw, 54vw', { alt: tl(w.title), eager: true, src: 1200, cls: 'main' }) + '</div>' + views + '</figure>' +
    '<div class="info"><p class="kicker">' + esc(w.series[0] ? seriesName(w.series[0]) : '') + '</p><h1 class="display">' + esc(tl(w.title)) + '</h1>' +
      (w.note && tl(w.note) ? '<div class="prose" style="margin-bottom:22px"><p>' + esc(tl(w.note)).replace(/\n+/g, '</p><p>') + '</p></div>' : '') +
      (specs.length ? '<dl class="specs">' + specs.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl>' : '') +
      '<div id="buy">' + buyBox(w) + '</div></div></div>' +
    (more.length ? '<section class="more"><div class="section-head"><div class="row"><h2 class="h2">' + T.moreFrom + ' ' + esc(seriesName(w.series[0])) + '</h2><a class="textlink" href="' + filterHref(w.series[0], '') + '">' + T.allWorks + '</a></div></div><div class="grid">' + more.map(card).join('') + '</div></section>' : '');
};

R.prints = function () {
  return '<section class="hero" style="margin-bottom:56px"><div><p class="kicker">' + T.printsKick + '</p><h1 class="display">' + T.printsTitle + '</h1><p class="lede">' + T.printsLede + '</p></div><div></div></section>' +
    '<div class="grid" style="grid-template-columns:repeat(3,1fr)">' + DATA.prints.filter(function (p) { return !p.tw; }).map(function (p) {
      var min = Math.min.apply(null, p.variants.map(function (v) { return v.price; }));
      var out = stock(p.slug) <= 0;
      return '<a class="card" href="' + url('print', p.slug) + '"><div class="ph">' + img(p, 0, '(max-width:860px) 46vw, 30vw', { alt: tl(p.title), print: true, src: 1200 }) + (out ? '<span class="tag">' + T.soldOut + '</span>' : '') + '</div>' +
        '<h3>' + esc(tl(p.title)) + '</h3><p class="meta">Baryta fine art · A3, A2, A1<br><b>' + T.from + ' ' + eur(min) + '</b></p></a>';
    }).join('') + '</div>' + giftNote();
};

var PSEL = {};
function printBuy(p) {
  var sel = PSEL[p.slug] || (PSEL[p.slug] = { format: p.variants[0].format, framed: false });
  var formats = [];
  p.variants.forEach(function (v) { if (formats.indexOf(v.format) < 0) formats.push(v.format); });
  var v = p.variants.filter(function (x) { return x.format === sel.format && x.framed === sel.framed; })[0];
  var left = stock(p.slug);
  var h = '<fieldset class="opts"><legend class="label">' + T.format + '</legend><div class="optrow">' + formats.map(function (f) {
    var any = p.variants.filter(function (x) { return x.format === f; })[0];
    return '<label class="opt"><input type="radio" name="fmt" value="' + f + '"' + (f === sel.format ? ' checked' : '') + '><span>' + f + '<small>' + esc(any.dims) + '</small></span></label>';
  }).join('') + '</div></fieldset>';
  h += '<fieldset class="opts"><legend class="label">' + T.finish + '</legend><div class="optrow two">' + [false, true].map(function (fr) {
    var x = p.variants.filter(function (y) { return y.format === sel.format && y.framed === fr; })[0];
    return '<label class="opt"><input type="radio" name="fin" value="' + (fr ? 1 : 0) + '"' + (fr === sel.framed ? ' checked' : '') + '><span>' + (fr ? T.framed : T.loose) + '<small>' + eur(x.price) + '</small></span></label>';
  }).join('') + '</div></fieldset>';
  h += '<p class="price">' + eur(v.price) + '</p>';
  if (left <= 0) h += '<p class="state sold">' + T.soldOut + '</p>';
  else if (left <= 10) h += '<p class="scarcity">' + T.left(left) + '</p>';
  h += '<div class="buttons"><button class="btn wide" data-buyprint="' + esc(v.id) + '"' + (left <= 0 ? ' disabled' : '') + '>' + T.addCart + '</button></div>';
  h += '<p class="note">' + (sel.framed ? T.framedLong + '. ' : '') + T.printShip + '</p>';
  return h;
}

R.print = function (r) {
  var p = printBy(r.slug);
  if (!p) return null;
  var orig = work(p.slug);
  var specs = [[T.paper, T.paperVal], [T.edition, T.editionVal]];
  return '<a class="crumb" href="' + url('prints') + '">← ' + T.printsTitle + '</a>' +
    '<div class="product"><figure class="stage"><div class="wall">' + img(p, 0, '(max-width:860px) 92vw, 54vw', { alt: tl(p.title), eager: true, src: 1200, cls: 'main', print: true }) + '</div></figure>' +
    '<div class="info"><p class="kicker">' + T.printsKick + '</p><h1 class="display">' + esc(tl(p.title)) + '</h1>' +
    '<p class="sub">Mokum in olie</p>' +
    '<dl class="specs">' + specs.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl>' +
    '<div id="buy" data-print="' + esc(p.slug) + '">' + printBuy(p) + '</div>' +
    (orig ? '<p class="note">' + (forSale(orig) ? T.originalAvail : T.originalSold) + ': <a href="' + url('work', orig.slug) + '">' + T.viewOriginal + '</a>.</p>' : '') +
    '</div></div>';
};

/* ---------- Toen we daar zo zaten ---------- */
var TWX = {
  nl: {
    kick: 'Gesigneerde fine art prints', title: 'Toen we daar zo zaten',
    lede: 'Een jaar lang tekende Staaf elke week zijn uitzicht vanaf een Amsterdams terras, en schreef Rogier Cornelisse op wat hij zag, rook en hoorde. Het stond elke vrijdag in PS van Het Parool. Elke tekening is er als gesigneerde print in een kleine oplage, met passe-partout of ingelijst achter museumglas.',
    seePrints: function (n) { return 'Bekijk de ' + n + ' prints'; }, book: 'Het boek', paper: 'De krant', makers: 'De makers',
    prints: 'De prints', all: 'Alle', xlEd: 'XL-editie', alsoXL: function (t, a, n) { return t + '. Ook als <a href="' + a + '">XL-editie van 90 × 90 cm</a>, oplage ' + n + '.'; },
    from: 'vanaf', soldOut: 'Uitverkocht', left: function (n) { return 'Nog ' + n; },
    signed: function (n) { return 'Gesigneerde print, oplage ' + n; },
    size: 'Formaat', image: 'beeld', paperL: 'Papier', paperV: 'Hahnemühle Photo Rag, 310 gram', printL: 'Druk', printV: 'Kleurvaste fine art print, gesigneerd',
    finish: 'Uitvoering', mount: 'Met passe-partout', mountSub: 'Klaar om in te lijsten', framed: 'Ingelijst', framedSub: 'Zwarte houten lijst, museumglas',
    drawing: 'Tekening', inPaper: 'De krant', leftOf: function (n, e) { return 'Nog ' + n + ' van de ' + e; },
    shipXL: 'Te groot voor de post: ophalen in de galerie, of bezorgen in Amsterdam in overleg.',
    ship: function (a, b) { return 'Verzending in Nederland ' + a + ', ingelijst ' + b + ' (stevig verpakt). Gratis ophalen in de galerie.'; },
    paperKick: 'PS van Het Parool', paperQuote: function (t) { return 'Zo stond ' + t + ' in de krant: de tekening van Staaf, met het verhaal van Rogier Cornelisse ernaast.'; },
    readPdf: 'Lees de krantenpagina (pdf)', sameSize: 'Ook in dit formaat', allPrints: 'Alle prints',
    bookTitle: 'Alle 52 verhalen en tekeningen',
    bookText: ['Kunstenaar David (Staaf) de Winter en schrijver Rogier Cornelisse maakten een serie portretten, in woord en beeld, vanaf de mooiste terrassen van Amsterdam. Van Abina tot Zouk, van de Oudezijds tot de Nieuwendammerdijk en van P.King tot De Hoek.', 'De tekeningen en de teksten stonden een jaar lang iedere week in bijlage PS van Het Parool en zijn nu gebundeld in één boek.'],
    bookSpecs: '116 pagina’s, 25 × 25 cm, gebonden.', browse: 'Blader door het boek',
    paperText: 'Elke vrijdag een terras: een tekening van Staaf en een verhaal van Rogier. Klik op een pagina om de krant als pdf te openen.',
    makersText: ['David de Winter (1973) en Rogier Cornelisse (1975) kennen elkaar uit de reclame. Al meer dan tien jaar werken ze samen als creatief team, het liefst op een Amsterdams terras.', 'Op een van die terrassen ontstond het idee voor Toen we daar zo zaten. David tekent, onder zijn pseudoniem Staaf, zijn uitzicht vanaf het terras. Rogier schrijft op wat hij ziet, ruikt, hoort, voelt en zich herinnert. Een jaar lang verscheen het elke vrijdag in PS van Het Parool.', 'Cornelisse is schrijver en dichter, en doceert Creative Writing aan de Willem de Kooning Academie in Rotterdam.'],
    months: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    mountShort: 'met passe-partout', framedShort: 'ingelijst', bookLine: 'Boek'
  },
  en: {
    kick: 'Signed fine art prints', title: 'Toen we daar zo zaten',
    lede: 'For a year, Staaf drew the view from an Amsterdam terrace every week, and Rogier Cornelisse wrote down what he saw, smelled and heard. It ran every Friday in PS, the weekend supplement of Het Parool. Every drawing is available as a signed print in a small edition, with a mount or framed behind museum glass.',
    seePrints: function (n) { return 'See all ' + n + ' prints'; }, book: 'The book', paper: 'The newspaper', makers: 'The makers',
    prints: 'The prints', all: 'All', xlEd: 'XL edition', alsoXL: function (t, a, n) { return t + '. Also as an <a href="' + a + '">XL edition of 90 × 90 cm</a>, edition of ' + n + '.'; },
    from: 'from', soldOut: 'Sold out', left: function (n) { return n + ' left'; },
    signed: function (n) { return 'Signed print, edition of ' + n; },
    size: 'Size', image: 'image', paperL: 'Paper', paperV: 'Hahnemühle Photo Rag, 310 gsm', printL: 'Print', printV: 'Archival fine art print, signed',
    finish: 'Finish', mount: 'With mount', mountSub: 'Ready to frame', framed: 'Framed', framedSub: 'Black wooden frame, museum glass',
    drawing: 'Drawing', inPaper: 'Newspaper', leftOf: function (n, e) { return n + ' of ' + e + ' left'; },
    shipXL: 'Too large for the post: collect at the gallery, or delivery in Amsterdam by arrangement.',
    ship: function (a, b) { return 'Shipping within the Netherlands ' + a + ', framed ' + b + ' (packed securely). Free collection at the gallery.'; },
    paperKick: 'PS, Het Parool', paperQuote: function (t) { return 'This is how ' + t + ' appeared in the paper: Staaf’s drawing, with Rogier Cornelisse’s story beside it.'; },
    readPdf: 'Read the newspaper page (pdf)', sameSize: 'Also in this size', allPrints: 'All prints',
    bookTitle: 'All 52 stories and drawings',
    bookText: ['Artist David (Staaf) de Winter and writer Rogier Cornelisse made a series of portraits, in words and pictures, from the finest terraces in Amsterdam. From Abina to Zouk, from the Oudezijds to the Nieuwendammerdijk.', 'The drawings and stories ran every week for a year in PS, the supplement of Het Parool, and are now collected in one book. The text is in Dutch.'],
    bookSpecs: '116 pages, 25 × 25 cm, hardcover.', browse: 'Browse the book',
    paperText: 'A terrace every Friday: a drawing by Staaf and a story by Rogier. Click a page to open the newspaper as a pdf.',
    makersText: ['David de Winter (1973) and Rogier Cornelisse (1975) know each other from advertising. For more than ten years they have worked together as a creative team, preferably on an Amsterdam terrace.', 'On one of those terraces the idea for Toen we daar zo zaten was born. David, under his pseudonym Staaf, draws the view from the terrace. Rogier writes down what he sees, smells, hears, feels and remembers. For a year it appeared every Friday in PS, Het Parool.', 'Cornelisse is a writer and poet, and teaches Creative Writing at the Willem de Kooning Academy in Rotterdam.'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    mountShort: 'with mount', framedShort: 'framed', bookLine: 'Book'
  }
};
function twPrints() { return DATA.prints.filter(function (p) { return p.tw && !p.book; }); }
function twBook() { return DATA.prints.filter(function (p) { return p.book; })[0]; }
function twSize(p) { return p.xl ? 'xl' : p.size.indexOf('23') === 0 ? 'klein' : 'groot'; }
function twDate(d) { return d ? +d.slice(6, 8) + ' ' + TWX[L].months[+d.slice(4, 6) - 1] + ' ' + d.slice(0, 4) : ''; }
function twKrant(p) { return p.krant ? DATA.twdzz.krant.filter(function (k) { return k.slug === p.krant; })[0] : null; }
function twArt(p, cls, eager) {
  return '<img' + (cls ? ' class="' + cls + '"' : '') + ' src="/img/tw/art/' + p.slug + '-1000.webp" srcset="/img/tw/thumb/' + p.slug + '.webp 700w, /img/tw/art/' + p.slug + '-1000.webp 1000w, /img/tw/art/' + p.slug + '.webp ' + (p.artW || 2000) + 'w" sizes="(max-width:860px) 92vw, 54vw" width="1000" height="1000" alt="' + esc(p.title.nl) + ', tekening van Staaf"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + '>';
}
function twTag(p) {
  var n = stock(p.slug), X = TWX[L];
  if (n <= 0) return '<span class="tag">' + X.soldOut + '</span>';
  if (n <= 10) return '<span class="tag">' + X.left(n) + '</span>';
  if (p.xl) return '<span class="tag">XL</span>';
  return '';
}
function twCard(p, i) {
  var min = Math.min.apply(null, p.variants.map(function (v) { return v.price; }));
  return '<a class="card tw" href="' + url('twprint', p.slug) + '"><div class="ph"><img src="/img/tw/thumb/' + p.slug + '-420.webp" srcset="/img/tw/thumb/' + p.slug + '-420.webp 420w, /img/tw/thumb/' + p.slug + '.webp 700w" sizes="(max-width:860px) 46vw, 23vw" width="420" height="420" alt="' + esc(p.title.nl) + '"' + (i > 3 ? ' loading="lazy"' : '') + '>' + twTag(p) + '</div>' +
    '<h3>' + esc(p.title.nl) + '</h3><p class="meta">' + p.size + ' · ' + TWX[L].from + ' ' + eur(min) + '</p></a>';
}
function twBookBlock(b, h1) {
  var X = TWX[L], n = stock(b.slug), out = n <= 0;
  return '<section class="split tw-book" id="boek"><div class="boek-cover"><img src="/img/tw/boek.webp" alt="" width="1181" height="1181" loading="lazy"></div><div>' +
    '<p class="kicker">' + X.book + '</p>' + (h1 ? '<h1 class="display">' : '<h2 class="h2">') + X.bookTitle + (h1 ? '</h1>' : '</h2>') +
    '<div class="prose">' + X.bookText.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' +
    (!out && n <= 10 ? '<p class="scarcity">' + X.left(n) + '</p>' : '') +
    '<p class="price">' + eur(b.variants[0].price) + '</p>' +
    '<div class="buttons"><button class="btn wide" data-buytw="boek" data-slug="boek"' + (out ? ' disabled' : '') + '>' + (out ? X.soldOut : T.addCart) + '</button></div>' +
    '<p class="note">' + X.bookSpecs + '</p></div></section>' +
    '<div class="inkijk" aria-label="' + X.browse + '">' + (b.inkijk || []).map(function (s) {
      return '<div class="spread">' + s.map(function (pg) { return '<img src="/img/tw/inkijk/' + pg + '.webp" alt="" loading="lazy">'; }).join('') + '</div>';
    }).join('') + '</div>';
}
R.tw = function () {
  var X = TWX[L], all = twPrints();
  var f = new URLSearchParams(location.search).get('formaat') || 'alle';
  var list = all.filter(function (p) { return f === 'alle' || twSize(p) === f; });
  var hero = all.filter(function (p) { return p.slug === 'de-oude-wester'; })[0] || all[0];
  var xl = all.filter(function (p) { return p.xl; })[0];
  var base = url('tw');
  return '<section class="hero"><div><p class="kicker">' + X.kick + '</p><h1 class="display">' + X.title + '</h1><p class="lede">' + X.lede + '</p>' +
      '<div class="links"><a class="textlink" href="#prints">' + X.seePrints(all.length) + '</a><a class="textlink" href="#boek">' + X.book + '</a><a class="textlink" href="#krant">' + X.paper + '</a></div></div>' +
      '<figure class="hero-art"><a href="' + url('twprint', hero.slug) + '">' + twArt(hero, '', true) + '</a>' +
      '<figcaption>' + (xl ? X.alsoXL(esc(hero.title.nl), url('twprint', xl.slug), xl.edition) : esc(hero.title.nl)) + '</figcaption></figure></section>' +
    '<div class="section-head" id="prints"><div class="row"><h2 class="h2">' + X.prints + '</h2><span class="count">' + list.length + '</span></div>' +
      '<div class="filterbar"><div class="filters" role="group">' + [['alle', X.all], ['klein', '23 × 23 cm'], ['groot', '32 × 32 cm'], ['xl', 'XL']].map(function (x) {
        return '<a href="' + base + (x[0] === 'alle' ? '' : '?formaat=' + x[0]) + '#prints"' + (f === x[0] ? ' class="on" aria-current="true"' : '') + '>' + x[1] + '</a>';
      }).join('') + '</div></div></div>' +
    '<div class="grid">' + list.map(twCard).join('') + '</div>' +
    twBookBlock(twBook(), false) +
    '<section id="krant" class="tw-krant"><div class="section-head"><div class="row"><h2 class="h2">' + X.paper + '</h2><span class="count">' + DATA.twdzz.krant.length + '</span></div></div><p class="series-intro">' + X.paperText + '</p>' +
      '<div class="krant-grid">' + DATA.twdzz.krant.map(function (k) {
        return '<a href="/pdf/krant/' + k.slug + '.pdf" target="_blank" rel="noopener"><img src="/img/tw/krant/' + k.slug + '-440.webp" alt="" loading="lazy" width="1059" height="1359"><span>' + esc(k.title) + '</span><em>' + twDate(k.date) + ' · pdf</em></a>';
      }).join('') + '</div></section>' +
    '<section class="split tw-makers"><div><p class="kicker">' + X.makers + '</p><h2 class="h2">Staaf &amp; Rogier</h2><div class="prose">' + X.makersText.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div></div>' +
      '<img src="/img/tw/david-rogier.webp" alt="David de Winter en Rogier Cornelisse lezen Het Parool op een stoep" width="1600" height="1078" loading="lazy"></section>' +
    '<section class="tw-videos">' + DATA.twdzz.videos.map(function (v) {
      return '<div><p class="label">' + esc(v.title) + '</p><div class="video">' + (v.src
        ? '<video controls preload="none" playsinline poster="' + v.poster + '" src="' + v.src + '"></video>'
        : '<iframe src="https://player.vimeo.com/video/' + v.vimeo + '&amp;dnt=1" title="' + esc(v.title) + '" allow="fullscreen; picture-in-picture" loading="lazy"></iframe>') + '</div></div>';
    }).join('') + '</section>';
};
var TWSEL = {};
function twBuy(p) {
  var X = TWX[L], n = stock(p.slug), out = n <= 0, sel = TWSEL[p.slug] || 'pp';
  var z = DATA.shipping.tw[0];
  return '<fieldset class="opts"><legend class="label">' + X.finish + '</legend><div class="optrow two">' + p.variants.map(function (v) {
      return '<label class="opt"><input type="radio" name="twv" value="' + v.id + '"' + (v.id === sel ? ' checked' : '') + (out ? ' disabled' : '') + '><span>' + (v.framed ? X.framed : X.mount) + '<small>' + (v.framed ? X.framedSub : X.mountSub) + ' · ' + eur(v.price) + '</small></span></label>';
    }).join('') + '</div></fieldset>' +
    '<p class="price">' + eur(p.variants.filter(function (v) { return v.id === sel; })[0].price) + '</p>' +
    (out ? '<p class="state sold">' + X.soldOut + '</p>' : n <= 10 ? '<p class="scarcity">' + X.leftOf(n, p.edition) + '</p>' : '') +
    '<div class="buttons"><button class="btn wide" data-buytw="' + sel + '" data-slug="' + esc(p.slug) + '"' + (out ? ' disabled' : '') + '>' + (out ? X.soldOut : T.addCart) + '</button></div>' +
    '<p class="note">' + (p.xl ? X.shipXL : X.ship(eur(z.pp), eur(z.lijst))) + '</p>';
}
R.twprint = function (r) {
  var p = printBy(r.slug);
  if (!p || !p.tw) return null;
  var X = TWX[L];
  if (p.book) return '<a class="crumb" href="' + url('tw') + '">← ' + X.title + '</a>' + twBookBlock(p, true);
  var k = twKrant(p);
  var others = twPrints().filter(function (x) { return x.slug !== p.slug && twSize(x) === twSize(p) && stock(x.slug) > 0; }).slice(0, 4);
  return '<a class="crumb" href="' + url('tw') + '#prints">← ' + X.allPrints + '</a>' +
    '<div class="product"><figure class="stage"><div class="wall tw-wall">' + twArt(p, 'main', true) + '</div>' +
      '<div class="tw-views"><a href="/img/tw/art/' + p.slug + '.webp" target="_blank" rel="noopener"><img src="/img/tw/thumb/' + p.slug + '-420.webp" alt=""><span>' + X.drawing + '</span></a>' +
      '<a href="/img/tw/frame/' + p.slug + '.webp" target="_blank" rel="noopener"><img src="/img/tw/frame/' + p.slug + '.webp" alt="" loading="lazy"><span>' + X.framed + '</span></a>' +
      (k ? '<a href="/img/tw/krant/' + k.slug + '.webp" target="_blank" rel="noopener"><img src="/img/tw/krant/' + k.slug + '-440.webp" alt="" loading="lazy" style="object-position:top"><span>' + X.inPaper + '</span></a>' : '') + '</div></figure>' +
    '<div class="info"><p class="kicker">' + X.title + (p.xl ? ' · ' + X.xlEd : '') + '</p><h1 class="display">' + esc(p.title.nl) + '</h1><p class="sub">' + X.signed(p.edition) + '</p>' +
      '<dl class="specs"><div><dt>' + X.size + '</dt><dd>' + p.size + ', ' + X.image + ' ' + p.imageSize + '</dd></div><div><dt>' + X.paperL + '</dt><dd>' + X.paperV + '</dd></div><div><dt>' + X.printL + '</dt><dd>' + X.printV + '</dd></div></dl>' +
      '<div id="buy" data-tw="' + esc(p.slug) + '">' + twBuy(p) + '</div></div></div>' +
    (k ? '<section class="split tw-paper"><a href="/pdf/krant/' + k.slug + '.pdf" target="_blank" rel="noopener"><img src="/img/tw/krant/' + k.slug + '.webp" alt="" loading="lazy" width="1059" height="1359"></a>' +
      '<div><p class="kicker">' + X.paperKick + ' · ' + twDate(k.date) + '</p><p class="lede">' + X.paperQuote(esc(k.title)) + '</p><a class="btn outline" href="/pdf/krant/' + k.slug + '.pdf" target="_blank" rel="noopener">' + X.readPdf + '</a></div></section>' : '') +
    (others.length ? '<section class="tw-more"><div class="section-head"><div class="row"><h2 class="h2">' + X.sameSize + '</h2></div></div><div class="grid">' + others.map(twCard).join('') + '</div></section>' : '');
};

var COM = {
  nl: {
    kick: 'Schilderijen in opdracht', title: 'Jouw verhaal, in olieverf',
    lede: 'Een persoonlijk olieverfschilderij, op maat geschilderd in het atelier aan de Bloemgracht. Van een stadsgezicht of je voordeur tot een stilleven met dingen die ertoe doen, of een portret van iemand die je lief is.',
    start: 'Begin je opdracht', how: 'Van idee tot doek',
    steps: [['Jij vertelt', 'We beginnen bij jouw verhaal, herinnering of favoriete plek.'], ['Samen een plan', 'We bepalen compositie, formaat en sfeer.'], ['Verzamelen', 'Voorwerpen en beelden, of we bezoeken samen die ene plek.'], ['Schetsen en fotograferen', 'Ik leg vast wat het verhaal compleet maakt.'], ['Schilderen', 'Met de hand, in olieverf, in mijn atelier.']],
    portrait: 'Ook portretten', portraitText: 'Een geliefde, een kind, een ouder of de hond die bij de familie hoort. Een geschilderd portret is intiemer dan welke foto ook en blijft generaties in huis. Vanaf een dierbare foto, of ik zit zelf even tegenover het model. Allebei kan.',
    prices: 'Richtprijzen', pricesText: 'Elke opdracht is anders, dus je krijgt vooraf een persoonlijke offerte. Deze prijzen zijn een eerlijk startpunt.',
    tiers: [['Klein', 'ca. 30 × 40 cm', 85000], ['Medium', 'ca. 40 × 50 cm', 125000], ['Groot', 'ca. 50 × 70 cm', 185000], ['Extra groot', 'ca. 60 × 80 cm', 265000], ['XXL', 'ca. 80 × 100 cm', 350000], ['Op aanvraag', 'groter of complex', 400000]],
    incl: ['Intakegesprek, ontwerp van de compositie en het schilderwerk in olieverf op doek', 'Extra persoon of dier: + € 300', 'Locatiebezoek in Amsterdam: vanaf Groot inbegrepen', 'Inlijsting: op offerte', 'Aanbetaling 50%, levertijd 6 tot 10 weken'],
    quote: 'Met een persoonlijk schilderij geef je meer dan kunst. Je geeft herinnering, verbinding en liefde.',
    formTitle: 'Vertel wat je voor ogen hebt', formText: 'Eén bericht is genoeg. Foto’s van je plek of dierbare stuur je daarna gewoon mee.',
    what: 'Wat heb je in gedachten?', whatOpts: ['Stilleven met een verhaal', 'Portret (mens)', 'Portret (huisdier)', 'Stadsgezicht of favoriete plek', 'Huis of voordeur', 'Weet ik nog niet, denk graag mee'],
    fmt: 'Formaat', fmtOpts: ['Nog geen idee', 'Klein (ca. 30 × 40)', 'Medium (ca. 40 × 50)', 'Groot (ca. 50 × 70)', 'Extra groot (ca. 60 × 80)', 'XXL (ca. 80 × 100)'],
    story: 'Jouw verhaal of wens', viaWa: 'Verstuur via WhatsApp', viaMail: 'Verstuur via e-mail', direct: 'Liever direct contact?',
    msg: function (n, w, f, s) { return 'Hoi Staaf, ik ben ' + n + '.\nIk denk aan: ' + w + '\nFormaat: ' + f + '\n\n' + s; }
  },
  en: {
    kick: 'Commissioned paintings', title: 'Your story, in oil',
    lede: 'A personal oil painting, made to measure in the studio on the Bloemgracht. A cityscape or your front door, a still life of things that matter, or a portrait of someone you love.',
    start: 'Start your commission', how: 'From idea to canvas',
    steps: [['You tell me', 'We start with your story, memory or favourite place.'], ['A plan together', 'We decide on composition, size and mood.'], ['Gathering', 'Objects and images, or we visit that one place together.'], ['Sketches and photos', 'I capture what makes the story complete.'], ['Painting', 'By hand, in oil, in my studio.']],
    portrait: 'Portraits too', portraitText: 'A loved one, a child, a parent or the dog who is part of the family. A painted portrait is more intimate than any photo and stays in the family for generations. From a cherished photo, or with the sitter in front of me. Both work.',
    prices: 'Guide prices', pricesText: 'Every commission is different, so you get a personal quote first. These prices are an honest starting point.',
    tiers: [['Small', 'approx. 30 × 40 cm', 85000], ['Medium', 'approx. 40 × 50 cm', 125000], ['Large', 'approx. 50 × 70 cm', 185000], ['Extra large', 'approx. 60 × 80 cm', 265000], ['XXL', 'approx. 80 × 100 cm', 350000], ['On request', 'larger or complex', 400000]],
    incl: ['Intake conversation, design of the composition and the painting in oil on canvas', 'Extra person or animal: + € 300', 'Location visit in Amsterdam: included from Large', 'Framing: on quotation', '50% deposit, delivery in 6 to 10 weeks'],
    quote: 'A personal painting is more than art. It is memory, connection and love.',
    formTitle: 'Tell me what you have in mind', formText: 'One message is enough. You can send photos of your place or loved one afterwards.',
    what: 'What do you have in mind?', whatOpts: ['A still life with a story', 'Portrait (person)', 'Portrait (pet)', 'Cityscape or favourite place', 'House or front door', 'Not sure yet, happy to brainstorm'],
    fmt: 'Size', fmtOpts: ['No idea yet', 'Small (approx. 30 × 40)', 'Medium (approx. 40 × 50)', 'Large (approx. 50 × 70)', 'Extra large (approx. 60 × 80)', 'XXL (approx. 80 × 100)'],
    story: 'Your story or wish', viaWa: 'Send via WhatsApp', viaMail: 'Send by email', direct: 'Rather get in touch directly?',
    msg: function (n, w, f, s) { return 'Hi Staaf, my name is ' + n + '.\nI am thinking of: ' + w + '\nSize: ' + f + '\n\n' + s; }
  }
};

R.commissions = function () {
  var C = COM[L], c = DATA.contact;
  var imgs = ['c00', 'c02', 'c03', 'c04', 'c05'];
  return '<section class="hero"><div><img class="seal" src="/img/opdracht/zegel-2.webp" width="360" height="366" alt="Commissions by Staaf"><p class="kicker">' + C.kick + '</p><h1 class="display">' + C.title + '</h1><p class="lede">' + C.lede + '</p>' +
      '<div class="links"><a class="btn" href="#begin">' + C.start + '</a></div></div>' +
      '<figure class="hero-art"><img src="/img/opdracht/c01.webp" width="1100" height="786" alt="" fetchpriority="high"></figure></section>' +
    '<div class="section-head"><div class="row"><h2 class="h2">' + C.how + '</h2></div></div>' +
    '<ol class="steps">' + C.steps.map(function (s) { return '<li><b>' + s[0] + '</b>' + s[1] + '</li>'; }).join('') + '</ol>' +
    '<div class="strip">' + imgs.map(function (n) { return '<img src="/img/opdracht/' + n + '.webp" alt="" loading="lazy" width="600" height="800">'; }).join('') + '</div>' +
    '<div class="split"><div><h2 class="h2">' + C.portrait + '</h2><div class="prose"><p>' + C.portraitText + '</p></div></div>' +
      '<div><h2 class="h2">' + C.prices + '</h2><p style="margin:0;font-size:17px">' + C.pricesText + '</p>' +
      '<div class="prices">' + C.tiers.map(function (t) { return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span><strong><small>' + T.from + '</small>' + eur(t[2]) + '</strong></div>'; }).join('') + '</div>' +
      '<ul class="ticks">' + C.incl.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div></div>' +
    '<blockquote class="quote">' + C.quote + '</blockquote>' +
    '<section class="split block" id="begin"><div><h2 class="h2">' + C.formTitle + '</h2><p class="lede">' + C.formText + '</p>' +
      '<p class="label" style="margin-top:34px">' + C.direct + '</p><p style="margin:0"><a href="' + c.whatsapp + '">WhatsApp ' + c.phone + '</a><br><a href="mailto:' + c.commissions + '">' + c.commissions + '</a><br><a href="' + c.instagramCommissions + '">@commissions_by_staaf</a></p></div>' +
      '<form class="ask" id="comform" style="margin:0"><label class="field"><span>' + T.name + '</span><input name="naam" required autocomplete="name"></label>' +
      '<label class="field"><span>' + C.what + '</span><select name="wat">' + C.whatOpts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></label>' +
      '<label class="field"><span>' + C.fmt + '</span><select name="formaat">' + C.fmtOpts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select></label>' +
      '<label class="field"><span>' + C.story + '</span><textarea name="verhaal"></textarea></label>' +
      '<div class="buttons"><button class="btn wide" type="submit" value="wa">' + C.viaWa + '</button><button class="btn outline wide" type="submit" value="mail">' + C.viaMail + '</button></div></form></section>' + giftNote();
};

R.about = function () {
  var c = DATA.contact;
  return '<div class="split over"><div><p class="kicker">Staaf · David de Winter</p><h1 class="display">' + T.aboutTitle + '</h1><div class="prose">' + tx('about').split(/\n\s*\n/).map(function (p) { return '<p>' + esc(p.trim()) + '</p>'; }).join('') + '</div>' +
      '<h2 class="h3" style="margin:34px 0 10px">' + T.seenTitle + '</h2><dl class="seen">' + T.seen.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="links" style="margin-top:28px"><a class="textlink" href="' + url('commissions') + '">' + T.commissionsLink + '</a><a class="textlink" href="https://www.daviddewinter.nl" target="_blank" rel="noopener">' + T.directorLink + ' ↗</a></div></div>' +
      '<figure class="portrait"><img src="/img/david-2.webp" width="525" height="730" alt="' + (L === 'en' ? 'David de Winter, alias Staaf' : 'David de Winter, alias Staaf') + '" fetchpriority="high"></figure></div>' +
    '<section class="split block mid"><div class="facts"><h2 class="h2">' + T.visit + '</h2><p class="lede">' + esc(tx('visitText')) + '</p>' +
      '<p><span class="label">Galerie Staaf</span><br>' + c.address.join('<br>') + '</p>' +
      '<p><span class="label">Contact</span><br><a href="mailto:' + c.email + '">' + c.email + '</a><br><a href="tel:' + c.tel + '">' + c.phone + '</a> · <a href="' + c.whatsapp + '">' + T.whatsapp + '</a></p>' +
      '<p><a class="textlink" href="https://www.google.com/maps/dir/?api=1&destination=Bloemgracht+158+Amsterdam">' + T.route + ' ↗</a></p></div>' +
      '<div class="map"><iframe title="Bloemgracht 158" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=4.8731%2C52.3723%2C4.8831%2C52.3763&amp;layer=mapnik&amp;marker=52.37427%2C4.87809"></iframe></div></section>';
};

R.cart = function () {
  if (!CART.length) return '<h1 class="display">' + T.cartTitle + '</h1><p class="lede">' + T.cartEmpty + '</p><a class="btn" href="' + url('home') + '">' + T.cartBrowse + '</a>';
  return '<h1 class="display">' + T.cartTitle + '</h1><div class="cart"><div id="lines"></div><div class="sum" id="sum"></div></div>';
};

R.thanks = function () {
  CART = []; saveCart();
  var v = ''; try { v = new URLSearchParams(location.search).get('v') || ''; } catch (e) {}
  var txt = v === 'pickup' ? T.thanksPickup : v === 'deliver' ? T.thanksDeliver : /^post/.test(v) ? T.thanksPost : T.thanksText;
  return '<div style="max-width:40em"><p class="kicker">Galerie Staaf</p><h1 class="display">' + T.thanksTitle + '</h1><p class="lede">' + txt + '</p><a class="btn" href="' + url('home') + '">' + T.thanksBack + '</a></div>';
};

/* ---------- Voorwaarden, privacy en annuleren (wettelijk verplicht voor een webwinkel) ---------- */
function legalWho() {
  var c = DATA.contact;
  return '<p>Staaf (David de Winter)<br>' + c.address.join('<br>') + '<br>' +
    'KvK ' + c.kvk + ' · ' + (L === 'en' ? 'VAT' : 'btw') + ' ' + c.btw + '<br>' +
    '<a href="mailto:' + c.email + '">' + c.email + '</a> · <a href="tel:' + c.tel + '">' + c.phone + '</a> · <a href="' + c.whatsapp + '">WhatsApp</a><br>' +
    (L === 'en' ? 'Reachable by email, phone and WhatsApp. We usually reply the same day.' : 'Bereikbaar per mail, telefoon en WhatsApp. We antwoorden meestal dezelfde dag.') + '</p>';
}
var LEGAL = {
  nl: {
    terms: [
      ['Wie verkoopt', null],
      ['Prijzen', 'Alle prijzen zijn in euro en inclusief btw. Verzendkosten zie je in de winkelwagen voordat je betaalt.'],
      ['Bestellen en betalen', 'De koop is rond zodra je via Mollie hebt betaald. Je krijgt dan een bevestiging per mail. Een origineel bestaat maar één keer. Wordt het toch dubbel verkocht, dan krijg je je geld binnen 14 dagen terug.'],
      ['Levering', 'Je kiest bij het afrekenen: ophalen in de galerie, bezorgen in overleg of, bij losse prints, per post. We leveren zo snel mogelijk en uiterlijk binnen 30 dagen.'],
      ['Bedenktijd', 'Je mag de koop binnen 14 dagen na ontvangst zonder reden annuleren. Dat doe je via <a href="' + url('withdraw') + '">Bestelling annuleren</a>, per mail of per brief. Daarna stuur je het werk binnen 14 dagen terug, of breng je het terug naar de galerie. Pak het goed in en lever het terug zoals je het kreeg. De kosten van terugsturen zijn voor jou. We betalen het aankoopbedrag en de oorspronkelijke verzendkosten binnen 14 dagen na je annulering terug. We mogen wachten tot het werk weer binnen is.'],
      ['Schilderijen in opdracht', 'Een schilderij in opdracht maken we speciaal voor jou. Daarvoor geldt geen bedenktijd.'],
      ['Klachten', 'Is er iets mis met je bestelling? Mail of bel ons. Je krijgt binnen 14 dagen een inhoudelijk antwoord. Je wettelijke rechten blijven altijd gelden.'],
      ['Auteursrecht', 'Het auteursrecht op elk werk blijft bij Staaf. Met de koop krijg je het werk, niet het recht om het te kopiëren of te verspreiden.']
    ],
    privacy: [
      ['Wat we bewaren', 'Als je iets koopt of een vraag stelt: je naam, e-mailadres, telefoonnummer (als je het invult), je adres (bij verzending) en wat je kocht of vroeg.'],
      ['Waarvoor', 'Alleen om je bestelling te leveren, je vraag te beantwoorden en onze administratie te doen. We verkopen niets door en sturen je geen reclame zonder dat je erom vraagt.'],
      ['Wie het nog meer ziet', 'Mollie (voor de betaling), Netlify (dat de site en de formulieren host) en Resend (dat de bevestigingsmails verstuurt). Zij verwerken je gegevens alleen voor ons.'],
      ['Hoe lang', 'Gegevens van een bestelling bewaren we 7 jaar, omdat de belastingwet dat vraagt. Een vraag zonder bestelling verwijderen we binnen een jaar.'],
      ['Cookies', 'De site gebruikt geen tracking-cookies. Je winkelwagen wordt alleen in je eigen browser bewaard.'],
      ['Jouw rechten', 'Je mag altijd vragen welke gegevens we van je hebben, en ze laten aanpassen of verwijderen. Mail ons. Ben je het niet met ons eens, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.']
    ]
  },
  en: {
    terms: [
      ['Who is selling', null],
      ['Prices', 'All prices are in euros and include VAT. You see shipping costs in the cart before you pay.'],
      ['Ordering and payment', 'The sale is final once you have paid through Mollie. You then receive a confirmation by email. An original exists only once. If it is sold twice by mistake, you get your money back within 14 days.'],
      ['Delivery', 'You choose at checkout: collect at the gallery, delivery by arrangement or, for unframed prints, by post. We deliver as soon as possible and within 30 days at the latest.'],
      ['Right of withdrawal', 'You may cancel the purchase without giving a reason within 14 days of receiving it. Use <a href="' + url('withdraw') + '">Cancel an order</a>, or email or write to us. Then return the work within 14 days, by post or to the gallery, packed well and in the state you received it. Return costs are yours. We refund the purchase price and the original shipping costs within 14 days of your cancellation. We may wait until the work is back.'],
      ['Commissions', 'A commissioned painting is made specially for you. The right of withdrawal does not apply.'],
      ['Complaints', 'Something wrong with your order? Email or call us. You will get a full answer within 14 days. Your statutory rights always apply.'],
      ['Copyright', 'Copyright in every work stays with Staaf. Buying a work gives you the work, not the right to copy or distribute it.']
    ],
    privacy: [
      ['What we keep', 'When you buy something or ask a question: your name, email address, phone number (if given), your address (for shipping) and what you bought or asked.'],
      ['What for', 'Only to deliver your order, answer your question and keep our accounts. We do not sell anything on and send no advertising unless you ask for it.'],
      ['Who else sees it', 'Mollie (payments), Netlify (hosts the site and its forms) and Resend (sends the confirmation emails). They process your data only on our behalf.'],
      ['How long', 'Order details are kept for 7 years, as Dutch tax law requires. A question without an order is deleted within a year.'],
      ['Cookies', 'The site uses no tracking cookies. Your cart is stored only in your own browser.'],
      ['Your rights', 'You can always ask which data we hold about you, and have it corrected or deleted. Email us. If you disagree with us, you can complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).']
    ]
  }
};
function legalPage(key, title) {
  return '<div class="legal"><p class="kicker">Galerie Staaf</p><h1 class="display">' + title + '</h1><div class="prose">' +
    LEGAL[L][key].map(function (s) { return '<h2 class="h3">' + s[0] + '</h2>' + (s[1] ? '<p>' + s[1] + '</p>' : legalWho()); }).join('') + '</div></div>';
}
R.terms = function () { return legalPage('terms', T.legal.terms); };
R.privacy = function () { return '<div class="legal"><p class="kicker">Galerie Staaf</p><h1 class="display">' + T.legal.privacy + '</h1><div class="prose">' + legalWho() +
  LEGAL[L].privacy.map(function (s) { return '<h2 class="h3">' + s[0] + '</h2><p>' + s[1] + '</p>'; }).join('') + '</div></div>'; };
R.withdraw = function () {
  return '<div class="legal"><p class="kicker">Galerie Staaf</p><h1 class="display">' + T.legal.withdraw + '</h1><p class="lede">' + T.wdIntro + '</p>' +
    '<form id="wdform" class="ask" style="max-width:32em">' +
    '<label class="field"><span>' + T.name + '</span><input name="naam" required autocomplete="name"></label>' +
    '<label class="field"><span>' + T.email + '</span><input name="email" type="email" required autocomplete="email"></label>' +
    '<label class="field"><span>' + T.wdOrder + '</span><input name="bestelling" required></label>' +
    '<label class="field"><span>' + T.wdDate + '</span><input name="datum" type="date"></label>' +
    '<label class="field"><span>' + T.message + '</span><textarea name="bericht" rows="3"></textarea></label>' +
    '<input name="bot" hidden tabindex="-1" autocomplete="off">' +
    '<button class="btn" type="submit">' + T.wdSend + '</button><p class="msg" id="wdmsg" hidden></p></form>' +
    '<p class="note" style="max-width:36em">' + T.wdNote + '</p>' + legalWho() + '</div>';
};

/* ---------- Winkelwagen-details ---------- */
function cartLines() {
  return CART.map(function (l, i) {
    if (l.kind === 'work') {
      var w = work(l.slug);
      if (!w) return null;
      return { i: i, l: l, item: w, title: tl(w.title), sub: T.original + (w.size ? ' · ' + w.size : ''), price: w.price, ok: forSale(w) && !!w.price && !w.held, href: url('work', w.slug), kind: 'work' };
    }
    var p = printBy(l.slug), v = p && p.variants.filter(function (x) { return x.id === l.variant; })[0];
    if (!v) return null;
    var X = TWX[L], sub = p.book ? X.bookLine + ' · ' + v.dims : p.tw ? 'Toen we daar zo zaten · ' + p.size + ' · ' + (v.framed ? X.framedShort : X.mountShort) : T.print + ' ' + v.format + ' · ' + (v.framed ? T.framed : T.loose);
    return { i: i, l: l, item: p, print: true, title: p.book ? 'Toen we daar zo zaten' : tl(p.title), sub: sub, price: v.price, ok: stock(p.slug) >= inCartPrints(p.slug), href: p.tw ? url('twprint', p.slug) : url('print', p.slug), kind: 'print', framed: v.framed, tw: !!p.tw, xl: !!p.xl, book: !!p.book };
  }).filter(Boolean);
}
var SHIP = null;
function drawCart() {
  var box = $('#lines'); if (!box) return;
  var lines = cartLines();
  box.innerHTML = lines.map(function (x) {
    return '<div class="line"><a class="thumb" href="' + x.href + '"><img src="' + pic(x.item, 0, 600, x.print) + '" alt="" width="80" height="80"></a><div><h3><a href="' + x.href + '" style="text-decoration:none">' + esc(x.title) + '</a></h3><p>' + esc(x.sub) + '</p>' +
      (x.ok ? '' : '<p style="color:#b00020">' + T.unavailable + '</p>') +
      (x.kind === 'print' ? '<span class="qty"><button type="button" data-q="-1" data-i="' + x.i + '" aria-label="-">−</button><span>' + x.l.qty + '</span><button type="button" data-q="1" data-i="' + x.i + '" aria-label="+">+</button></span> ' : '') +
      '<br><button class="rm" type="button" data-rm="' + x.i + '">' + T.remove + '</button></div><div class="amt">' + (x.price ? eur(x.price * x.l.qty) : '') + '</div></div>';
  }).join('');
  var items = lines.map(function (x) { return { kind: x.kind, framed: x.framed, tw: x.tw, xl: x.xl, book: x.book, qty: x.l.qty }; });
  var opts = window.StaafShipping.options(DATA.shipping, items);
  if (!SHIP || !opts.some(function (o) { return o.id === SHIP; })) SHIP = opts[0].id;
  var sub = lines.reduce(function (a, x) { return a + (x.price || 0) * x.l.qty; }, 0);
  var sh = opts.filter(function (o) { return o.id === SHIP; })[0];
  var allOk = lines.every(function (x) { return x.ok; });
  var zt = lines.some(function (x) { return x.tw; }) ? (DATA.shipping.tw || []).concat(DATA.shipping.zones) : DATA.shipping.zones;
  var zoneName = function (z) { var o = zt.filter(function (q) { return q.id === z; })[0]; return o ? tl(o) : z; };
  var sum = $('#sum');
  var keep = {}; $$('input', sum).forEach(function (i) { keep[i.name] = i.value; });
  sum.innerHTML = '<p class="label">' + T.howGet + '</p><div class="ship">' + opts.map(function (o) {
    var name = o.id === 'pickup' ? T.pickup : o.id === 'deliver' ? T.deliver : T.post + ', ' + zoneName(o.zone);
    var small = o.id === 'pickup' ? T.pickupSub : o.id === 'deliver' ? T.deliverSub : '';
    var price = o.id === 'deliver' ? T.inOverleg : o.price ? eur(o.price) : T.free;
    return '<label><input type="radio" name="ship" value="' + o.id + '"' + (o.id === SHIP ? ' checked' : '') + '><span>' + name + (small ? '<small>' + small + '</small>' : '') + '</span><b>' + price + '</b></label>';
  }).join('') + '</div>' +
  '<div class="rows"><div><span>' + T.subtotal + '</span><span>' + eur(sub) + '</span></div><div><span>' + T.shipping + '</span><span>' + (SHIP === 'deliver' ? T.inOverleg : sh.price ? eur(sh.price) : T.free) + '</span></div><div class="tot"><span>' + T.total + '</span><span>' + eur(sub + sh.price) + '</span></div></div>' +
  '<form id="payform" style="margin-top:24px"><p class="label">' + T.you + '</p>' +
    '<label class="field"><span>' + T.name + '</span><input name="name" required autocomplete="name"></label>' +
    '<div class="two"><label class="field"><span>' + T.email + '</span><input name="email" type="email" required autocomplete="email"></label>' +
    '<label class="field"><span>' + T.phone + '</span><input name="phone" type="tel" autocomplete="tel"></label></div>' +
    (SHIP === 'pickup' ? '' : '<label class="field"><span>' + T.street + '</span><input name="street" required autocomplete="street-address"></label><div class="two"><label class="field"><span>' + T.zip + '</span><input name="zip" required autocomplete="postal-code"></label><label class="field"><span>' + T.city + '</span><input name="city" required autocomplete="address-level2"></label></div>' +
      (SHIP === 'post-nl' || SHIP === 'deliver' ? '' : '<label class="field"><span>' + T.country + '</span><input name="country" required autocomplete="country-name"></label>')) +
    '<button class="btn wide" type="submit"' + (allOk ? '' : ' disabled') + '>' + T.pay + ' · ' + eur(sub + sh.price) + '</button><p class="note">' + T.payNote + '</p><p class="msg err" id="payerr" hidden></p></form>';
  $$('input', sum).forEach(function (i) { if (keep[i.name] && i.type !== 'radio') i.value = keep[i.name]; });
}

/* ---------- Reserveren / vraag ---------- */
function askForm(kind, w) {
  return '<form class="ask" id="askform"><p class="h3">' + T.askTitle[kind] + '</p><p class="note" style="margin:0 0 16px">' + T.askIntro[kind] + '</p>' +
    '<input type="hidden" name="soort" value="' + kind + '"><input type="hidden" name="werk" value="' + esc(w.title.nl + ' (' + w.slug + ')') + '">' +
    '<p hidden><input name="bot"></p>' +
    '<label class="field"><span>' + T.name + '</span><input name="naam" required autocomplete="name"></label>' +
    '<label class="field"><span>' + T.email + '</span><input name="email" type="email" required autocomplete="email"></label>' +
    '<label class="field"><span>' + T.phone + '</span><input name="telefoon" type="tel" autocomplete="tel"></label>' +
    '<label class="field"><span>' + T.message + '</span><textarea name="bericht"></textarea></label>' +
    '<button class="btn wide" type="submit">' + T.send + '</button><p class="msg" id="askmsg" hidden></p></form>';
}

/* ---------- Toast en lightbox ---------- */
var toastT;
function toast(msg) {
  var t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = esc(msg) + ' <a href="' + url('cart') + '">' + T.toCart + ' →</a>'; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 4200);
}
function lightbox(item, n, isPrint) {
  return openLb(item.pics.length, function (i) { return pic(item, i, 2000, isPrint); }, n, tl(item.title));
}
function openLb(count, src, n, alt) {
  var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  var many = count > 1;
  function show() { lb.querySelector('img').src = src(n); }
  lb.innerHTML = '<img alt="' + esc(alt) + '"><button class="x" type="button">' + (L === 'en' ? 'Close' : 'Sluiten') + ' ✕</button>' + (many ? '<button class="prev" type="button" aria-label="Vorige">‹</button><button class="next" type="button" aria-label="Volgende">›</button>' : '');
  document.body.appendChild(lb); show();
  var close = function () { lb.remove(); document.removeEventListener('keydown', key); };
  var step = function (d) { n = (n + d + count) % count; show(); };
  var key = function (e) { if (e.key === 'Escape') close(); if (many && e.key === 'ArrowRight') step(1); if (many && e.key === 'ArrowLeft') step(-1); };
  document.addEventListener('keydown', key);
  lb.addEventListener('click', function (e) {
    if (e.target.classList.contains('prev')) return step(-1);
    if (e.target.classList.contains('next')) return step(1);
    close();
  });
  lb.querySelector('.x').focus();
}

/* ---------- Tekenen ---------- */
var ROUTE = null;
function render(opts) {
  opts = opts || {};
  var r = parse(location.pathname);
  ROUTE = r;
  var html = R[r.name] ? R[r.name](r) : null;
  if (html == null) { r = { name: 'home', notfound: true }; html = R.home(r); }
  var main = $('#view');
  main.innerHTML = html;
  main.dataset.route = r.name + (r.slug ? ':' + r.slug : '');
  setNav(r.name); langLink(r); updateCount();
  document.title = titleFor(r);
  if (r.name === 'cart') drawCart();
  if (!opts.keepScroll) {
    if (location.hash && $(location.hash)) $(location.hash).scrollIntoView();
    else window.scrollTo(0, 0);
  }
}
function titleFor(r) {
  var base = 'Staaf';
  if (r.name === 'work') { var w = work(r.slug); if (w) return tl(w.title) + ' · ' + base; }
  if (r.name === 'print') { var p = printBy(r.slug); if (p) return 'Print ' + tl(p.title) + ' · ' + base; }
  if (r.name === 'twprint') { var q = printBy(r.slug); if (q) return (q.book ? 'Toen we daar zo zaten' : tl(q.title) + ' · Toen we daar zo zaten') + ' · ' + base; }
  var names = { home: L === 'en' ? 'Paintings from Amsterdam' : 'Schilderijen uit Amsterdam', prints: T.printsTitle, commissions: COM[L].kick, about: T.aboutTitle, cart: T.cartTitle, thanks: T.thanksTitle, terms: T.legal.terms, privacy: T.legal.privacy, withdraw: T.legal.withdraw, tw: 'Toen we daar zo zaten' };
  return r.name === 'home' ? base + ' · ' + names.home : names[r.name] + ' · ' + base;
}

// Alleen de onderdelen bijwerken die van de actuele status afhangen, zodat de
// vooraf opgebouwde pagina (en het grote beeld) blijft staan.
function refreshLive() {
  var r = ROUTE;
  if (r.name === 'home') {
    var key = $('#view').innerHTML;
    var fresh = R.home(r);
    if (fresh !== key) {
      // alleen het raster en de teller verversen
      var tmp = document.createElement('div'); tmp.innerHTML = fresh;
      ['#werkgrid', '.count'].forEach(function (s) { var a = $(s, $('#view')), b = $(s, tmp); if (a && b && a.outerHTML !== b.outerHTML) a.outerHTML = b.outerHTML; });
    }
  } else if (r.name === 'work') {
    var w = work(r.slug), buy = $('#buy');
    if (w && buy && !$('#askform')) buy.innerHTML = buyBox(w);
  } else if (r.name === 'print') {
    var p = printBy(r.slug), b2 = $('#buy');
    if (p && b2) b2.innerHTML = printBuy(p);
  } else if (r.name === 'twprint') {
    var tp = printBy(r.slug), b3 = $('#buy');
    if (tp && !tp.book && b3) b3.innerHTML = twBuy(tp);
  } else if (r.name === 'tw') {
    var tmp2 = document.createElement('div'); tmp2.innerHTML = R.tw(r);
    var g1 = $('#prints + .grid', $('#view')), g2 = $('#prints + .grid', tmp2);
    if (g1 && g2 && g1.innerHTML !== g2.innerHTML) g1.innerHTML = g2.innerHTML;
    var k1 = $('#boek', $('#view')), k2 = $('#boek', tmp2);
    if (k1 && k2 && k1.innerHTML !== k2.innerHTML) k1.innerHTML = k2.innerHTML;
  } else if (r.name === 'cart') drawCart();
}

/* ---------- Gebeurtenissen ---------- */
document.addEventListener('click', function (e) {
  var a = e.target.closest('a');
  if (a && a.origin === location.origin && !a.target && !e.metaKey && !e.ctrlKey && !e.shiftKey && !a.hasAttribute('download') && a.pathname.indexOf('/img/') !== 0 && a.pathname !== '/beheer') {
    var toLang = a.pathname.indexOf('/en') === 0 && (a.pathname.length === 3 || a.pathname[3] === '/') ? 'en' : 'nl';
    if (toLang !== L) return; // taalwissel: gewoon de pagina laden
    if (a.pathname === location.pathname && a.search === location.search && a.hash) return;
    e.preventDefault();
    var same = a.pathname === location.pathname;
    history.pushState(null, '', a.pathname + a.search + a.hash);
    render({ keepScroll: same && a.hash });
    if (same && a.hash && $(a.hash)) $(a.hash).scrollIntoView();
    $('#view').focus({ preventScroll: true });
    return;
  }
  var b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.buy) { addToCart({ kind: 'work', slug: b.dataset.buy, qty: 1 }); refreshLive(); }
  else if (b.dataset.buyprint) { addToCart({ kind: 'print', slug: ROUTE.slug, variant: b.dataset.buyprint, qty: 1 }); }
  else if (b.dataset.buytw) {
    var tp = printBy(b.dataset.slug);
    if (tp && inCartPrints(tp.slug) >= stock(tp.slug)) toast(stock(tp.slug) <= 0 ? TWX[L].soldOut : TWX[L].left(stock(tp.slug)));
    else addToCart({ kind: 'print', slug: b.dataset.slug, variant: b.dataset.buytw, qty: 1 });
  }
  else if (b.dataset.ask) {
    var w = work(ROUTE.slug), box = $('#ask');
    box.innerHTML = askForm(b.dataset.ask, w);
    $('input[name="naam"]', box).focus();
  }
  else if (b.dataset.view != null) {
    var it = work(ROUTE.slug), n = +b.dataset.view, m = $('.stage .main');
    m.src = pic(it, n, 1200); m.srcset = srcset(it, n); m.dataset.n = n;
    var r = it.pics[n].r; m.width = 600; m.height = Math.round(600 / r);
    $$('.views button').forEach(function (x) { x.classList.toggle('on', x === b); if (x === b) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
  }
  else if (b.classList.contains('main')) {}
  else if (b.dataset.rm != null) { CART.splice(+b.dataset.rm, 1); saveCart(); if (!CART.length) render(); else drawCart(); }
  else if (b.dataset.q) { var l = CART[+b.dataset.i]; l.qty = Math.max(1, Math.min(10, l.qty + +b.dataset.q)); saveCart(); drawCart(); }
});
document.addEventListener('click', function (e) {
  var a = e.target.closest('.tw-views a');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  var links = $$('.tw-views a'), urls = links.map(function (x) { return x.getAttribute('href'); });
  openLb(urls.length, function (i) { return urls[i]; }, links.indexOf(a), $('h1') ? $('h1').textContent : '');
});
document.addEventListener('click', function (e) {
  var m = e.target.closest('.stage .main');
  if (!m) return;
  var isPrint = ROUTE.name === 'print';
  var item = isPrint ? printBy(ROUTE.slug) : work(ROUTE.slug);
  lightbox(item, +(m.dataset.n || 0), isPrint);
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.name === 'ship') { SHIP = t.value; drawCart(); }
  if (t.name === 'twv' && ROUTE.name === 'twprint') { TWSEL[ROUTE.slug] = t.value; $('#buy').innerHTML = twBuy(printBy(ROUTE.slug)); var el2 = $('input[name=twv]:checked'); if (el2) el2.focus(); }
  if ((t.name === 'fmt' || t.name === 'fin') && ROUTE.name === 'print') {
    var s = PSEL[ROUTE.slug]; if (t.name === 'fmt') s.format = t.value; else s.framed = t.value === '1';
    $('#buy').innerHTML = printBuy(printBy(ROUTE.slug));
    var el = $('input[name="' + t.name + '"]:checked'); if (el) el.focus();
  }
});
document.addEventListener('submit', function (e) {
  var f = e.target;
  if (f.id === 'askform') {
    e.preventDefault();
    var fd = new FormData(f), btn = $('button[type="submit"]', f), msg = $('#askmsg');
    fd.append('form-name', 'interesse'); fd.append('taal', L);
    btn.disabled = true; btn.textContent = T.sending;
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fd).toString() })
      .then(function (r) { if (!r.ok) throw r; msg.className = 'msg'; msg.textContent = T.sent; msg.hidden = false; $$('.field, button', f).forEach(function (x) { x.hidden = true; }); })
      .catch(function () { msg.className = 'msg err'; msg.innerHTML = T.sendErr + ' <a href="mailto:' + DATA.contact.email + '">' + DATA.contact.email + '</a>'; msg.hidden = false; btn.disabled = false; btn.textContent = T.send; });
  }
  if (f.id === 'wdform') {
    e.preventDefault();
    var wd = new FormData(f), wb = $('button[type="submit"]', f), wm = $('#wdmsg');
    wd.append('form-name', 'herroeping'); wd.append('taal', L);
    wb.disabled = true; wb.textContent = T.sending;
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(wd).toString() })
      .then(function (r) { if (!r.ok) throw r; wm.className = 'msg'; wm.textContent = T.wdDone; wm.hidden = false; $$('.field, button', f).forEach(function (x) { x.hidden = true; }); })
      .catch(function () { wm.className = 'msg err'; wm.innerHTML = T.sendErr + ' <a href="mailto:' + DATA.contact.email + '">' + DATA.contact.email + '</a>'; wm.hidden = false; wb.disabled = false; wb.textContent = T.wdSend; });
  }
  if (f.id === 'comform') {
    e.preventDefault();
    var C = COM[L], d = new FormData(f);
    var text = C.msg(d.get('naam'), d.get('wat'), d.get('formaat'), d.get('verhaal') || '');
    var via = e.submitter && e.submitter.value;
    if (via === 'mail') location.href = 'mailto:' + DATA.contact.commissions + '?subject=' + encodeURIComponent(C.kick) + '&body=' + encodeURIComponent(text);
    else window.open(DATA.contact.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  }
  if (f.id === 'payform') {
    e.preventDefault();
    var p = new FormData(f), pb = $('button[type="submit"]', f), err = $('#payerr');
    var customer = {}; p.forEach(function (v, k) { customer[k] = v; });
    if (SHIP === 'post-nl' || SHIP === 'deliver') customer.country = 'Nederland';
    pb.disabled = true; var label = pb.textContent; pb.textContent = T.paying; err.hidden = true;
    fetch('/.netlify/functions/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: CART, shipping: SHIP, customer: customer, lang: L, returnUrl: location.origin + url('thanks') + '?v=' + encodeURIComponent(SHIP) }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw j; return j; }); })
      .then(function (j) { location.href = j.checkoutUrl; })
      .catch(function (j) { err.textContent = (j && j.error) || 'Er ging iets mis.'; err.hidden = false; pb.disabled = false; pb.textContent = label; loadLive(); });
  }
});
window.addEventListener('popstate', function () { render({ keepScroll: false }); });
window.addEventListener('storage', function (e) { if (e.key === 'staaf-cart') { try { CART = JSON.parse(e.newValue || '[]'); } catch (x) {} updateCount(); if (ROUTE && ROUTE.name === 'cart') render(); } });

/* ---------- Start ---------- */
function loadLive() {
  return fetch('/api/state', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw r; return r.json(); })
    .then(function (j) {
      LIVE = j; mergeLive();
      var custom = j.texts && Object.keys(j.texts).some(function (k) { return j.texts[k][L]; });
      if (custom && ROUTE && (ROUTE.name === 'home' || ROUTE.name === 'about')) render({ keepScroll: true }); else refreshLive();
    }).catch(function () {});
}
fetch('/data.json').then(function (r) { return r.json(); }).then(function (d) {
  DATA = d; mergeLive(); chrome();
  // Oude adressen van toenwedaarzozaten.netlify.app (#print-…, #boek) naar de nieuwe pagina's.
  if (parse(location.pathname).name === 'tw' && /^#(print-|boek$)/.test(location.hash)) history.replaceState(null, '', url('twprint', location.hash === '#boek' ? 'boek' : location.hash.slice(7)));
  var r = parse(location.pathname), main = $('#view');
  var pre = main.dataset.route === r.name + (r.slug ? ':' + r.slug : '');
  var isNew = r.name === 'work' && !work(r.slug); // misschien een werk dat net in /beheer is toegevoegd
  if (r.name === 'cart' && CART.length) pre = false; // de vooraf opgebouwde winkelwagen is altijd leeg
  if (r.name === 'twprint' && !printBy(r.slug)) { history.replaceState(null, '', url('tw')); r = parse(location.pathname); pre = false; }
  if (pre && !location.search) { ROUTE = r; setNav(r.name); langLink(r); updateCount(); if (r.name === 'cart') drawCart(); if (r.name === 'thanks') { CART = []; saveCart(); } }
  else if (!isNew) render({ keepScroll: true });
  loadLive().then(function () { if (isNew || (ROUTE && ROUTE.notfound)) render(); });
});
})();
