"""Bouwt data.json (wat de site leest) uit data/works.json plus vaste instellingen."""
import json

d = json.load(open('data/works.json'))
for w in d['works']:
    w.pop('src', None)

data = {
    'series': [
        {'id': 'mokum', 'nl': 'Mokum in olie', 'en': 'Mokum in oil',
         'intro': {'nl': 'Bloemstraat, half acht. Damrak, zeven over twaalf. Een rood fietslicht dat vast niet lang meer duurt. Staaf loopt elke dag door de stad en fotografeert wat hem opvalt. In het atelier schildert hij die momenten klassiek in olieverf, alsof het om iets belangrijks gaat: meeuwen bij een vuilniszak, een kauw op een fietsstuur, de Westertoren in de steigers. Momenten die normaal geen minuut overleven.',
                   'en': 'Bloemstraat, half past seven. Damrak, seven past twelve. A red light for cyclists that surely can\'t last much longer. Staaf walks through the city every day and photographs whatever catches his eye. In the studio he paints those moments in classic oils, as if they mattered: gulls at a rubbish bag, a jackdaw on a handlebar, the Westertoren in scaffolding. Moments that would normally not last a minute.'}},
        {'id': 'ouder', 'nl': 'Eerder werk', 'en': 'Earlier work',
         'intro': {'nl': 'Werk uit de jaren voor Mokum in olie, vooral in acryl. Het ontstond heel intuïtief, zonder plan vooraf. Elke laag kwam voort uit de laag eronder. Onder een af schilderij zitten daardoor vaak meerdere heel andere voorstellingen. Steeds weer duiken er figuren op met ronde hoofden. Waar die vandaan komen, weet Staaf zelf ook niet. Hij maakt ze niet zozeer, ze komen langs. Een deel hing op de overzichtstentoonstelling 50 jaar Staaf in Vrij Paleis, 2023.',
                   'en': 'Work from the years before Mokum in oil, mostly in acrylic. It came about very intuitively, without a plan. Each layer grew out of the one beneath it. Underneath a finished painting there are often several completely different images. Again and again, figures with round heads turn up. Where they come from, Staaf does not know either. He does not so much make them as receive them. Some of it hung at the 50 years of Staaf retrospective at Vrij Paleis, 2023.'}},
        {'id': 'verleiding', 'nl': 'Verleiding', 'en': 'Temptation',
         'intro': {'nl': 'Vrouwen in krachtige en verleidelijke poses. Staaf is gefascineerd door het mysterieuze en ongrijpbare. Geschilderd in verschillende periodes, in acrylverf, olieverf en houtskool. De meeste doeken zijn inmiddels van het frame gehaald en worden niet meer actief aangeboden. Alleen Doe dan! is nog opgespannen en te koop. Toch verliefd op een van deze? Laat het weten, dan spreken we samen een prijs af.',
                   'en': 'Women in strong and seductive poses. Staaf is fascinated by the mysterious and elusive. Painted in different periods, in acrylic, oil and charcoal. Most canvases have since been taken off their stretchers and are no longer actively offered. Only Then do it! is still stretched and for sale. Fallen for one anyway? Let us know and we will agree on a price together.'}},
        {'id': 'stafies', 'nl': 'Stafies', 'en': 'Stafies',
         'intro': {'nl': 'Hier begon het. Met deze reeks ging Staaf voor het eerst exposeren. Een dagboek van Staaf: een oranje figuurtje met grote ogen, in de situaties van een gewoon leven. Een biertje, verliefd zijn, zorgen, snot. Print en acryl op doek, 60 × 45 cm. Allemaal verkocht.',
                   'en': 'This is where it started. With this series Staaf exhibited for the first time. A diary of Staaf: a little orange figure with big eyes, in the situations of an ordinary life. A beer, being in love, worries, a runny nose. Print and acrylic on canvas, 60 × 45 cm. All of them sold.'}},
        {'id': 'snarfs', 'nl': 'Snarfs', 'en': 'Snarfs',
         'intro': {'nl': 'Snarf is een woord dat Staaf ooit verzon voor een gevoel waar de bestaande woorden tekortschoten. Zo werken deze schilderijen ook. De titel noemt de bui: Shy, Tipsy, Surprise. De Snarf is hoe die bui eruitziet als je hem een lijf geeft. Een Snarf is wat er van een mens overblijft als je alles weghaalt behalve de bui waarin hij zit. Acryl op doek, 2009.',
                   'en': 'Snarf is a word Staaf once made up for a feeling the existing words fell short of. These paintings work the same way. The title names the mood: Shy, Tipsy, Surprise. The Snarf is what that mood looks like once you give it a body. A Snarf is what is left of a person when you take away everything except the mood they are in. Acrylic on canvas, 2009.'}},
    ],
    'featured': 'damrak-zeven-over-twaalf',
    'works': d['works'],
    'prints': d['prints'],
    'contact': {
        'address': ['Bloemgracht 158', '1015 TT Amsterdam'],
        'email': 'staaf@chello.nl',
        'commissions': 'commissions@staaf.nl',
        'phone': '06 55 79 02 46', 'tel': '+31655790246',
        'whatsapp': 'https://wa.me/31655790246',
        'instagram': 'https://www.instagram.com/staaf.nl/',
        'instagramCommissions': 'https://www.instagram.com/commissions_by_staaf/',
        'kvk': '34248999', 'btw': 'NL001919872B29',
    },
    # Verzendkosten in centen. Originelen en ingelijste prints: ophalen of bezorgen in overleg.
    'shipping': {
        'zones': [
            {'id': 'nl', 'nl': 'Nederland', 'en': 'Netherlands', 'print': 1250},
            {'id': 'eu', 'nl': 'Europa', 'en': 'Europe', 'print': 2250},
            {'id': 'row', 'nl': 'Rest van de wereld', 'en': 'Rest of the world', 'print': 3500},
        ]
    },
}
data['texts'] = json.load(open('data/texts.json'))
# Toen we daar zo zaten: terrasprints en het boek, met eigen verzendtabel (PostNL, per doos).
tw = json.load(open('data/twdzz.json'))
data['prints'] = data['prints'] + tw['prints']
data['shipping']['tw'] = tw['zones']
data['twdzz'] = {'krant': tw['krant'], 'videos': tw['videos']}
json.dump(data, open('data.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('data.json', len(json.dumps(data)) // 1024, 'KB')
