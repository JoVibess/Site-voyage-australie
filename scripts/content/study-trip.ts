import type { Page, ParcoursBlock, SiteSetting } from '../../src/payload-types'

const rich = (...paragraphs: string[]) => ({ root: {
  type: 'root', format: '' as const, indent: 0, version: 1, direction: 'ltr' as const,
  children: paragraphs.map(text => ({ type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', children: [
    { type: 'text', text, format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
  ] })),
} })

const text = (heading: string, ...paragraphs: string[]): NonNullable<Page['layout']>[number] => ({
  blockType: 'richText', heading, content: rich(...paragraphs),
})

const linkedText = (heading: string, paragraph: string, label: string, url: string): NonNullable<Page['layout']>[number] => {
  const content = rich(paragraph)
  return { blockType: 'richText', heading, content: { ...content, root: { ...content.root, children: [
    ...content.root.children,
    { type: 'paragraph', format: '', indent: 0, version: 1, direction: 'ltr', children: [
      { type: 'link', version: 3, format: '', indent: 0, direction: 'ltr', fields: { linkType: 'custom', url, newTab: false }, children: [
        { type: 'text', text: label, format: 0, detail: 0, mode: 'normal', style: '', version: 1 },
      ] },
    ] },
  ] } } }
}

// Editorial summaries of the supplied research notes, in their original order.
// These are learning objectives and proposed visits, not confirmed bookings.
export const studyTripSteps: ParcoursBlock['steps'] = [
  {
    title: 'Sydney Opera House',
    description: rich('Découvrir comment l’eau de mer peut participer au refroidissement d’un bâtiment emblématique. Nous souhaitons comprendre le rôle des échangeurs thermiques, la circulation des fluides et les enjeux de régulation et de maintenance.'),
    information: 'Sydney · Refroidissement par eau de mer · Visite technique à confirmer',
  },
  {
    title: 'Barangaroo — centrale de froid urbain',
    description: rich('Changer d’échelle et étudier la production de froid pour un quartier. Cette étape vise à comprendre la distribution d’eau glacée en circuit fermé, les échanges avec l’eau de mer et le pilotage énergétique d’une installation centralisée.'),
    information: 'Barangaroo · Réseau de froid · Accès à solliciter auprès de CleanPeak Energy',
  },
  {
    title: 'Sydney Water — l’eau recyclée',
    description: rich('Au Purified Recycled Water Discovery Centre, découvrir les principes de purification de l’eau : ultrafiltration, osmose inverse et traitements de désinfection. L’objectif est de relier les procédés hydrauliques aux enjeux de préservation de la ressource.'),
    information: 'Région de Sydney · Traitement de l’eau · Accueil du groupe à confirmer',
  },
  {
    title: 'Sydney Desalination Plant',
    description: rich('Comprendre le parcours de l’eau de mer jusqu’à sa potabilisation : prétraitement, osmose inverse, reminéralisation et désinfection. Nous souhaitons aborder le pompage, les membranes et la consommation énergétique du dessalement.'),
    information: 'Kurnell · Dessalement · Demande de visite pédagogique à organiser',
  },
  {
    title: 'Sustainable Buildings Research Centre',
    description: rich('Explorer les liens entre recherche et bâtiment durable à l’Université de Wollongong. Architecture passive, ventilation naturelle, production solaire et gestion de l’eau constituent les axes de découverte envisagés pour cette étape.'),
    information: 'Wollongong · Bâtiment durable · Conditions d’accueil à vérifier auprès du SBRC',
  },
  {
    title: 'Mount Piper Power Station',
    description: rich('Étudier la chaîne de production d’électricité d’une centrale thermique et le rôle des turbines à vapeur et des circuits de refroidissement. Cette visite permettrait également d’échanger sur l’efficacité des installations et les enjeux de la transition énergétique.'),
    information: 'Près de Lithgow · Production d’électricité · Réservation et accès à confirmer',
  },
  {
    title: 'One Central Park',
    description: rich('Observer un projet urbain qui associe architecture, végétalisation et gestion des ressources. Nous souhaitons approfondir les principes de trigénération, de réutilisation de l’eau et de gestion technique des bâtiments, sous réserve d’accès aux équipements.'),
    information: 'Chippendale · Énergie et bâtiment intelligent · Accès technique à solliciter',
  },
  {
    title: 'Warragamba Dam',
    description: rich('Prendre du recul sur l’approvisionnement en eau à l’échelle d’un territoire. Le barrage offre une piste d’étude pour comprendre le stockage, la surveillance des niveaux, la régulation des débits et le fonctionnement des grands réseaux hydrauliques.'),
    information: 'Warragamba · Ressource en eau · Programme pédagogique à préciser',
  },
  {
    title: 'Daikin Australia',
    description: rich('Échanger avec des professionnels de la climatisation et des pompes à chaleur sur les solutions adaptées au climat australien. Les systèmes à débit de réfrigérant variable, la régulation et l’évolution des fluides frigorigènes seront au cœur des questions préparées par le groupe.'),
    information: 'Chipping Norton · Génie climatique et froid · Visite professionnelle à solliciter',
  },
  {
    title: 'ActronAir',
    description: rich('Découvrir l’approche d’un fabricant australien de systèmes de climatisation. Nous souhaitons comprendre les choix de conception, les étapes d’assemblage et le contrôle par zones, puis comparer ces pratiques avec les solutions étudiées en BTS FED.'),
    information: 'Marsden Park · Conception et fabrication CVC · Accueil à confirmer',
  },
  {
    title: 'TAFE NSW — campus d’Ultimo',
    description: rich('Rencontrer un établissement australien de formation professionnelle et découvrir ses ateliers techniques. Cette dernière piste de visite vise un échange sur les métiers de la climatisation, de la réfrigération et de l’électrotechnique, ainsi que sur les parcours de formation.'),
    information: 'Ultimo · Formation et échanges · Rencontre pédagogique à organiser',
  },
]

