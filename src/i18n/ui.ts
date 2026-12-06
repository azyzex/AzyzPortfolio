/**
 * Every piece of interface text on the site, per language. Content (projects,
 * bio, course…) lives in src/data/portfolio.ts, with French overrides in
 * content.fr.ts.
 *
 * `fr` is typed as `UiStrings` (the shape of `en`), so adding a string to `en`
 * without translating it is a type error, not a silent English leftover.
 * Strings that embed a value are small functions.
 */
const en = {
  meta: {
    title: "Mohamed Aziz Guenni | Full-Stack Web & Mobile Developer",
  },
  language: {
    switchLabel: "Language",
    switchTo: (name: string) => `Switch to ${name}`,
  },
  nav: {
    work: "Work",
    about: "About",
    skills: "Skills",
    proof: "Proof",
    contact: "Contact",
    primary: "Primary",
    open: "Open navigation",
    close: "Close navigation",
    backToTop: "Back to top",
  },
  common: {
    resume: "Resume",
    close: "Close",
    soon: (label: string) => `${label} soon`,
    screenshot: (title: string) => `${title} screenshot`,
    technologies: (title: string) => `${title} technologies`,
  },
  hero: {
    greeting: "Hi, I'm Aziz.",
    intro: "I design and build web, mobile, and AI products that feel clear, useful, and easy to trust.",
    viewWork: "View work",
    actions: "Primary actions",
    scrollCue: "Scroll to work",
  },
  about: {
    title: "I care about the shape of useful things.",
    description:
      "A little product thinking, a little engineering grit, and a lot of attention to how people actually use software.",
    noteKicker: "currently",
    noteText: "doing master's",
  },
  skills: {
    title: "Tech & tools I use.",
    description:
      "The languages, frameworks, and tools I reach for across web, mobile, AI, and connected systems.",
    stack: "Technology stack",
  },
  projects: {
    title: "Selected work, shaped like product stories.",
    description: "A few selected products, shown large and up close — the work I'm most proud of.",
    viewGithub: "View GitHub",
    seeAll: (count: number) => `See all ${count} projects`,
    openInArchive: (title: string) => `${title} — open in the projects page`,
    addScreenshot: "Add screenshot",
  },
  course: {
    alsoOn: (platform: string) => `Also on ${platform}`,
    titleStart: "I teach it,",
    titleEm: "too.",
    covers: "What the course covers",
    cta: "Check out the course",
    coverLabel: (title: string, platform: string) => `${title} on ${platform}`,
  },
  proof: {
    title: "Proof that travels lightly.",
    description:
      "A quiet stream of verified work and kind words, drifting across the page without taking over.",
    certificates: "Certificates carousel",
    recommendations: "Recommendations carousel",
    certificateAlt: (title: string) => `${title} certificate`,
    viewCertificate: (title: string) => `View ${title} certificate`,
    addCertificate: "Add certificate file",
    profilePhoto: (name: string) => `${name} profile`,
    quotePending: "Quote pending: add the exact recommendation text before publishing.",
  },
  contact: {
    kicker: "Like what you see?",
    titleStart: "Let’s build something",
    titleEm: "clear and useful.",
    emailMe: "Email me",
    subject: "Portfolio inquiry",
    chooseEyebrow: "Choose how to reach me",
    chooseTitle: "Send Aziz a message",
    chooseText: "Write a note right here, or open the conversation in your own inbox.",
    writeMessage: "Write a message",
    back: "Back",
    formEyebrow: "Write your message",
    formTitle: "Tell me about your idea",
    success: "Thanks — your message is on its way. I’ll get back to you soon.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    message: "Message",
    messagePlaceholder: "What can I help you build?",
    sending: "Sending…",
    send: "Send message",
    consentStart: "By sending this, you agree I can use these details to reply. See the",
    consentLink: "privacy notice",
    error: "Something went wrong. Please try an inbox option instead.",
  },
  footer: {
    privacy: "Privacy",
  },
  archive: {
    back: "Back to home",
    kicker: "The full archive",
    titleStart: "Everything I've",
    titleEm: "built.",
    intro: (count: number) =>
      `${count} projects — web platforms, mobile apps, AI tools, real-time systems, developer tooling, and connected hardware. Open any card for the full story.`,
    viewDetails: (title: string) => `${title} — view details`,
    readStory: "Read the story",
    whatIDid: "What I did",
    builtWith: "Built with",
    madeWith: "Made together with",
    withPeople: (names: string) => `With ${names}`,
    linkedinOf: (name: string) => `${name} on LinkedIn`,
    image: "Image",
    video: "Video",
    media: "Media",
    previous: "Previous",
    next: "Next",
    videoLabel: (title: string) => `${title} video`,
    olderStart: "Older coursework lives on",
  },
  footnotes: {
    cardLabel: (count: number) => `Read the footnotes: ${count} smaller projects`,
    cardKicker: (count: number) => `Footnotes · ${count}`,
    cardTitle: "The small stuff that didn't make the grid.",
    more: (count: number) => `+${count} more`,
    cta: "Read the footnotes",
    dialogKicker: "Footnotes",
    dialogTitle: "The small stuff.",
    dialogLead:
      "Course labs, a hackathon prototype and a few experiments. Too small, too basic or too unfinished to sit with the projects above, but a lot of the learning happened here.",
  },
};

export type UiStrings = typeof en;

