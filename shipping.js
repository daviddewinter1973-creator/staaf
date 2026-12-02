/* Verzendregels, gedeeld door de site en de betaalfunctie.
   - Ophalen in de galerie kan altijd en is gratis.
   - Originelen en ingelijste Mokum-prints: ophalen of in overleg bezorgen.
   - Losse Mokum-prints gaan per post in een koker: per zending één prijs per zone.
   - Toen we daar zo zaten (terrasprints en boek): PostNL per doos, volgens shipping.tw.
     Passe-partouts en boeken gaan samen in één doos; ingelijste prints per 'perDoos' in een doos.
     De XL-editie past niet bij PostNL: ophalen of bezorgen in overleg.
   Een regel (item) heeft: kind ('work' of 'print'), framed, tw, xl, book, qty. */
(function (g) {
  // Zones van Toen we daar zo zaten naar de zones van de Mokum-koker.
  var MAP = { nl: 'nl', be: 'eu', eu: 'eu', eu2: 'eu', uk: 'row', row: 'row' };

  function twPrice(z, items) {
    var framed = 0, flat = 0, books = 0;
    items.forEach(function (i) {
      var q = i.qty || 1;
      if (i.book) books += q; else if (i.framed) framed += q; else flat += q;
    });
    if (framed && z.lijst == null) return null;
    var price = 0;
    if (framed) price += Math.ceil(framed / z.perDoos) * z.lijst;
    if (flat && !framed) price += z.pp;
    if (books && !framed && !flat) price += Math.ceil(books / 2) * z.boek;
    return price;
  }

  function options(shipping, items) {
    var tw = items.filter(function (i) { return i.tw; });
    var mokum = items.filter(function (i) { return !i.tw; });
    var bulky = mokum.some(function (i) { return i.kind === 'work' || i.framed; }) || tw.some(function (i) { return i.xl; });
    var tube = mokum.some(function (i) { return i.kind === 'print' && !i.framed; });
    var opts = [{ id: 'pickup', price: 0 }];
    if (bulky) { opts.push({ id: 'deliver', price: 0 }); return opts; }
    if (!tw.length || !shipping.tw) {
      shipping.zones.forEach(function (z) { opts.push({ id: 'post-' + z.id, zone: z.id, price: z.print }); });
      return opts;
    }
    shipping.tw.forEach(function (z) {
      var p = twPrice(z, tw);
      if (p == null) return;
      if (tube) {
        var m = shipping.zones.filter(function (x) { return x.id === MAP[z.id]; })[0];
        p += m ? m.print : 0;
      }
      opts.push({ id: 'post-' + z.id, zone: z.id, price: p });
    });
    return opts;
  }
  function calc(shipping, items, id) {
    var o = options(shipping, items).filter(function (x) { return x.id === id; })[0];
    return o ? { ok: true, price: o.price } : { ok: false };
  }
  g.StaafShipping = { options: options, calc: calc };
})(typeof window !== 'undefined' ? window : globalThis);
