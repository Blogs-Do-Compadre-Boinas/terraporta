export const LANGS = ['pt', 'en', 'de', 'nl', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

export const LANG_META: Record<Lang, { label: string; short: string; htmlLang: string; locale: string }> = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-PT', locale: 'pt-PT' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', locale: 'en-GB' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', locale: 'de-DE' },
  nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl', locale: 'nl-NL' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', locale: 'es-ES' },
};

export interface Strings {
  home: string;
  articles: string;
  about: string;
  tagline: string;
  latest: string;
  allArticles: string;
  readArticle: string;
  explore: string;
  minutes: string;
  published: string;
  sources: string;
  related: string;
  backToArticles: string;
  language: string;
  featured: string;
  archiveKicker: string;
  archiveTitle: string;
  archiveIntro: string;
  noPosts: string;
  translationNote: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody1: string;
  aboutBody2: string;
  valuesTitle: string;
  value1Title: string;
  value1Text: string;
  value2Title: string;
  value2Text: string;
  value3Title: string;
  value3Text: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  manifestoQuote: string;
  manifestoBy: string;
  contact: string;
  brandNote: string;
  skip: string;
}

export const UI: Record<Lang, Strings> = {
  pt: {
    home: 'Início',
    articles: 'Artigos',
    about: 'Sobre',
    tagline: 'Horta de casa de campo, sementes e comida de época.',
    latest: 'Últimos artigos',
    allArticles: 'Todos os artigos',
    readArticle: 'Ler artigo',
    explore: 'Ver todos os artigos',
    minutes: 'min de leitura',
    published: 'Publicado a',
    sources: 'Fontes e notas',
    related: 'Continue no caderno',
    backToArticles: 'Voltar aos artigos',
    language: 'Idioma',
    featured: 'Em destaque',
    archiveKicker: 'Caderno de campo',
    archiveTitle: 'Arquivo da horta',
    archiveIntro: 'O que plantar, quando plantar e como guardar o que a terra dá.',
    noPosts: 'Ainda não há artigos neste idioma.',
    translationNote: 'Este artigo também existe em',
    aboutKicker: 'Quem somos',
    aboutTitle: 'A terra não tem pressa.',
    aboutLead: 'TERRÁPORTA é um caderno de horta de casa de campo: o que plantar, quando plantar e como cuidar do que fica.',
    aboutBody1:
      'Falamos de solo, sementeira, rega, pragas, colheita e conservas. De casas de campo, não de varandas urbanas.',
    aboutBody2:
      'Cada guia respeita o clima português e as estações. Quando um resultado depende do tempo ou do lugar, dizemo-lo.',
    valuesTitle: 'Como trabalhamos',
    value1Title: 'Ao ritmo das estações',
    value1Text: 'Sementeira, colheita e descanso seguem o calendário, não a pressa.',
    value2Title: 'Terra antes de sementes',
    value2Text: 'Solo vivo, matéria orgânica e rega certa antes de qualquer promessa.',
    value3Title: 'Sem atalhos',
    value3Text: 'Passos concretos, sem produtos milagrosos nem resultados garantidos.',
    heroKicker: 'Caderno de campo',
    heroTitle: 'Plantar é uma forma de contar o tempo.',
    heroLead:
      'Calendário de sementeira, solo, rega e conservas para quem trata a terra como uma casa, não como um passatempo.',
    manifestoQuote:
      'Quem planta sabe que não manda no tempo. Aprende a ler o céu, a terra e as folhas — e trabalha com eles.',
    manifestoBy: 'Caderno de campo, TERRÁPORTA',
    contact: 'Contacto',
    brandNote: 'Um portal editorial da Compadre Boinas.',
    skip: 'Saltar para o conteúdo',
  },
  en: {
    home: 'Home',
    articles: 'Stories',
    about: 'About',
    tagline: 'A country garden, seeds and food in season.',
    latest: 'Latest stories',
    allArticles: 'All stories',
    readArticle: 'Read story',
    explore: 'Browse the archive',
    minutes: 'min read',
    published: 'Published',
    sources: 'Sources and notes',
    related: 'Keep reading',
    backToArticles: 'Back to stories',
    language: 'Language',
    featured: 'Featured',
    archiveKicker: 'Field notebook',
    archiveTitle: 'Garden archive',
    archiveIntro: 'What to plant, when to plant it and how to keep what the land gives.',
    noPosts: 'No stories in this language yet.',
    translationNote: 'This story is also available in',
    aboutKicker: 'About us',
    aboutTitle: 'The land is in no hurry.',
    aboutLead:
      'TERRÁPORTA is a country garden notebook: what to plant, when to plant it and how to care for what stays.',
    aboutBody1:
      'We write about soil, sowing, watering, pests, harvest and preserves. About country houses, not city balconies.',
    aboutBody2:
      'Every guide respects the Portuguese climate and the seasons. When a result depends on weather or place, we say so.',
    valuesTitle: 'How we work',
    value1Title: 'At the pace of the seasons',
    value1Text: 'Sowing, harvest and rest follow the calendar, not hurry.',
    value2Title: 'Soil before seeds',
    value2Text: 'Living soil, organic matter and the right watering before any promise.',
    value3Title: 'No shortcuts',
    value3Text: 'Concrete steps, no miracle products or guaranteed results.',
    heroKicker: 'Field notebook',
    heroTitle: 'Planting is a way of counting time.',
    heroLead:
      'Sowing calendar, soil, watering and preserves for people who treat the land as a home, not a hobby.',
    manifestoQuote:
      'Anyone who plants knows they do not command time. They learn to read the sky, the soil and the leaves — and work with them.',
    manifestoBy: 'Field notebook, TERRÁPORTA',
    contact: 'Contact',
    brandNote: 'An editorial portal by Compadre Boinas.',
    skip: 'Skip to content',
  },
  de: {
    home: 'Start',
    articles: 'Artikel',
    about: 'Über uns',
    tagline: 'Ein Landgarten, Saatgut und Essen der Saison.',
    latest: 'Neueste Artikel',
    allArticles: 'Alle Artikel',
    readArticle: 'Artikel lesen',
    explore: 'Zum Archiv',
    minutes: 'Min. Lesezeit',
    published: 'Veröffentlicht am',
    sources: 'Quellen und Notizen',
    related: 'Weiterlesen',
    backToArticles: 'Zurück zu den Artikeln',
    language: 'Sprache',
    featured: 'Empfohlen',
    archiveKicker: 'Feldnotizbuch',
    archiveTitle: 'Gartenarchiv',
    archiveIntro: 'Was pflanzen, wann pflanzen und wie bewahren, was die Erde gibt.',
    noPosts: 'Noch keine Artikel in dieser Sprache.',
    translationNote: 'Dieser Artikel ist auch verfügbar in',
    aboutKicker: 'Über uns',
    aboutTitle: 'Die Erde hat keine Eile.',
    aboutLead:
      'TERRÁPORTA ist ein Notizbuch für den Landgarten: was pflanzen, wann pflanzen und wie pflegen, was bleibt.',
    aboutBody1:
      'Wir schreiben über Boden, Aussaat, Gießen, Schädlinge, Ernte und Vorräte. Über Landhäuser, nicht über Stadtbalkone.',
    aboutBody2:
      'Jeder Leitfaden respektiert das portugiesische Klima und die Jahreszeiten. Wenn ein Ergebnis von Wetter oder Ort abhängt, sagen wir es.',
    valuesTitle: 'Wie wir arbeiten',
    value1Title: 'Im Rhythmus der Jahreszeiten',
    value1Text: 'Aussaat, Ernte und Ruhe folgen dem Kalender, nicht der Eile.',
    value2Title: 'Erde vor Samen',
    value2Text: 'Lebendiger Boden, Humus und richtiges Gießen vor jedem Versprechen.',
    value3Title: 'Keine Abkürzungen',
    value3Text: 'Konkrete Schritte, keine Wundermittel oder garantierten Ergebnisse.',
    heroKicker: 'Feldnotizbuch',
    heroTitle: 'Pflanzen ist eine Art, die Zeit zu zählen.',
    heroLead:
      'Aussaatkalender, Boden, Gießen und Vorräte für Menschen, die das Land als Zuhause behandeln, nicht als Hobby.',
    manifestoQuote:
      'Wer pflanzt, weiß, dass er nicht über die Zeit gebietet. Er lernt, Himmel, Erde und Blätter zu lesen — und mit ihnen zu arbeiten.',
    manifestoBy: 'Feldnotizbuch, TERRÁPORTA',
    contact: 'Kontakt',
    brandNote: 'Ein redaktionelles Portal von Compadre Boinas.',
    skip: 'Zum Inhalt springen',
  },
  nl: {
    home: 'Start',
    articles: 'Verhalen',
    about: 'Over ons',
    tagline: 'Een plattelandstuin, zaden en eten van het seizoen.',
    latest: 'Nieuwste verhalen',
    allArticles: 'Alle verhalen',
    readArticle: 'Lees verhaal',
    explore: 'Naar het archief',
    minutes: 'min leestijd',
    published: 'Gepubliceerd op',
    sources: 'Bronnen en notities',
    related: 'Verder lezen',
    backToArticles: 'Terug naar verhalen',
    language: 'Taal',
    featured: 'Uitgelicht',
    archiveKicker: 'Veldnotitieboek',
    archiveTitle: 'Tuinarchief',
    archiveIntro: 'Wat planten, wanneer planten en hoe bewaren wat de grond geeft.',
    noPosts: 'Nog geen verhalen in deze taal.',
    translationNote: 'Dit verhaal is ook beschikbaar in',
    aboutKicker: 'Over ons',
    aboutTitle: 'Het land heeft geen haast.',
    aboutLead:
      'TERRÁPORTA is een schrift voor de plattelandstuin: wat planten, wanneer planten en hoe zorgen voor wat blijft.',
    aboutBody1:
      'We schrijven over bodem, zaaien, water geven, plagen, oogst en inmaken. Over huizen op het platteland, niet over stadsbalkons.',
    aboutBody2:
      'Elke gids respecteert het Portugese klimaat en de seizoenen. Als een resultaat afhangt van weer of plaats, zeggen we dat.',
    valuesTitle: 'Hoe we werken',
    value1Title: 'In het ritme van de seizoenen',
    value1Text: 'Zaaien, oogsten en rust volgen de kalender, niet de haast.',
    value2Title: 'Aarde voor zaden',
    value2Text: 'Levende bodem, organisch materiaal en de juiste watergift voor elke belofte.',
    value3Title: 'Geen shortcuts',
    value3Text: 'Concrete stappen, geen wondermiddelen of gegarandeerde resultaten.',
    heroKicker: 'Veldnotitieboek',
    heroTitle: 'Planten is een manier om de tijd te tellen.',
    heroLead:
      'Zaaikalender, bodem, water geven en inmaken voor mensen die het land als een thuis behandelen, niet als hobby.',
    manifestoQuote:
      'Wie plant, weet dat hij de tijd niet stuurt. Hij leert de lucht, de aarde en de bladeren lezen — en werkt ermee.',
    manifestoBy: 'Veldnotitieboek, TERRÁPORTA',
    contact: 'Contact',
    brandNote: 'Een redactioneel portaal van Compadre Boinas.',
    skip: 'Naar de inhoud',
  },
  es: {
    home: 'Inicio',
    articles: 'Artículos',
    about: 'Sobre nosotros',
    tagline: 'Una huerta de campo, semillas y comida de temporada.',
    latest: 'Últimos artículos',
    allArticles: 'Todos los artículos',
    readArticle: 'Leer artículo',
    explore: 'Ver todos los artículos',
    minutes: 'min de lectura',
    published: 'Publicado el',
    sources: 'Fuentes y notas',
    related: 'Sigue leyendo',
    backToArticles: 'Volver a los artículos',
    language: 'Idioma',
    featured: 'Destacado',
    archiveKicker: 'Cuaderno de campo',
    archiveTitle: 'Archivo de la huerta',
    archiveIntro: 'Qué plantar, cuándo plantarlo y cómo guardar lo que da la tierra.',
    noPosts: 'Todavía no hay artículos en este idioma.',
    translationNote: 'Este artículo también está disponible en',
    aboutKicker: 'Quiénes somos',
    aboutTitle: 'La tierra no tiene prisa.',
    aboutLead:
      'TERRÁPORTA es un cuaderno de huerta de campo: qué plantar, cuándo plantarlo y cómo cuidar lo que queda.',
    aboutBody1:
      'Escribimos sobre suelo, siembra, riego, plagas, cosecha y conservas. De casas de campo, no de balcones urbanos.',
    aboutBody2:
      'Cada guía respeta el clima portugués y las estaciones. Cuando un resultado depende del tiempo o del lugar, lo decimos.',
    valuesTitle: 'Cómo trabajamos',
    value1Title: 'Al ritmo de las estaciones',
    value1Text: 'Siembra, cosecha y descanso siguen el calendario, no la prisa.',
    value2Title: 'Tierra antes que semillas',
    value2Text: 'Suelo vivo, materia orgánica y riego correcto antes de cualquier promesa.',
    value3Title: 'Sin atajos',
    value3Text: 'Pasos concretos, sin productos milagro ni resultados garantizados.',
    heroKicker: 'Cuaderno de campo',
    heroTitle: 'Plantar es una forma de contar el tiempo.',
    heroLead:
      'Calendario de siembra, suelo, riego y conservas para quien trata la tierra como una casa, no como un pasatiempo.',
    manifestoQuote:
      'Quien planta sabe que no manda en el tiempo. Aprende a leer el cielo, la tierra y las hojas — y trabaja con ellos.',
    manifestoBy: 'Cuaderno de campo, TERRÁPORTA',
    contact: 'Contacto',
    brandNote: 'Un portal editorial de Compadre Boinas.',
    skip: 'Saltar al contenido',
  },
};

export function t(lang: Lang): Strings {
  return UI[lang] || UI.pt;
}

export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`;
}

export function articlesPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/artigos/' : `/${lang}/artigos/`;
}

export function aboutPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/sobre/' : `/${lang}/sobre/`;
}

export function articlePath(lang: Lang, slug: string): string {
  return lang === DEFAULT_LANG ? `/artigos/${slug}/` : `/${lang}/artigos/${slug}/`;
}
