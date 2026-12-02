"""Bouwt data.json (wat de site leest) uit data/works.json plus vaste instellingen."""
import json

d = json.load(open('data/works.json'))
for w in d['works']:
    w.pop('src', None)

data = {
    'series': [
        {'id': 'mokum', 'nl': 'Mokum in olie', 'en': 'Mokum in oil',
         'intro': {'nl': 'Amsterdam zoals het is: stoepen, grachten, buren en de dingen die op straat gebeuren. In olieverf.',
                   'en': 'Amsterdam as it is: pavements, canals, neighbours and the things that happen in the street. In oil.'}},
        {'id': 'ouder', 'nl': 'Eerder werk', 'en': 'Earlier work',
         'intro': {'nl': 'Werk uit de jaren voor Mokum in olie, vooral in acryl. Veel doeken zijn laag voor laag opgebouwd: onder het oppervlak liggen soms wel tien eerdere schilderijen. Een deel hing op de overzichtstentoonstelling 50 jaar Staaf in Vrij Paleis, 2023.',
                   'en': 'Work from the years before Mokum in oil, mostly in acrylic. Many canvases are built up layer by layer: beneath the surface there are sometimes as many as ten earlier paintings. Some of it hung at the 50 years of Staaf retrospective at Vrij Paleis, 2023.'}},
        {'id': 'kaalkopjes', 'nl': 'Kaalkopjes', 'en': 'Bald heads',
         'intro': {'nl': 'Figuren met ronde, kale hoofden: kenmerkend voor het vroegere werk van Staaf. Ze ontstonden heel intuïtief. Uit welke onderbewuste krochten ze zijn gekropen, is voor hem zelf ook een raadsel.',
                   'en': 'Figures with round, bald heads: typical of Staaf\'s earlier work. They came about intuitively. Which corner of the subconscious they crawled out of is a mystery to him too.'}},
        {'id': 'verleiding', 'nl': 'Verleiding', 'en': 'Temptation',
         'intro': {'nl': 'Vrouwen in krachtige en verleidelijke poses. Staaf is gefascineerd door het mysterieuze en ongrijpbare. Geschilderd in verschillende periodes, in acrylverf, olieverf en houtskool.',
                   'en': 'Women in strong and seductive poses. Staaf is fascinated by the mysterious and elusive. Painted in different periods, in acrylic, oil and charcoal.'}},
        {'id': 'snarfs', 'nl': 'Snarfs', 'en': 'Snarfs',
         'intro': {'nl': 'In 2009 maakte Staaf een serie kleine acrylschilderijen. Kleurrijke karakters met de naam Snarf.',
                   'en': 'In 2009 Staaf made a series of small acrylic paintings. Colourful characters called Snarfs.'}},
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
