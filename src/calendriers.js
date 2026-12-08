// Propositions de calendrier 2027 (page provisoire #/calendriers-2027), pour choisir le modèle à imprimer.
// Fichiers dans public/calendriers-2027/ : <clé>-<fr|en>.webp (aperçu) et <clé>-<fr|en>-A3.pdf (impression).
export const GROUPS = [
  {
    id: 'retenu',
    title: { fr: 'Version retenue', en: 'Chosen version' },
    intro: { fr: 'Le modèle D « L’assemblée », avec le thème « Mon année d’exemption surnaturelle », l’écriture d’ancrage (Exode 8 : 22-23) et la confession 2027.', en: 'Design D “The congregation”, with the theme “My Year of Supernatural Exemption”, the anchor scripture (Exodus 8:22-23) and the 2027 confession.' },
    items: [
      { key: 'retenu', name: { fr: 'Version 1 · le Pasteur à la chaire', en: 'Version 1 · the Pastor at the pulpit' }, desc: { fr: 'Photo d’en-tête : le Pasteur Silas Okechukwu prêche. À imprimer en A3 (297 × 420 mm).', en: 'Header photo: Pastor Silas Okechukwu preaching. To print in A3 (297 × 420 mm).' } },
      { key: 'retenu-assemblee', name: { fr: 'Version 2 · l’autel et l’assemblée', en: 'Version 2 · the altar and the congregation' }, desc: { fr: 'Photo d’en-tête : la Pasteure Judith Okechukwu à l’autel, devant l’assemblée. À imprimer en A3 (297 × 420 mm).', en: 'Header photo: Pastor Mrs. Judith Okechukwu at the altar, before the congregation. To print in A3 (297 × 420 mm).' } },
    ],
  },
  {
    id: 'nouvelles',
    title: { fr: 'Nouvelles propositions · avec les textes 2027', en: 'New proposals · with the 2027 texts' },
    intro: { fr: 'Nouvelles mises en page selon la charte, avec le thème, l’écriture d’ancrage et la confession 2027.', en: 'New layouts following the brand guidelines, with the 2027 theme, anchor scripture and confession.' },
    items: [
      { key: 'f', name: { fr: 'F · Diptyque', en: 'F · Diptych' }, desc: { fr: 'Colonne bordeaux avec le couple pastoral, le verset et la confession ; les 12 mois sur fond crème.', en: 'Burgundy column with the pastoral couple, scripture and confession; the 12 months on cream.' } },
      { key: 'g', name: { fr: 'G · Grand titre', en: 'G · Big title' }, desc: { fr: 'Un 2027 géant, le couple pastoral posé devant les chiffres, mois séparés par des filets.', en: 'A giant 2027 with the pastoral couple in front of the numbers, months divided by fine rules.' } },
      { key: 'h', name: { fr: 'H · Nuit & or', en: 'H · Night & gold' }, desc: { fr: 'Fond nuit, le Pasteur à la chaire en tête, portraits en cadres dorés, tout en or et crème.', en: 'Night background, the Pastor at the pulpit at the top, gold-framed portraits, all in gold and cream.' } },
      { key: 'i', name: { fr: 'I · Linéaire', en: 'I · Linear' }, desc: { fr: 'Les 12 mois en bandes horizontales, jour après jour ; en-tête bordeaux avec le couple pastoral.', en: 'The 12 months as horizontal strips, day by day; burgundy header with the pastoral couple.' } },
      { key: 'j', name: { fr: 'J · Deux couleurs', en: 'J · Two colours' }, desc: { fr: 'En-tête coupé en deux : bordeaux pour le Pasteur, or pour la Pasteure, 2027 à cheval sur les deux.', en: 'Split header: burgundy for the Pastor, gold for the Pastor’s wife, 2027 across both.' } },
      { key: 'k', name: { fr: 'K · Magazine', en: 'K · Magazine' }, desc: { fr: 'Comme une couverture de revue : grand titre, couple pastoral à la une, mois sur 6 colonnes.', en: 'Like a magazine cover: large masthead, the pastoral couple on the cover, months in 6 columns.' } },
    ],
  },
  {
    id: 'epure',
    title: { fr: 'Autres propositions · épurées, selon la charte graphique', en: 'Other proposals · minimal, following the brand guidelines' },
    intro: { fr: 'Seulement le Pasteur Silas et la Pasteure Judith Okechukwu, sans photo de l’église. Couleurs, polices et règles de la charte.', en: 'Only Pastor Silas and Pastor Mrs. Judith Okechukwu, no church photos. Brand colours, typefaces and rules.' },
    items: [
      { key: 'epure-1', name: { fr: '1 · Ivoire', en: '1 · Ivory' }, desc: { fr: 'Fond crème, filet or, les pasteurs de part et d’autre de 2027.', en: 'Cream background, gold rule, the pastors on either side of 2027.' } },
      { key: 'epure-2', name: { fr: '2 · Nuit & or', en: '2 · Night & gold' }, desc: { fr: 'Fond nuit et bordeaux, grand 2027 tracé en or derrière les pasteurs.', en: 'Night and burgundy background, large gold outline 2027 behind the pastors.' } },
      { key: 'epure-3', name: { fr: '3 · Bordeaux & crème', en: '3 · Burgundy & cream' }, desc: { fr: 'En-tête bordeaux d’où sortent les pasteurs, mois sur fond crème.', en: 'Burgundy header with the pastors rising from it, months on cream.' } },
      { key: 'epure-4', name: { fr: '4 · Colonne', en: '4 · Column' }, desc: { fr: 'Colonne bordeaux avec le titre et les deux pasteurs, mois à droite.', en: 'Burgundy column with the title and both pastors, months on the right.' } },
      { key: 'epure-5', name: { fr: '5 · Le couple', en: '5 · The couple' }, desc: { fr: 'Les pasteurs côte à côte devant un grand 2027 or pâle, bandeau bordeaux.', en: 'The pastors side by side before a large pale-gold 2027, burgundy band.' } },
    ],
  },
  {
    id: 'hd',
    title: { fr: 'Avec les photos HD du Drive', en: 'With the HD photos from the Drive' },
    intro: { fr: 'Portraits HD des deux pasteurs ; D et E ajoutent des photos du culte d’action de grâce 2025.', en: 'HD portraits of both pastors; D and E add photos from the 2025 thanksgiving service.' },
    items: [
      { key: 'd', name: { fr: 'D · L’assemblée', en: 'D · The congregation' }, desc: { fr: 'Grande photo de l’assemblée en tête, médaillons dorés.', en: 'Large congregation photo at the top, gold medallions.' } },
      { key: 'e', name: { fr: 'E · Portraits & mosaïque', en: 'E · Portraits & mosaic' }, desc: { fr: 'Deux grands portraits et un bandeau de photos de l’église.', en: 'Two large portraits and a strip of church photos.' } },
      { key: 'a-hd', name: { fr: 'A · Bordeaux (HD)', en: 'A · Burgundy (HD)' }, desc: { fr: 'En-tête bordeaux, médaillons ronds.', en: 'Burgundy header, round medallions.' } },
      { key: 'b-hd', name: { fr: 'B · Ivoire & or (HD)', en: 'B · Ivory & gold (HD)' }, desc: { fr: 'Fond clair, pasteurs en arches.', en: 'Light background, pastors in arches.' } },
      { key: 'c-hd', name: { fr: 'C · Colonne (HD)', en: 'C · Column (HD)' }, desc: { fr: 'Colonne bordeaux à gauche, mois à droite.', en: 'Burgundy column on the left, months on the right.' } },
    ],
  },
  {
    id: 'premieres',
    title: { fr: 'Premières propositions', en: 'First proposals' },
    intro: { fr: 'Avec les photos de la page Facebook (habit beige ou rouge).', en: 'With the photos from the Facebook page (beige or red suit).' },
    items: [
      { key: 'a', name: { fr: 'A · Bordeaux', en: 'A · Burgundy' } },
      { key: 'b', name: { fr: 'B · Ivoire & or', en: 'B · Ivory & gold' } },
      { key: 'c', name: { fr: 'C · Colonne', en: 'C · Column' } },
      { key: 'a-rouge', name: { fr: 'A · Bordeaux, habit rouge', en: 'A · Burgundy, red suit' } },
      { key: 'b-rouge', name: { fr: 'B · Ivoire & or, habit rouge', en: 'B · Ivory & gold, red suit' } },
      { key: 'c-rouge', name: { fr: 'C · Colonne, habit rouge', en: 'C · Column, red suit' } },
    ],
  },
];

export const TXT = {
  fr: { kicker: 'Calendrier 2027', title: 'Propositions de calendrier', intro: 'Toutes les propositions du calendrier 2027 « Notre année d’exemption », pour choisir le modèle à imprimer. Chacune existe en français et en anglais, au format A3.', view: 'Voir en grand', pdf: 'PDF A3', preview: 'Aperçu', note: 'Page provisoire : elle sera retirée une fois le calendrier choisi.' },
  en: { kicker: '2027 calendar', title: 'Calendar proposals', intro: 'All the proposals for the 2027 calendar “Our Year of Exemption”, to choose the design to print. Each one exists in French and in English, in A3 format.', view: 'View full size', pdf: 'A3 PDF', preview: 'Preview', note: 'Temporary page: it will be removed once the calendar is chosen.' },
};
