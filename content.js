// =====================================================================
//  PALABRAS – Spielinhalte (Wörter, Grammatik, Rätsel, Dialoge)
//  Variante: Spanisch Lateinamerika (ustedes statt vosotros).
//  Grammatik-Reihenfolge orientiert sich an der A1-Lektionsfolge von
//  elon.io (Artikel/Geschlecht → ser/Verneinung → Plural →
//  Adjektive/hay/tener → estar/ser vs. estar). Alle Texte sind eigene.
//  Neue Inhalte einfach hier ergänzen – der Spielcode bleibt unverändert.
// =====================================================================
window.CONTENT = {

  // Herkunft der Gestaltung je Bereich (wird im Spiel unten auf jeder Seite angezeigt)
  themes: {
    otomi: { title: 'Tenango-Stickerei der Otomí', where: 'Tenango de Doria, Bundesstaat Hidalgo, Mexiko',
      facts: [
        'Die Otomí (in ihrer Sprache u. a. Hñähñu) gehören zu den größeren indigenen Völkern Mexikos und leben heute verstreut in mehreren Bundesstaaten.',
        'Der Tenango-Stil entstand in den 1960er-Jahren: Eine schwere Dürre zerstörte die Ernten, und die Frauen suchten mit Stickereien ein neues Einkommen.',
        'Typisch sind dicht gedrängte Tiere und Pflanzen der Gegend, etwa Hühner, Hunde, Vögel, Hasen und Blumen, in leuchtenden Garnfarben. Der Überlieferung nach gehen die Motive auf Felsmalereien nahe San Nicolás zurück.'
      ],
      why: 'Passt zum Dorf: Die Stickereien zeigen das Leben, die Tiere und Pflanzen rund um die Dörfer.' },
    mixteca: { title: 'Bilderhandschriften der Mixteken', where: 'Mixteca, vor allem Oaxaca, Mexiko',
      facts: [
        'Die Mixteken nennen sich selbst Ñuu Savi, das Volk aus dem Land des Regens.',
        'Ihre Codices sind Faltbücher aus zusammengeklebten Hirschlederstreifen, mit einer dünnen Gipsschicht grundiert und beidseitig bemalt. Sie erzählen von Göttern, der Entstehung der Welt und den Stammbäumen der Herrscherfamilien.',
        'Einer der wichtigsten liegt in Wien: Der Codex Vindobonensis Mexicanus I gehört der Österreichischen Nationalbibliothek. Er hat 52 gefaltete Seiten und kam 1519 über Cortés an den Hof Karls V.'
      ],
      why: 'Passt zum Zauberbuch: ein gemaltes Buch voller Zeichen, das man erst lesen lernen muss.' },
    maya: { title: 'Xibalbá, die Unterwelt der Maya', where: 'K’iche’-Maya, Hochland von Guatemala; Farben der Maya-Wandmalerei in Mexiko und Guatemala',
      facts: [
        'Im Popol Vuh, der heiligen Erzählung der K’iche’-Maya, ist Xibalbá eine Stadt unter der Erde voller Prüfungen und Fallen. Der Name wird oft als „Ort des Schreckens“ übersetzt.',
        'Die Heldenzwillinge Hunahpú und Xbalanqué überstehen dort die Häuser der Dunkelheit, der Messer, der Kälte, der Jaguare, des Feuers und der Fledermäuse und besiegen die Herren der Unterwelt beim Ballspiel.',
        'Das Türkis stammt vom Maya-Blau: einem Pigment aus Indigo und dem Tonmineral Palygorskit, so beständig, dass es auf Wandmalereien Jahrhunderte überdauert hat.'
      ],
      why: 'Passt zum Dungeon: Jedes Stockwerk ist ein Haus voller Prüfungen, und wer klug ist, kommt durch.' },
    guna: { title: 'Molas der Guna', where: 'Guna Yala (San-Blas-Inseln), Panama',
      facts: [
        'Molas sind farbige Stoffbilder, die Guna-Frauen vorn und hinten auf ihre Blusen nähen. Das Wort bezeichnet auch die Bluse selbst.',
        'Die Technik heißt umgekehrte Applikation: Zwei bis sieben Lagen Baumwollstoff werden aufeinandergenäht, dann werden die oberen Lagen aufgeschnitten, bis die Farben darunter sichtbar werden. Ein einzelnes Feld kann bis zu 80 Stunden Arbeit bedeuten.',
        'Als Panamas Regierung 1918 die traditionelle Kleidung verbieten wollte, trugen die Guna ihre Molas aus Protest. 1925 erhielten sie Autonomie, auch über ihre Kultur und Kleidung.'
      ],
      why: 'Passt zum Lernen: Wie bei einer Mola kommt Schicht für Schicht zum Vorschein, was darunter liegt.' },
    inca: { title: 'Tocapu der Inka', where: 'Inka-Reich (Tawantinsuyu) in den Anden, Zentrum im heutigen Peru',
      facts: [
        'Tocapu sind fast quadratische Felder mit geometrischen Mustern, eingewebt in Textilien, besonders in die Kleidung der Herrscher.',
        'Ob sie eine Art Schrift waren, ist bis heute umstritten. Mehrere Forschende sehen darin ein Zeichensystem, entziffert ist es nicht.',
        'Zahlen und Berichte hielten die Inka mit Khipu fest, Schnüren mit Knoten.'
      ],
      why: 'Passt zur Grammatik: Regeln sind ein Raster aus Bausteinen, wie die Felder der Tocapu.' },
    mapuche: { title: 'Webkunst der Mapuche', where: 'Süden Chiles und Argentiniens',
      facts: [
        'Mapuche bedeutet „Volk der Erde“ (mapu = Erde, che = Menschen). Ihre Sprache heißt Mapudungun.',
        'Gewebt wird traditionell von Frauen am Witral, dem Mapuche-Webstuhl. Das Können wird in den Familien weitergegeben.',
        'Die geometrischen Motive stehen für Pflanzen, Tiere und Naturkräfte wie Feuer oder Regen. Funde belegen aufwendige Webtechniken schon um 1300 bis 1350.'
      ],
      why: 'Passt zu den Einstellungen: klare Formen, wenige Farben, nichts lenkt ab.' }
  },

  // Gebäude = Lernkapitel. Reihenfolge = Freischalt-Reihenfolge.
  groups: [
    { id: 'casa',     es: 'La Casa',     de: 'Das Haus',     emoji: '🏠', cost: 0,
      desc: 'Menschen, Tiere, Zuhause. Grammatik: Artikel, Geschlecht, ser, Verneinung.' },
    { id: 'taberna',  es: 'La Taberna',  de: 'Die Taverne',  emoji: '🍺', cost: 40,
      desc: 'Essen & Trinken. Grammatik: Plural. Verkauft Heiltränke.' },
    { id: 'mercado',  es: 'El Mercado',  de: 'Der Markt',    emoji: '⚖️', cost: 80,
      desc: 'Zahlen & Einkaufen. Grammatik: Adjektive, hay, tener.' },
    { id: 'herreria', es: 'La Herrería', de: 'Die Schmiede', emoji: '⚒️', cost: 140,
      desc: 'Abenteuer-Wörter. Grammatik: estar, ser vs. estar.' }
  ],

  // type: noun | verb | adj | pron | num | other
  // img: ein Emoji ODER eine Szene { m: Hauptmotiv, c: blasser Vergleich, small: Hauptmotiv klein zeigen,
  //      bg: 'day' | 'night' (Himmel als Hintergrund), top: Gegenstand über dem Hauptmotiv }
  // art = Artikel (nur Nomen), g = grammatisches Geschlecht, pl = Plural, fem = weibliche Form
  words: [
    // ---------- CASA ----------
    { id: 'hombre', group: 'casa', type: 'noun', art: 'el', g: 'm', es: 'hombre', pl: 'hombres', de: 'Mann', img: { m: '👨', c: '👦' },
      ex: 'El hombre es grande.', exDe: 'Der Mann ist groß.' },
    { id: 'mujer', group: 'casa', type: 'noun', art: 'la', g: 'f', es: 'mujer', pl: 'mujeres', de: 'Frau', img: { m: '👩', c: '👧' },
      ex: 'La mujer no es un gato.', exDe: 'Die Frau ist keine Katze.' },
    { id: 'nino', group: 'casa', type: 'noun', art: 'el', g: 'm', es: 'niño', pl: 'niños', de: 'Junge / Kind', img: { m: '👦', c: '👨', small: true },
      ex: 'El niño es Pablo.', exDe: 'Der Junge ist Pablo.', note: 'Plural „los niños“ = die Kinder (auch gemischt).' },
    { id: 'nina', group: 'casa', type: 'noun', art: 'la', g: 'f', es: 'niña', pl: 'niñas', de: 'Mädchen', img: { m: '👧', c: '👩', small: true },
      ex: 'La niña tiene un perro.', exDe: 'Das Mädchen hat einen Hund.' },
    { id: 'perro', group: 'casa', type: 'noun', art: 'el', g: 'm', es: 'perro', pl: 'perros', de: 'Hund', img: '🐕',
      ex: 'El perro es pequeño.', exDe: 'Der Hund ist klein.' },
    { id: 'gato', group: 'casa', type: 'noun', art: 'el', g: 'm', es: 'gato', pl: 'gatos', de: 'Katze', img: '🐈',
      ex: 'El gato está en la cama.', exDe: 'Die Katze ist im Bett.', note: 'Genau genommen „Kater“ – die Katze = la gata. Allgemein sagt man el gato.' },
    { id: 'casa', group: 'casa', type: 'noun', art: 'la', g: 'f', es: 'casa', pl: 'casas', de: 'Haus', img: '🏠',
      ex: 'La casa es grande.', exDe: 'Das Haus ist groß.', note: '„en casa“ = zu Hause.' },
    { id: 'puerta', group: 'casa', type: 'noun', art: 'la', g: 'f', es: 'puerta', pl: 'puertas', de: 'Tür', img: '🚪',
      ex: 'La puerta no es grande.', exDe: 'Die Tür ist nicht groß.' },
    { id: 'cama', group: 'casa', type: 'noun', art: 'la', g: 'f', es: 'cama', pl: 'camas', de: 'Bett', img: '🛏️',
      ex: 'El perro está en la cama.', exDe: 'Der Hund ist im Bett.' },
    { id: 'libro', group: 'casa', type: 'noun', art: 'el', g: 'm', es: 'libro', pl: 'libros', de: 'Buch', img: '📖',
      ex: 'Yo tengo un libro.', exDe: 'Ich habe ein Buch.' },
    { id: 'yo', group: 'casa', type: 'pron', es: 'yo', de: 'ich', img: '🙋',
      ex: 'Yo soy Pablo.', exDe: 'Ich bin Pablo.', note: 'Wird oft weggelassen, weil die Verbform die Person zeigt: „Soy Pablo.“' },
    { id: 'tu', group: 'casa', type: 'pron', es: 'tú', de: 'du', img: '🫵',
      ex: 'Tú eres una niña.', exDe: 'Du bist ein Mädchen.', note: 'Mit Akzent! tú = du, tu (ohne Akzent) = dein.' },
    { id: 'ser', group: 'casa', type: 'verb', es: 'ser', de: 'sein (Identität, Eigenschaft)', img: '🟰',
      ex: 'Yo soy un hombre.', exDe: 'Ich bin ein Mann.', note: 'Formen: soy, eres, es, somos, son.' },

    // ---------- TABERNA ----------
    { id: 'agua', group: 'taberna', type: 'noun', art: 'el', g: 'f', es: 'agua', pl: 'aguas', de: 'Wasser', img: '💧', noAdj: true,
      ex: 'El agua está fría.', exDe: 'Das Wasser ist kalt.', note: 'Weiblich, aber im Singular „el agua“ (wegen des betonten a am Anfang). Plural: las aguas.' },
    { id: 'pan', group: 'taberna', type: 'noun', art: 'el', g: 'm', es: 'pan', pl: 'panes', de: 'Brot', img: '🍞',
      ex: 'Yo como pan.', exDe: 'Ich esse Brot.' },
    { id: 'manzana', group: 'taberna', type: 'noun', art: 'la', g: 'f', es: 'manzana', pl: 'manzanas', de: 'Apfel', img: '🍎',
      ex: 'La manzana es rica.', exDe: 'Der Apfel ist lecker.', note: 'Achtung: DER Apfel, aber LA manzana (weiblich).' },
    { id: 'queso', group: 'taberna', type: 'noun', art: 'el', g: 'm', es: 'queso', pl: 'quesos', de: 'Käse', img: '🧀',
      ex: 'El queso es rico.', exDe: 'Der Käse ist lecker.' },
    { id: 'cerveza', group: 'taberna', type: 'noun', art: 'la', g: 'f', es: 'cerveza', pl: 'cervezas', de: 'Bier', img: '🍺',
      ex: 'Yo tomo una cerveza.', exDe: 'Ich trinke ein Bier.' },
    { id: 'cafe', group: 'taberna', type: 'noun', art: 'el', g: 'm', es: 'café', pl: 'cafés', de: 'Kaffee', img: '☕',
      ex: 'Un café, por favor.', exDe: 'Einen Kaffee, bitte.' },
    { id: 'leche', group: 'taberna', type: 'noun', art: 'la', g: 'f', es: 'leche', pl: 'leches', de: 'Milch', img: '🥛',
      ex: 'El gato toma leche.', exDe: 'Die Katze trinkt Milch.', note: 'Endung -e verrät das Geschlecht nicht – mitlernen: la leche.' },
    { id: 'huevo', group: 'taberna', type: 'noun', art: 'el', g: 'm', es: 'huevo', pl: 'huevos', de: 'Ei', img: '🥚',
      ex: 'Hay dos huevos.', exDe: 'Es gibt zwei Eier.' },
    { id: 'sopa', group: 'taberna', type: 'noun', art: 'la', g: 'f', es: 'sopa', pl: 'sopas', de: 'Suppe', img: '🥣',
      ex: 'La sopa está fría.', exDe: 'Die Suppe ist kalt.' },
    { id: 'pollo', group: 'taberna', type: 'noun', art: 'el', g: 'm', es: 'pollo', pl: 'pollos', de: 'Hähnchen', img: '🍗',
      ex: 'El pollo es rico.', exDe: 'Das Hähnchen ist lecker.' },
    { id: 'comer', group: 'taberna', type: 'verb', es: 'comer', de: 'essen', img: '🍽️',
      ex: 'El niño come pan.', exDe: 'Der Junge isst Brot.', note: 'Formen: como, comes, come, comemos, comen.' },
    { id: 'tomar', group: 'taberna', type: 'verb', es: 'tomar', de: 'trinken / nehmen', img: '🥤',
      ex: 'Yo tomo un café.', exDe: 'Ich trinke einen Kaffee.', note: 'Wörtlich „nehmen“. In Lateinamerika das übliche Wort fürs Trinken.' },
    { id: 'rico', group: 'taberna', type: 'adj', es: 'rico', fem: 'rica', de: 'lecker', img: '😋',
      ex: 'La sopa es rica.', exDe: 'Die Suppe ist lecker.', note: 'Bei Menschen heißt rico „reich“.' },

    // ---------- MERCADO ----------
    { id: 'dinero', group: 'mercado', type: 'noun', art: 'el', g: 'm', es: 'dinero', pl: null, de: 'Geld', img: '💵',
      ex: 'No tengo dinero.', exDe: 'Ich habe kein Geld.' },
    { id: 'tienda', group: 'mercado', type: 'noun', art: 'la', g: 'f', es: 'tienda', pl: 'tiendas', de: 'Laden', img: '🏪',
      ex: 'La tienda es pequeña.', exDe: 'Der Laden ist klein.' },
    { id: 'uno', group: 'mercado', type: 'num', es: 'uno', fem: 'una', de: 'eins', img: '1️⃣',
      ex: 'Tengo un perro.', exDe: 'Ich habe einen Hund.', note: 'Vor einem Nomen wird uno zu un: un perro, una casa.' },
    { id: 'dos', group: 'mercado', type: 'num', es: 'dos', de: 'zwei', img: '2️⃣',
      ex: 'Hay dos gatos.', exDe: 'Es gibt zwei Katzen.' },
    { id: 'tres', group: 'mercado', type: 'num', es: 'tres', de: 'drei', img: '3️⃣',
      ex: 'Tengo tres libros.', exDe: 'Ich habe drei Bücher.' },
    { id: 'cuatro', group: 'mercado', type: 'num', es: 'cuatro', de: 'vier', img: '4️⃣',
      ex: 'Hay cuatro huevos.', exDe: 'Es gibt vier Eier.' },
    { id: 'cinco', group: 'mercado', type: 'num', es: 'cinco', de: 'fünf', img: '5️⃣',
      ex: 'Cinco cafés, por favor.', exDe: 'Fünf Kaffee, bitte.' },
    { id: 'grande', group: 'mercado', type: 'adj', es: 'grande', de: 'groß', img: { m: '🐘', c: '🐭' },
      ex: 'El árbol es grande.', exDe: 'Der Baum ist groß.', note: 'Gleich für männlich und weiblich: el perro grande, la casa grande.' },
    { id: 'pequeno', group: 'mercado', type: 'adj', es: 'pequeño', fem: 'pequeña', de: 'klein', img: { m: '🐭', c: '🐘', small: true },
      ex: 'La casa es pequeña.', exDe: 'Das Haus ist klein.' },
    { id: 'hay', group: 'mercado', type: 'other', es: 'hay', de: 'es gibt', img: '👉🍎',
      ex: 'Hay pan y queso.', exDe: 'Es gibt Brot und Käse.', note: 'Gesprochen wie „ai“. Gleich für Singular und Plural.' },
    { id: 'tener', group: 'mercado', type: 'verb', es: 'tener', de: 'haben', img: { m: '🤲', top: '🍎' },
      ex: 'Yo tengo dos perros.', exDe: 'Ich habe zwei Hunde.', note: 'Unregelmäßig: tengo, tienes, tiene, tenemos, tienen.' },
    { id: 'comprar', group: 'mercado', type: 'verb', es: 'comprar', de: 'kaufen', img: '🛒',
      ex: 'La mujer compra queso.', exDe: 'Die Frau kauft Käse.', note: 'Regelmäßiges -ar-Verb: compro, compras, compra, compramos, compran.' },

    // ---------- HERRERÍA ----------
    { id: 'espada', group: 'herreria', type: 'noun', art: 'la', g: 'f', es: 'espada', pl: 'espadas', de: 'Schwert', img: '🗡️',
      ex: 'La espada es grande.', exDe: 'Das Schwert ist groß.' },
    { id: 'fuego', group: 'herreria', type: 'noun', art: 'el', g: 'm', es: 'fuego', pl: 'fuegos', de: 'Feuer', img: '🔥',
      ex: 'Hay fuego en la casa.', exDe: 'Im Haus brennt es.' },
    { id: 'llave', group: 'herreria', type: 'noun', art: 'la', g: 'f', es: 'llave', pl: 'llaves', de: 'Schlüssel', img: '🔑',
      ex: 'La llave está en la puerta.', exDe: 'Der Schlüssel steckt in der Tür.', note: 'Endung -e: Geschlecht mitlernen – la llave.' },
    { id: 'oro', group: 'herreria', type: 'noun', art: 'el', g: 'm', es: 'oro', pl: null, de: 'Gold', img: '🪙',
      ex: 'Tengo cinco monedas de oro.', exDe: 'Ich habe fünf Goldmünzen.' },
    { id: 'piedra', group: 'herreria', type: 'noun', art: 'la', g: 'f', es: 'piedra', pl: 'piedras', de: 'Stein', img: '🪨',
      ex: 'La piedra es grande.', exDe: 'Der Stein ist groß.' },
    { id: 'arbol', group: 'herreria', type: 'noun', art: 'el', g: 'm', es: 'árbol', pl: 'árboles', de: 'Baum', img: '🌳',
      ex: 'El gato está en el árbol.', exDe: 'Die Katze ist auf dem Baum.', note: 'Akzent auf dem á.' },
    { id: 'luz', group: 'herreria', type: 'noun', art: 'la', g: 'f', es: 'luz', pl: 'luces', de: 'Licht', img: '💡',
      ex: 'No hay luz.', exDe: 'Es gibt kein Licht.', note: 'Plural: las luces (z wird zu c).' },
    { id: 'noche', group: 'herreria', type: 'noun', art: 'la', g: 'f', es: 'noche', pl: 'noches', de: 'Nacht', img: { m: '🌙', c: '🏠', bg: 'night' },
      ex: 'Es de noche.', exDe: 'Es ist Nacht.', note: '„¡Buenas noches!“ = Guten Abend / Gute Nacht.' },
    { id: 'dia', group: 'herreria', type: 'noun', art: 'el', g: 'm', es: 'día', pl: 'días', de: 'Tag', img: { m: '☀️', c: '🏠', bg: 'day' },
      ex: 'Es de día.', exDe: 'Es ist Tag.', note: 'Männlich, obwohl es auf -a endet: el día. „¡Buenos días!“ = Guten Morgen.' },
    { id: 'estar', group: 'herreria', type: 'verb', es: 'estar', de: 'sein (Ort, Zustand)', img: '📍',
      ex: 'Yo estoy en la casa.', exDe: 'Ich bin im Haus.', note: 'Formen: estoy, estás, está, estamos, están.' },
    { id: 'bueno', group: 'herreria', type: 'adj', es: 'bueno', fem: 'buena', de: 'gut', img: '👍',
      ex: 'El pan es bueno.', exDe: 'Das Brot ist gut.', note: 'Vor männlichen Nomen wird bueno zu buen: un buen día.' },
    { id: 'malo', group: 'herreria', type: 'adj', es: 'malo', fem: 'mala', de: 'schlecht / böse', img: '👎',
      ex: 'El fantasma es malo.', exDe: 'Der Geist ist böse.' }
  ],

  // Kleine Wörter, Verbformen, Namen – für die Antipp-Übersetzung in Texten.
  glossary: {
    'el': 'der (männl. Artikel)', 'la': 'die (weibl. Artikel)', 'los': 'die (männl. Plural)', 'las': 'die (weibl. Plural)',
    'un': 'ein', 'una': 'eine / eins', 'unos': 'einige (m.)', 'unas': 'einige (w.)',
    'no': 'nein / nicht / kein', 'sí': 'ja', 'y': 'und', 'o': 'oder', 'en': 'in / auf / an', 'de': 'von / aus', 'pero': 'aber',
    'soy': 'ich bin (ser)', 'eres': 'du bist (ser)', 'es': 'er/sie/es ist (ser)', 'somos': 'wir sind (ser)', 'son': 'sie sind (ser)',
    'estoy': 'ich bin (estar)', 'estás': 'du bist (estar)', 'está': 'er/sie/es ist (estar)', 'estamos': 'wir sind (estar)', 'están': 'sie sind (estar)',
    'tengo': 'ich habe', 'tienes': 'du hast', 'tiene': 'er/sie hat', 'tenemos': 'wir haben', 'tienen': 'sie haben',
    'como': 'ich esse', 'comes': 'du isst', 'come': 'er/sie isst',
    'tomo': 'ich trinke / nehme', 'tomas': 'du trinkst / nimmst', 'toma': 'er/sie trinkt / nimmt',
    'compro': 'ich kaufe', 'compras': 'du kaufst', 'compra': 'er/sie kauft',
    'él': 'er', 'ella': 'sie', 'usted': 'Sie (höflich)', 'nosotros': 'wir', 'ellos': 'sie (Plural)', 'ustedes': 'ihr / Sie (Plural)',
    'mi': 'mein(e)', 'tu': 'dein(e)', 'su': 'sein(e) / ihr(e)',
    'hola': 'hallo', 'adiós': 'tschüss', 'gracias': 'danke', 'por': '„por favor“ = bitte', 'favor': '„por favor“ = bitte',
    'qué': 'was', 'dónde': 'wo', 'cuánto': 'wie viel', 'cuántas': 'wie viele (w.)', 'cuántos': 'wie viele (m.)',
    'hambre': 'Hunger', 'cuidado': 'Vorsicht', 'ahora': 'jetzt', 'cuesta': 'kostet', 'moneda': 'Münze', 'monedas': 'Münzen',
    'mágico': 'magisch', 'fría': 'kalt (w.)', 'frío': 'kalt (m.)', 'buen': 'gut (vor männl. Nomen)', 'buenas': 'gute', 'buenos': 'gute',
    'esqueleto': 'Skelett', 'fantasma': 'Geist (männlich: el fantasma)', 'zombi': 'Zombie', 'araña': 'Spinne',
    'serpiente': 'Schlange', 'murciélago': 'Fledermaus', 'duende': 'Kobold', 'trol': 'Troll', 'dragón': 'Drache',
    'rey': 'König', 'vampiro': 'Vampir', 'tabernero': 'Wirt', 'herrera': 'Schmiedin', 'vendedora': 'Verkäuferin', 'mago': 'Zauberer',
    'pueblo': 'Dorf', 'tu pueblo': 'dein Dorf'
  },

  // Grammatik-Schriftrollen (Reihenfolge wie A1-Lektionsfolge)
  scrolls: [
    { id: 'g1', group: 'casa', title: 'Artikel & Geschlecht',
      html: `<p>Jedes Nomen ist <b>männlich</b> oder <b>weiblich</b>. Ein „das“ gibt es nicht.</p>
<table><tr><th></th><th>männlich</th><th>weiblich</th></tr>
<tr><td>der / die</td><td><b>el</b> perro</td><td><b>la</b> casa</td></tr>
<tr><td>ein / eine</td><td><b>un</b> perro</td><td><b>una</b> casa</td></tr></table>
<p><b>Faustregel:</b> Endung <b>-o</b> → meist männlich, Endung <b>-a</b> → meist weiblich. Bei anderen Endungen (<i>el pan, la leche</i>) musst du das Geschlecht mitlernen.</p>
<p><b>Ausnahmen:</b> <i>el día</i> (der Tag) ist männlich, obwohl es auf -a endet.</p>
<p>💡 Lerne jedes Nomen <b>immer mit Artikel</b>. Beim Tippen im Dungeon gibt das einen kritischen Treffer.</p>`,
      examples: ['el perro', 'la casa', 'un libro', 'una puerta'] },

    { id: 'g2', group: 'casa', title: 'ser & Verneinung',
      html: `<p><b>ser</b> = sein, für das, was jemand oder etwas <b>ist</b> (Identität, Eigenschaft).</p>
<table><tr><td>yo</td><td><b>soy</b></td><td>ich bin</td></tr>
<tr><td>tú</td><td><b>eres</b></td><td>du bist</td></tr>
<tr><td>él / ella / usted</td><td><b>es</b></td><td>er / sie / Sie ist</td></tr>
<tr><td>nosotros</td><td><b>somos</b></td><td>wir sind</td></tr>
<tr><td>ellos / ustedes</td><td><b>son</b></td><td>sie / ihr / Sie sind</td></tr></table>
<p>🌎 In Lateinamerika sagt man für „ihr“ immer <b>ustedes</b> (die spanische Form <i>vosotros</i> brauchst du nicht).</p>
<p>Das Pronomen fällt oft weg: <i>Soy Pablo.</i> = Ich bin Pablo.</p>
<p><b>Verneinung:</b> Einfach <b>no</b> vor das Verb. Ein eigenes Wort für „kein“ braucht man hier nicht: <i>No soy un gato.</i> = Ich bin keine Katze.</p>`,
      examples: ['Yo soy un hombre.', 'Tú eres una niña.', 'El perro no es un gato.'] },

    { id: 'g3', group: 'taberna', title: 'Plural',
      html: `<p>Endet das Wort auf einen <b>Vokal</b> → <b>+s</b>: el huevo → los huevo<b>s</b></p>
<p>Endet es auf einen <b>Konsonanten</b> → <b>+es</b>: el pan → los pan<b>es</b></p>
<p>Endet es auf <b>-z</b> → z wird c + es: la luz → las lu<b>ces</b></p>
<table><tr><th>Singular</th><th>Plural</th></tr>
<tr><td>el</td><td><b>los</b></td></tr><tr><td>la</td><td><b>las</b></td></tr>
<tr><td>un</td><td><b>unos</b></td></tr><tr><td>una</td><td><b>unas</b></td></tr></table>
<p><b>Sonderfall:</b> <i>el agua</i> ist weiblich. Das „el“ steht nur wegen des betonten a am Anfang. Im Plural: <i>las aguas</i>.</p>`,
      examples: ['los huevos', 'las manzanas', 'los panes', 'las aguas'] },

    { id: 'g4', group: 'mercado', title: 'Adjektive, hay & tener',
      html: `<p><b>Adjektive</b> stehen meist <b>hinter</b> dem Nomen und passen sich an:</p>
<table><tr><td>el perro peque<b>ño</b></td><td>la casa peque<b>ña</b></td></tr>
<tr><td>los perros peque<b>ños</b></td><td>las casas peque<b>ñas</b></td></tr></table>
<p>Adjektive auf <b>-e</b> bleiben gleich: el árbol grande, la casa grande.</p>
<p><b>hay</b> = es gibt. Bleibt immer gleich: <i>Hay pan. Hay dos manzanas.</i></p>
<p><b>tener</b> = haben (unregelmäßig, auswendig lernen):</p>
<table><tr><td>yo</td><td><b>tengo</b></td></tr><tr><td>tú</td><td><b>tienes</b></td></tr>
<tr><td>él / ella / usted</td><td><b>tiene</b></td></tr><tr><td>nosotros</td><td><b>tenemos</b></td></tr>
<tr><td>ellos / ustedes</td><td><b>tienen</b></td></tr></table>`,
      examples: ['La tienda es pequeña.', 'Hay cinco libros.', 'Yo tengo dos manzanas.'] },

    { id: 'g5', group: 'herreria', title: 'estar & ser vs. estar',
      html: `<p><b>estar</b> heißt auch „sein“, aber für <b>Ort</b> (wo?) und <b>Zustand</b> (wie gerade?).</p>
<table><tr><td>yo</td><td><b>estoy</b></td></tr><tr><td>tú</td><td><b>estás</b></td></tr>
<tr><td>él / ella / usted</td><td><b>está</b></td></tr><tr><td>nosotros</td><td><b>estamos</b></td></tr>
<tr><td>ellos / ustedes</td><td><b>están</b></td></tr></table>
<p><b>Merkhilfe:</b> <b>ser</b> = WAS etwas ist (Identität, Eigenschaft). <b>estar</b> = WO etwas ist oder WIE es gerade ist.</p>
<p><i>La sopa es rica.</i> → Die Suppe ist (grundsätzlich) lecker. → <b>ser</b><br>
<i>La sopa está fría.</i> → Die Suppe ist (gerade) kalt. → <b>estar</b><br>
<i>La llave está en la puerta.</i> → Ort. → <b>estar</b></p>`,
      examples: ['La sopa es rica.', 'La sopa está fría.', 'La llave está en la puerta.'] }
  ],

  // Verbtabellen für Konjugations-Rätsel
  verbs: {
    ser:   { de: 'sein – Identität', forms: [['yo', 'soy'], ['tú', 'eres'], ['él / ella / usted', 'es'], ['nosotros', 'somos'], ['ellos / ustedes', 'son']] },
    tener: { de: 'haben',            forms: [['yo', 'tengo'], ['tú', 'tienes'], ['él / ella / usted', 'tiene'], ['nosotros', 'tenemos'], ['ellos / ustedes', 'tienen']] },
    estar: { de: 'sein – Ort/Zustand', forms: [['yo', 'estoy'], ['tú', 'estás'], ['él / ella / usted', 'está'], ['nosotros', 'estamos'], ['ellos / ustedes', 'están']] }
  },

  // Satzbau-Rätsel (Wörter in Reihenfolge bringen), freigeschaltet durch Schriftrolle
  sentences: [
    { scroll: 'g2', es: 'yo soy un hombre', de: 'Ich bin ein Mann.' },
    { scroll: 'g2', es: 'el perro no es un gato', de: 'Der Hund ist keine Katze.' },
    { scroll: 'g2', es: 'tú eres una niña', de: 'Du bist ein Mädchen.' },
    { scroll: 'g2', es: 'la puerta no es una cama', de: 'Die Tür ist kein Bett.' },
    { scroll: 'g3', es: 'yo tomo un café', de: 'Ich trinke einen Kaffee.' },
    { scroll: 'g3', es: 'la sopa es rica', de: 'Die Suppe ist lecker.' },
    { scroll: 'g3', es: 'el niño come pan', de: 'Der Junge isst Brot.' },
    { scroll: 'g3', es: 'los huevos son ricos', de: 'Die Eier sind lecker.' },
    { scroll: 'g4', es: 'hay dos manzanas', de: 'Es gibt zwei Äpfel.' },
    { scroll: 'g4', es: 'yo tengo cinco libros', de: 'Ich habe fünf Bücher.' },
    { scroll: 'g4', es: 'la tienda es pequeña', de: 'Der Laden ist klein.' },
    { scroll: 'g4', es: 'la mujer compra queso', de: 'Die Frau kauft Käse.' },
    { scroll: 'g5', es: 'la llave está en la puerta', de: 'Der Schlüssel steckt in der Tür.' },
    { scroll: 'g5', es: 'el árbol es grande', de: 'Der Baum ist groß.' },
    { scroll: 'g5', es: 'la espada está en el fuego', de: 'Das Schwert liegt im Feuer.' },
    { scroll: 'g5', es: 'no hay luz en la casa', de: 'Im Haus gibt es kein Licht.' }
  ],

  // ser oder estar? (Schriftrolle g5)
  serEstar: [
    { s: 'El gato ___ en la cama.', a: 'está', b: 'es', de: 'Die Katze ist im Bett.', why: 'Ort → estar' },
    { s: 'La espada ___ grande.', a: 'es', b: 'está', de: 'Das Schwert ist groß.', why: 'Eigenschaft → ser' },
    { s: 'Yo ___ en la casa.', a: 'estoy', b: 'soy', de: 'Ich bin im Haus.', why: 'Ort → estar' },
    { s: 'Tú ___ una mujer.', a: 'eres', b: 'estás', de: 'Du bist eine Frau.', why: 'Identität → ser' },
    { s: 'La llave ___ en el árbol.', a: 'está', b: 'es', de: 'Der Schlüssel ist auf dem Baum.', why: 'Ort → estar' },
    { s: 'La sopa ___ fría.', a: 'está', b: 'es', de: 'Die Suppe ist (gerade) kalt.', why: 'Zustand → estar' },
    { s: 'Pablo ___ un niño.', a: 'es', b: 'está', de: 'Pablo ist ein Junge.', why: 'Identität → ser' },
    { s: 'El pan ___ bueno.', a: 'es', b: 'está', de: 'Das Brot ist gut.', why: 'Eigenschaft → ser' }
  ],

  // NPC-Begegnungen. Genau eine Antwort ist sinnvoll (ok: true).
  dialogs: [
    { id: 'd1', group: 'casa', npc: '👦', name: 'Pablo',
      lines: [{ es: '¡Hola! Yo soy Pablo.', de: 'Hallo! Ich bin Pablo.' }, { es: '¿Tú eres un gato?', de: 'Bist du eine Katze?' }],
      choices: [
        { es: 'No, yo no soy un gato.', de: 'Nein, ich bin keine Katze.', ok: true },
        { es: 'Sí, yo soy un libro.', de: 'Ja, ich bin ein Buch.' },
        { es: 'La puerta es una cama.', de: 'Die Tür ist ein Bett.' }],
      okText: 'Pablo lacht und schenkt dir ein paar Münzen.', badText: 'Pablo erschrickt und rennt dich um.', reward: { oro: 8 }, pen: 2 },

    { id: 'd2', group: 'casa', npc: '👩🐕', name: 'Doña Elena',
      lines: [{ es: '¡Hola! ¿Es tu perro?', de: 'Hallo! Ist das dein Hund?' }],
      choices: [
        { es: 'Sí, es mi perro.', de: 'Ja, das ist mein Hund.', ok: true },
        { es: 'No, yo soy una niña.', de: 'Nein, ich bin ein Mädchen.' },
        { es: 'Es una cama.', de: 'Das ist ein Bett.' }],
      okText: 'Doña Elena streichelt den Hund und gibt dir Gold für sein Futter.', badText: 'Der Hund findet deine Antwort gar nicht lustig und beißt zu.', reward: { oro: 8 }, pen: 2 },

    { id: 'd3', group: 'taberna', npc: '🧔', name: 'Don Miguel, el tabernero',
      lines: [{ es: '¡Hola! ¿Qué tomas?', de: 'Hallo! Was trinkst du?' }, { es: '¿Un café o una cerveza?', de: 'Einen Kaffee oder ein Bier?' }],
      choices: [
        { es: 'Un café, por favor.', de: 'Einen Kaffee, bitte.', ok: true },
        { es: 'Yo soy una sopa.', de: 'Ich bin eine Suppe.' },
        { es: 'No, el pan es un perro.', de: 'Nein, das Brot ist ein Hund.' }],
      okText: 'Der Kaffee wirkt wie ein Heiltrank. Du bekommst einen Trank!', badText: 'Don Miguel wirft dich aus der Taverne.', reward: { potion: 1 }, pen: 2 },

    { id: 'd4', group: 'taberna', npc: '🐈', name: 'Michi',
      lines: [{ es: 'Tengo hambre.', de: 'Ich habe Hunger.' }, { es: '¿Tienes queso o pollo?', de: 'Hast du Käse oder Hähnchen?' }],
      choices: [
        { es: 'Sí, tengo pollo.', de: 'Ja, ich habe Hähnchen.', ok: true },
        { es: 'No, yo no soy un huevo.', de: 'Nein, ich bin kein Ei.' },
        { es: 'El café es una cama.', de: 'Der Kaffee ist ein Bett.' }],
      okText: 'Michi schnurrt und bringt dir eine Goldmünze aus seinem Versteck.', badText: 'Michi faucht und kratzt dich.', reward: { oro: 10 }, pen: 2 },

    { id: 'd5', group: 'mercado', npc: '👩‍🌾', name: 'Doña Carmen, la vendedora',
      lines: [{ es: 'Hay cinco manzanas en la tienda.', de: 'Im Laden gibt es fünf Äpfel.' }, { es: 'Yo compro dos.', de: 'Ich kaufe zwei.' }, { es: '¿Cuántas manzanas hay ahora?', de: 'Wie viele Äpfel gibt es jetzt?' }],
      choices: [
        { es: 'Hay tres manzanas.', de: 'Es gibt drei Äpfel.', ok: true },
        { es: 'Hay cinco manzanas.', de: 'Es gibt fünf Äpfel.' },
        { es: 'Hay dos manzanas.', de: 'Es gibt zwei Äpfel.' }],
      okText: 'Doña Carmen nickt zufrieden und bezahlt dich fürs Rechnen.', badText: 'Doña Carmen wirft dir einen Apfel an den Kopf.', reward: { oro: 12 }, pen: 2 },

    { id: 'd6', group: 'mercado', npc: '🧙', name: 'Merlín, el mago',
      lines: [{ es: 'Tengo un libro mágico.', de: 'Ich habe ein magisches Buch.' }, { es: 'El libro cuesta cuatro monedas.', de: 'Das Buch kostet vier Münzen.' }, { es: '¿Cuánto cuesta el libro?', de: 'Wie viel kostet das Buch?' }],
      choices: [
        { es: 'Cuatro monedas.', de: 'Vier Münzen.', ok: true },
        { es: 'Cinco monedas.', de: 'Fünf Münzen.' },
        { es: 'Un perro.', de: 'Einen Hund.' }],
      okText: 'Merlín ist beeindruckt und schenkt dir das Gold zurück, das er dir abknöpfen wollte.', badText: 'Merlín verwandelt dich kurz in eine Kröte. Autsch.', reward: { oro: 12 }, pen: 3 },

    { id: 'd7', group: 'herreria', npc: '👩‍🏭', name: 'Lucía, la herrera',
      lines: [{ es: '¡Cuidado! La llave está en el fuego.', de: 'Vorsicht! Der Schlüssel liegt im Feuer.' }, { es: '¿Dónde está la llave?', de: 'Wo ist der Schlüssel?' }],
      choices: [
        { es: 'Está en el fuego.', de: 'Er ist im Feuer.', ok: true },
        { es: 'Está en la cama.', de: 'Er ist im Bett.' },
        { es: 'Está en el árbol.', de: 'Er ist auf dem Baum.' }],
      okText: 'Lucía holt den Schlüssel mit der Zange heraus und belohnt dich.', badText: 'Du greifst ins Feuer. Heiß!', reward: { oro: 14 }, pen: 3 },

    { id: 'd8', group: 'herreria', npc: '👻', name: 'El fantasma',
      lines: [{ es: 'Es de noche y no hay luz.', de: 'Es ist Nacht und es gibt kein Licht.' }, { es: '¿Tienes fuego?', de: 'Hast du Feuer?' }],
      choices: [
        { es: 'Sí, tengo fuego.', de: 'Ja, ich habe Feuer.', ok: true },
        { es: 'Sí, es de día.', de: 'Ja, es ist Tag.' },
        { es: 'No, soy un queso.', de: 'Nein, ich bin ein Käse.' }],
      okText: 'Der Geist seufzt erleichtert, verschwindet und lässt Gold zurück.', badText: 'Der Geist wird wütend und fährt durch dich hindurch. Brrr.', reward: { oro: 15 }, pen: 3 }
  ],

  monsters: [
    { e: '💀', es: 'el esqueleto', de: 'Skelett' },
    { e: '👻', es: 'el fantasma', de: 'Geist' },
    { e: '🧟', es: 'el zombi', de: 'Zombie' },
    { e: '🕷️', es: 'la araña', de: 'Spinne' },
    { e: '🐍', es: 'la serpiente', de: 'Schlange' },
    { e: '🦇', es: 'el murciélago', de: 'Fledermaus' },
    { e: '👺', es: 'el duende', de: 'Kobold' }
  ],

  // Ein Boss pro Stockwerk
  bosses: [
    { e: '🧌', es: 'el trol', de: 'Der Troll' },
    { e: '🐲', es: 'el dragón', de: 'Der Drache' },
    { e: '💀👑', es: 'el rey esqueleto', de: 'Der Skelettkönig' },
    { e: '🧛', es: 'el vampiro', de: 'Der Vampir' }
  ]
};