export function studyTripPages(image: number | null): Array<Pick<Page, 'title' | 'slug' | 'hero' | 'layout' | 'seo'>> {
  return [
    {
      title: 'Accueil', slug: 'accueil',
      hero: { textPosition: 'left', eyebrow: 'Voyage d’études · Australie 2027', heading: 'Un voyage pour apprendre autrement', description: 'Du 9 au 23 octobre 2027, sept étudiants en BTS FED et deux enseignants de la MFR à Cranves-Sales partiront à la découverte des pratiques techniques australiennes.', image, linkLabel: 'Découvrir le voyage', linkUrl: '/le-voyage' },
      layout: [
        text('De Cranves-Sales à Sydney', 'Un projet collectif pour donner une autre dimension à notre formation. Pendant ce voyage d’études, nous souhaitons mettre en relation les connaissances acquises en cours avec les installations, les méthodes et les savoir-faire rencontrés sur le terrain.', 'Chauffage, ventilation, climatisation, pompes à chaleur, réfrigération : les domaines du BTS Fluides, Énergies, Domotique seront notre fil conducteur.'),
        ...(image ? [{ blockType: 'imageText' as const, image, position: 'right' as const, eyebrow: 'Comprendre sur le terrain', heading: 'L’énergie et l’eau comme fil conducteur', content: rich('Autour de Sydney, notre programme envisagé croise génie climatique, production d’énergie, traitement de l’eau et bâtiment durable. Chaque rencontre sera l’occasion d’observer une installation et de poser des questions sur son fonctionnement, sa régulation et sa maintenance.', 'Nous souhaitons également échanger en anglais avec des techniciens, des ingénieurs et des étudiants australiens.') }] : []),
        { blockType: 'parcours', eyebrow: 'Premières pistes de visite', heading: 'Un aperçu du parcours', introduction: 'Trois premières étapes parmi les onze sites repérés. Les visites, leur ordre et leurs dates restent à confirmer avec les organismes d’accueil.', steps: studyTripSteps.slice(0, 3) },
        linkedText('Onze étapes pour élargir nos horizons', 'De l’Opéra de Sydney aux ateliers de formation de TAFE NSW, découvrez les sites envisagés et les questions techniques qui guideront notre exploration.', 'Voir le parcours complet →', '/le-voyage'),
        linkedText('Sept étudiants, deux enseignants, un projet commun', 'Nous préparons ensemble les visites, les échanges et les restitutions de ce voyage. Une aventure collective pour apprendre, gagner en autonomie et découvrir d’autres pratiques professionnelles.', 'Rencontrer l’équipe →', '/notre-equipe'),
      ],
      seo: { title: 'Australie 2027 — Voyage d’études BTS FED', description: 'Sept étudiants et deux enseignants de Cranves-Sales préparent un voyage d’études autour de Sydney du 9 au 23 octobre 2027 : énergie, eau et génie climatique.' },
    },
    {
      title: 'Le voyage', slug: 'le-voyage',
      hero: { textPosition: 'left', eyebrow: 'Du 9 au 23 octobre 2027', heading: 'Explorer, comprendre, échanger', description: 'Un voyage d’études dans la région de Sydney pour relier notre formation en BTS FED aux applications concrètes du génie climatique, de l’énergie et de l’eau.', image, linkLabel: 'Explorer le parcours', linkUrl: '#contenu' },
      layout: [
        text('Un programme en construction', 'Notre groupe de sept étudiants et deux enseignants accompagnateurs prépare onze pistes de visites autour de Sydney, avec des déplacements envisagés vers Wollongong, Lithgow et Warragamba.', 'Le parcours ci-dessous reprend nos sites de recherche dans l’ordre de préparation. Il ne constitue pas encore un calendrier de visites : les disponibilités, les accès, les durées et les éventuels tarifs doivent être confirmés auprès de chaque organisme.'),
        { blockType: 'parcours', eyebrow: 'Les onze étapes envisagées', heading: 'Notre parcours technique', introduction: 'Suivez les installations, entreprises et lieux de formation que nous souhaitons découvrir. Chaque étape relie un site à un objectif pédagogique du BTS FED.', steps: studyTripSteps },
        text('Observer les systèmes, comprendre les choix', 'Pour chaque visite, nous souhaitons identifier les équipements, suivre les circuits de fluides et comprendre les principes de fonctionnement. La régulation, la performance énergétique et la maintenance seront des sujets d’échange privilégiés.', 'Les présentations techniques et les échanges en anglais nous aideront à comparer les pratiques australiennes avec les connaissances acquises pendant notre formation.'),
        text('Préparer des visites utiles et responsables', 'Le format souhaité associe une découverte des installations, une présentation adaptée à notre niveau et un temps de questions avec un technicien ou un ingénieur.', 'Nous sommes flexibles sur l’organisation et nous nous engageons à respecter les consignes de sécurité, de confidentialité et de prise de photographies communiquées par chaque site.'),
        linkedText('Vous pouvez accueillir notre groupe ?', 'Nous recherchons des interlocuteurs pour organiser les rencontres entre le 9 et le 23 octobre 2027. Une visite d’installation, une présentation technique ou un échange avec une équipe peut enrichir notre projet.', 'Préparer une prise de contact →', '/nous-contacter'),
      ],
      seo: { title: 'Le voyage et les 11 étapes — Australie 2027', description: 'Découvrez les onze visites envisagées autour de Sydney pour le voyage d’études BTS FED : refroidissement, eau, énergie, bâtiments et formation.' },
    },
    {
      title: 'L’équipe', slug: 'notre-equipe',
      hero: { textPosition: 'left', eyebrow: 'MFR · Cranves-Sales, France', heading: 'Une équipe, la même envie d’apprendre', description: 'Sept étudiants en BTS Fluides, Énergies, Domotique et deux enseignants accompagnateurs réunis autour d’un voyage d’études en Australie.', image, linkLabel: 'Découvrir le groupe', linkUrl: '#contenu' },
      layout: [
        text('Notre formation : le BTS FED', 'Le BTS Fluides, Énergies, Domotique est un diplôme technique de l’enseignement supérieur préparé en deux ans. Notre formation aborde notamment le chauffage, la ventilation, la climatisation, les pompes à chaleur et la réfrigération.', 'Ce voyage doit nous permettre de confronter nos connaissances aux réalités du terrain et de découvrir les pratiques professionnelles australiennes.'),
        text('Les sept étudiants', 'Alice · Lucas · Emma · Hugo · Léa · Noah · Manon', 'Sept regards pour observer les installations, préparer les questions techniques et partager les découvertes du voyage. La préparation des visites et les échanges en anglais font partie de cette démarche collective.', 'Présentation provisoire : ces prénoms sont fictifs et seront remplacés par ceux des participants.'),
        text('Les deux enseignants accompagnateurs', 'Camille et Thomas accompagnent le groupe dans la préparation pédagogique du séjour et l’exploitation des visites au retour.', 'Leur rôle est de faciliter les liens entre les installations observées, les échanges avec les professionnels et les compétences travaillées en BTS FED.', 'Présentation provisoire : les prénoms des enseignants sont fictifs.'),
        text('Apprendre ensemble, partager au retour', 'Nous souhaitons revenir avec une meilleure compréhension des systèmes techniques, de nouveaux repères professionnels et davantage d’aisance dans les échanges en anglais.', 'Les observations et les informations recueillies, dans le respect des consignes des sites visités, serviront de support à nos restitutions pédagogiques.'),
        linkedText('Rencontrons-nous en Australie', 'Votre entreprise, votre site ou votre établissement de formation pourrait enrichir notre parcours. Nous souhaitons échanger avec les professionnels et les étudiants qui font vivre ces métiers au quotidien.', 'Nous contacter →', '/nous-contacter'),
      ],
      seo: { title: 'L’équipe — Voyage d’études Australie 2027', description: 'Sept étudiants en BTS FED et deux enseignants de la MFR à Cranves-Sales préparent un voyage d’études techniques en Australie.' },
    },
    {
      title: 'Nous contacter', slug: 'nous-contacter',
      hero: { textPosition: 'left', eyebrow: 'Entreprises · Sites techniques · Établissements', heading: 'Construisons les prochaines rencontres', description: 'Vous souhaitez accueillir notre groupe, proposer une présentation technique ou échanger sur le projet ? Découvrez le format de visite que nous préparons.', image, linkLabel: 'Les informations utiles', linkUrl: '#contenu' },
      layout: [
        text('Notre demande en quelques mots', 'Nous préparons un voyage d’études dans la région de Sydney entre le 9 et le 23 octobre 2027, pour sept étudiants en BTS FED et deux enseignants accompagnateurs de la MFR à Cranves-Sales, en France.', 'Nous recherchons des visites et des échanges en anglais, adaptés à une formation technique supérieure de deux ans, autour du chauffage, du refroidissement, de la réfrigération, de l’hydraulique et des bâtiments économes en énergie.'),
        text('Les informations qui nous aideront', 'Disponibilités : quelles dates et quels créneaux permettraient d’accueillir notre groupe entre le 9 et le 23 octobre 2027 ?', 'Durée : combien de temps prévoir pour la visite et, le cas échéant, pour une présentation technique ? Cette présentation est-elle comprise dans la durée totale ?', 'Organisation : quels équipements pourraient être présentés et serait-il possible d’échanger avec un technicien ou un ingénieur ?', 'Conditions d’accueil : quelles consignes, quels équipements de protection, quelles règles de confidentialité et de photographie devons-nous anticiper ? Merci également de préciser les éventuels frais.'),
        text('Notre contact — coordonnées provisoires', 'Coordination du voyage Australie 2027 · MFR BTS · Cranves-Sales, France', 'Adresse e-mail de démonstration : voyage.australie@example.org', 'Cette adresse est fictive et ne permet pas de joindre le groupe. Elle sera remplacée par les coordonnées de l’équipe organisatrice avant la diffusion du site.'),
        text('Un format à construire avec vous', 'Nous sommes flexibles quant à l’organisation des visites. Une présentation de vos installations, un échange technique ou une rencontre pédagogique peuvent être adaptés à vos disponibilités.', 'Nous nous engageons à respecter les règles d’accueil, de sécurité et de confidentialité de chaque organisme.'),
      ],
      seo: { title: 'Nous contacter — Voyage d’études Australie 2027', description: 'Accueillir les neuf participants du voyage BTS FED autour de Sydney, du 9 au 23 octobre 2027 : demande de visite et informations pratiques.' },
    },
  ]
}

export const studyTripSettings: Partial<SiteSetting> = {
  name: 'Cap Australie',
  navigation: [
    { label: 'Accueil', href: '/' }, { label: 'Le voyage', href: '/le-voyage' },
    { label: 'L’équipe', href: '/notre-equipe' }, { label: 'Nous contacter', href: '/nous-contacter' },
  ],
  tagline: 'Apprendre ici. Explorer ailleurs.',
  footerText: 'Voyage d’études BTS Fluides, Énergies, Domotique de la MFR à Cranves-Sales. Sept étudiants et deux enseignants dans la région de Sydney, du 9 au 23 octobre 2027. Programme de visites en préparation.',
  footerMenus: [{ title: 'Le projet', links: [
    { label: 'Accueil', href: '/' }, { label: 'Le voyage', href: '/le-voyage' },
    { label: 'L’équipe', href: '/notre-equipe' }, { label: 'Nous contacter', href: '/nous-contacter' },
  ] }],
  footerContactTitle: 'Coordonnées de démonstration',
  email: 'voyage.australie@example.org',
  footerAddress: 'MFR BTS · Cranves-Sales, France\nAdresse e-mail fictive à remplacer avant diffusion.',
  footerCopyright: '© {year} {site} · Voyage d’études BTS FED',
}
