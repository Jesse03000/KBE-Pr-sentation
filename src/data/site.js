export const cafeName = 'Kaffeehaus Morgenrot'

export const navLinks = [
  { href: '#ueber-uns', label: 'Über uns' },
  { href: '#menu', label: 'Menü' },
  { href: '#besuch', label: 'Besuch' },
]

export const hero = {
  title: 'Kaffee, der den Morgen besonders macht.',
  text: 'Frisch gerösteter Kaffee und hausgemachtes Gebäck. Bei uns duftet die Tasse nach der Röstung des Tages, und das Gebäck kommt aus der eigenen Küche.',
  imageAlt:
    'Eine Tasse Kaffee auf einem Holztisch im Morgenlicht, daneben eine Pflanze am Fenster.',
}

export const about = {
  id: 'ueber-uns',
  title: 'Über uns',
  text: 'Das Kaffeehaus Morgenrot ist ein Ort für den Anfang des Tages. Wir arbeiten mit Röstereien aus der Nähe, backen selbst und lassen Ihnen Zeit für eine Tasse, ein Gespräch oder eine ruhige Stunde.',
}

export const features = [
  {
    title: 'Lokal geröstet',
    text: 'Die Bohnen kommen von kleinen Röstereien aus der Region und werden in überschaubaren Mengen bezogen.',
  },
  {
    title: 'Hausgemacht',
    text: 'Frühstück und Gebäck entstehen am Morgen in unserer Küche.',
  },
  {
    title: 'Mit Ruhe serviert',
    text: 'Zwischen den Tischen bleibt Platz, und am Tisch darf der Morgen lang sein.',
  },
]

export const menu = {
  id: 'menu',
  title: 'Menü',
  intro: 'Eine kleine Auswahl für den Morgen. Übersichtlich, saisonal und ohne lange Karte.',
  categories: [
    {
      id: 'kaffee',
      title: 'Kaffee',
      items: [
        {
          name: 'Hausmischung Morgenrot',
          description: 'Mittlere Röstung mit Kakao und einer Spur Orange.',
          price: '3,60\u00a0€',
        },
        {
          name: 'Filter des Tages',
          description: 'Langsam aufgegossen. Die Sorte wechselt mit der Woche.',
          price: '3,90\u00a0€',
        },
      ],
    },
    {
      id: 'fruehstueck',
      title: 'Frühstück',
      items: [
        {
          name: 'Rührei auf Sauerteig',
          description: 'Mit Schnittlauch und einem kleinen Blattsalat.',
          price: '9,50\u00a0€',
        },
        {
          name: 'Joghurt mit Beeren',
          description: 'Naturjoghurt, Honig und Früchte der Saison.',
          price: '6,80\u00a0€',
        },
      ],
    },
    {
      id: 'gebaeck',
      title: 'Gebäck',
      items: [
        {
          name: 'Buttercroissant',
          description: 'Blättrig, mit Butter, noch am Morgen gebacken.',
          price: '3,20\u00a0€',
        },
        {
          name: 'Apfel-Zimt-Schnecke',
          description: 'Hefeteig, Apfelstücke und etwas Zimt.',
          price: '3,70\u00a0€',
        },
      ],
    },
  ],
}

export const visit = {
  id: 'besuch',
  title: 'Besuch',
  intro: 'Für eine Reservierung genügt ein Anruf. Wir halten Ihnen den Tisch bereit.',
  name: cafeName,
  street: 'Lindengasse 18',
  city: '1070 Wien',
  hours: [
    { label: 'Montag–Freitag', value: '7:30–18:00' },
    { label: 'Samstag und Sonntag', value: '8:30–17:00' },
  ],
  phoneDisplay: '+43 1 523 48 90',
  phoneHref: 'tel:+4315234890',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Lindengasse%2018%2C%201070%20Wien',
}

export const social = {
  label: 'Instagram',
  handle: '@kaffeehausmorgenrot',
  href: 'https://instagram.com/',
}

export const copyright = '© 2026 Kaffeehaus Morgenrot'