const fr: UiStrings = {
  meta: {
    title: "Mohamed Aziz Guenni | Développeur Full-Stack Web & Mobile",
  },
  language: {
    switchLabel: "Langue",
    switchTo: (name) => `Passer en ${name}`,
  },
  nav: {
    work: "Projets",
    about: "À propos",
    skills: "Compétences",
    proof: "Références",
    contact: "Contact",
    primary: "Navigation principale",
    open: "Ouvrir la navigation",
    close: "Fermer la navigation",
    backToTop: "Retour en haut",
  },
  common: {
    resume: "CV",
    close: "Fermer",
    soon: (label) => `${label} bientôt`,
    screenshot: (title) => `Capture d'écran de ${title}`,
    technologies: (title) => `Technologies de ${title}`,
  },
  hero: {
    greeting: "Salut, moi c'est Aziz.",
    intro:
      "Je conçois et développe des produits web, mobiles et IA clairs, utiles et dignes de confiance.",
    viewWork: "Voir mes projets",
    actions: "Actions principales",
    scrollCue: "Aller aux projets",
  },
  about: {
    title: "Ce qui m'importe, c'est la forme des choses utiles.",
    description:
      "Un peu de réflexion produit, beaucoup de rigueur technique, et une vraie attention à la façon dont les gens utilisent un logiciel.",
    noteKicker: "en ce moment",
    noteText: "en master",
  },
  skills: {
    title: "Les technos et outils que j'utilise.",
    description:
      "Les langages, frameworks et outils vers lesquels je me tourne pour le web, le mobile, l'IA et les systèmes connectés.",
    stack: "Stack technique",
  },
  projects: {
    title: "Une sélection de projets, racontés comme des produits.",
    description:
      "Quelques projets choisis, montrés en grand et de près — ceux dont je suis le plus fier.",
    viewGithub: "Voir GitHub",
    seeAll: (count) => `Voir les ${count} projets`,
    openInArchive: (title) => `${title} — ouvrir dans la page des projets`,
    addScreenshot: "Ajouter une capture",
  },
  course: {
    alsoOn: (platform) => `Aussi sur ${platform}`,
    titleStart: "Je l'enseigne",
    titleEm: "aussi.",
    covers: "Contenu du cours",
    cta: "Découvrir le cours",
    coverLabel: (title, platform) => `${title} sur ${platform}`,
  },
  proof: {
    title: "Des preuves, en toute légèreté.",
    description:
      "Un défilé discret de certifications et de mots bienveillants, qui traverse la page sans prendre toute la place.",
    certificates: "Carrousel des certifications",
    recommendations: "Carrousel des recommandations",
    certificateAlt: (title) => `Certificat ${title}`,
    viewCertificate: (title) => `Voir le certificat ${title}`,
    addCertificate: "Ajouter le fichier du certificat",
    profilePhoto: (name) => `Photo de profil de ${name}`,
    quotePending: "Citation à venir : ajouter le texte exact de la recommandation avant publication.",
  },
  contact: {
    kicker: "Ce que vous voyez vous plaît ?",
    titleStart: "Construisons quelque chose de",
    titleEm: "clair et utile.",
    emailMe: "M'écrire",
    subject: "Prise de contact via le portfolio",
    chooseEyebrow: "Choisissez comment me joindre",
    chooseTitle: "Envoyer un message à Aziz",
    chooseText: "Écrivez un mot ici même, ou ouvrez la conversation dans votre propre messagerie.",
    writeMessage: "Écrire un message",
    back: "Retour",
    formEyebrow: "Votre message",
    formTitle: "Parlez-moi de votre idée",
    success: "Merci — votre message est en route. Je vous réponds très vite.",
    name: "Nom",
    namePlaceholder: "Votre nom",
    email: "E-mail",
    emailPlaceholder: "vous@exemple.com",
    message: "Message",
    messagePlaceholder: "Que puis-je vous aider à construire ?",
    sending: "Envoi…",
    send: "Envoyer le message",
    consentStart:
      "En envoyant ce message, vous acceptez que j'utilise ces informations pour vous répondre. Voir la",
    consentLink: "politique de confidentialité",
    error: "Une erreur s'est produite. Essayez plutôt de passer par votre messagerie.",
  },
  footer: {
    privacy: "Confidentialité",
  },
  archive: {
    back: "Retour à l'accueil",
    kicker: "Toutes les réalisations",
    titleStart: "Tout ce que j'ai",
    titleEm: "construit.",
    intro: (count) =>
      `${count} projets — plateformes web, applications mobiles, outils IA, systèmes temps réel, outils pour développeurs et objets connectés. Ouvrez une carte pour découvrir toute l'histoire.`,
    viewDetails: (title) => `${title} — voir les détails`,
    readStory: "Lire l'histoire",
    whatIDid: "Mon rôle",
    builtWith: "Réalisé avec",
    madeWith: "Fait à plusieurs, avec",
    withPeople: (names) => `Avec ${names}`,
    linkedinOf: (name) => `${name} sur LinkedIn`,
    image: "Image",
    video: "Vidéo",
    media: "Médias",
    previous: "Précédent",
    next: "Suivant",
    videoLabel: (title) => `Vidéo de ${title}`,
    olderStart: "Les anciens travaux de cours sont sur",
  },
  footnotes: {
    cardLabel: (count) => `Lire les notes : ${count} petits projets`,
    cardKicker: (count) => `Notes · ${count}`,
    cardTitle: "Les petits projets restés hors de la grille.",
    more: (count) => `+${count} autres`,
    cta: "Lire les notes",
    dialogKicker: "Notes de bas de page",
    dialogTitle: "Les petits projets.",
    dialogLead:
      "Des travaux pratiques, un prototype de hackathon et quelques expériences. Trop petits, trop simples ou pas assez aboutis pour figurer avec les projets ci-dessus, mais c'est souvent là que j'ai le plus appris.",
  },
};

export const ui = { en, fr } as const;
