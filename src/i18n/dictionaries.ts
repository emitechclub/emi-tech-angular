import type { Locale } from "./config";


const fr = {
  htmlLang: "fr",
  ogLocale: "fr_MA",
  skip: "Aller au contenu",
  soon: "Photo à venir",
  tagline: "Les idées prennent vie.",
  description:
    "EMI Tech, le club tech de l'École Mohammadia d'Ingénieurs à Rabat : apprendre, pratiquer, innover et partager autour du développement, de la cybersécurité et de l'IA.",
  school: "École Mohammadia d'Ingénieurs",

  nav: {
    logo: "EMI Tech, retour en haut",
    label: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    cta: "Nous rejoindre",
    switchLabel: "Switch to English",
    switchText: "EN",
    links: {
      club: "Le club",
      bureau: "Le bureau",
      domaines: "Domaines",
      projets: "Projets",
      evenements: "Programme",
      partenaires: "Partenaires",
      contact: "Contact",
    } as Record<string, string>,
  },

  hero: {
    title: "Les idées prennent vie.",
    words: ["Les", "idées", "prennent"],
    rotating: ["vie.", "forme.", "sens."],
    lead: "Développement, cybersécurité et intelligence artificielle. Apprends et construis des projets en équipe à l’École Mohammadia d’Ingénieurs.",
    join: "Nous rejoindre",
    domains: "Voir les domaines",
  },



  terminalSection: {
    title: "Un défi caché dans le site.",
    before: "Ce terminal répond à quelques commandes. Tape ",
    help: "help",
    middle: " pour commencer, puis lance ",
    ctf: "ctf",
    after: " : le premier flag t'ouvre la porte du club.",
  },

  about: {
    title: "Plus qu'un club, une communauté.",
    p1: "EMI Tech est le nouveau nom du club OMNITECH, dans la continuité de la fusion avec ITAcadEMI. Le club rassemble les passionnés de technologie autour de l'apprentissage, de la pratique et de projets concrets.",
    p2: "Notre ambition : contribuer, à notre échelle, à la transition digitale et à l'avancement technologique du Maroc.",
    lineage: "OMNITECH et ITAcadEMI deviennent EMI Tech",
    verbs: [
      ["Apprendre", "Acquérir des bases solides en programmation, cybersécurité et intelligence artificielle."],
      ["Pratiquer", "Mettre les connaissances en action par des ateliers, des projets et des défis."],
      ["Innover", "Concevoir des projets utiles et encourager l'esprit d'initiative."],
      ["Partager", "Faire vivre une communauté ouverte, entre étudiants et experts du domaine."],
    ],
  },

  bureau: {
    title: "Une équipe, une vision.",
    p1: "Le bureau porte les initiatives d'EMI Tech et fait vivre une communauté où l'on apprend, pratique, innove et partage.",
    p2: "Ensemble, nous préparons des ateliers, des projets et des événements pour rapprocher les étudiants des technologies.",
    link: "Contacter le bureau",
    photoAlt:
      "Les membres du bureau d'EMI Tech, en costume noir, debout sur les marches devant un bâtiment en brique de l'École Mohammadia d'Ingénieurs",
    caption: "Le bureau d'EMI Tech, sur le campus de l'École Mohammadia d'Ingénieurs.",
    portrait: "Portrait de {name}",
  },

  domains: {
    title: "Nos domaines",
    intro: "Choisis un domaine pour découvrir les activités du club.",
    tablist: "Domaines d'EMI Tech",
    items: {
      dev: {
        label: "Développement",
        title: "Construire en équipe",
        text: "Programmation, développement web et conception de solutions numériques. Apprendre en construisant, expérimenter en équipe.",
      },
      cyber: {
        label: "Cybersécurité",
        title: "Comprendre comment ça casse",
        text: "CTF, sécurité offensive et défensive, sensibilisation et pratique dans des environnements de laboratoire contrôlés.",
      },
      ia: {
        label: "Intelligence artificielle",
        title: "Donner du sens aux données",
        text: "Découvrir les données, expérimenter le machine learning et transformer des idées en prototypes intelligents.",
      },
      events: {
        label: "Événements et partage",
        title: "Grandir ensemble",
        text: "Conférences, workshops, rencontres et partage d'expérience entre étudiants, diplômés et professionnels.",
      },
    } as Record<string, { label: string; title: string; text: string }>,
    art: {
      devComment: "// une idée, une équipe, un prototype\n",
      devCode: 'export default function Idee() {\n  return <Projet equipe="EMI Tech" />;\n}',
      cyberScan: "$ ctf\n",
      cyberPorts: "Défi 01 · Décodage\n\n",
      cyberCat: "Retrouve le message caché.\n",
      cyberFlag: "Format attendu  emi{...}",
      iaX: "itérations",
      iaY: "perte",
      eventsLs: "$ ls evenements/\n",
      eventsDirs: "conferences/  workshops/\ncompetitions/  rencontres/",
    },
  },


  events: {
    title: "Le prochain défi vous attend.",
    intro: "Conférences, workshops, compétitions et rencontres autour des technologies.",
    badge: "CTF",
    name: "CTF local et interuniversitaire",
    when: "Saison 2026-2027, dates à annoncer",
    text: "Des challenges conçus pour développer la réflexion, l'esprit d'équipe et les compétences en sécurité informatique.",
    cta: "Essayer un premier défi",
  },


  partners: {
    title: "Faisons grandir les possibles.",
    intro:
      "Les idées prennent une autre dimension lorsqu'elles rencontrent les bonnes personnes. EMI Tech souhaite créer des liens durables avec les entreprises, institutions et acteurs qui soutiennent la formation, l'innovation et la jeunesse.",
    items: [
      ["Événements", "Soutenir nos rencontres", "Accompagner nos conférences, ateliers, compétitions et rendez-vous étudiants."],
      [
        "Formation et mentorat",
        "Transmettre votre expertise",
        "Partager des compétences, proposer du mentorat et rapprocher les étudiants du monde professionnel.",
      ],
      ["Innovation", "Faire émerger des projets", "Contribuer à des initiatives étudiantes, des prototypes et des expériences technologiques."],
    ],
    strip: "Partenaires actuels",
    cta: "Vous représentez une entreprise, une institution ou une organisation ? Échangeons sur un partenariat adapté à vos objectifs.",
    button: "Devenir partenaire",
  },

  join: {
    title: "Ta prochaine idée commence ici.",
    line: "Apprendre. Pratiquer. Innover. Partager.",
    write: "Écrire au club",
    mailSubject: "Je veux rejoindre EMI Tech",
  },

  footer: {
    nav: "Pied de page",
    explore: "Explorer",
    contact: "Contact",
    soonBefore: "Retrouve le club sur le campus de ",
    soonLink: "l’EMI à Rabat",
    soonAfter: ".",
    orgs: "Entreprises et institutions",
    orgsText: "Vous souhaitez soutenir la formation et l'innovation étudiante ?",
    rights: "Tous droits réservés.",
    top: "Retour en haut",
  },

  sponsor: {
    title: "Devenir partenaire",
    intro: "Présentez votre organisation et le soutien que vous proposez au club.",
    draftTitle: "Demande à transmettre",
    draftText: "L’envoi en ligne est indisponible. Téléchargez votre demande et transmettez-la au bureau d’EMI Tech.",
    download: "Télécharger la demande",
    close: "Fermer le formulaire",
    organisation: "Organisation",
    contact: "Nom du contact",
    email: "E-mail",
    phone: "Téléphone (facultatif)",
    support: "Type de soutien",
    options: ["Événements", "Formation et mentorat", "Innovation", "Autre"],
    message: "Message (facultatif)",
    honeypot: "Ne pas remplir",
    sending: "Envoi en cours…",
    submit: "Envoyer la demande",
    cancel: "Annuler",
    sentTitle: "Demande envoyée",
    sentText: "Merci. Le bureau d'EMI Tech vous répond par e-mail dans les meilleurs délais.",
    mailTitle: "Votre e-mail est prêt",
    mailText: "Votre application mail s'est ouverte avec le message prérempli. Envoyez-le pour finaliser la demande.",
    done: "Fermer",
    errInvalid: "Vérifiez l'organisation, le nom du contact et l'adresse e-mail.",
    errServer: "Le formulaire est momentanément indisponible. Réessayez dans quelques minutes.",
    errNetwork: "Connexion impossible. Vérifiez votre réseau et réessayez.",
    mailSubject: "Partenariat avec EMI Tech : {org}",
    summary: {
      organisation: "Organisation",
      contact: "Contact",
      email: "E-mail",
      phone: "Téléphone",
      support: "Soutien envisagé",
    },
  },

  terminal: {
    region: "Terminal interactif EMI Tech",
    input: "Entrer une commande",
    chipsLabel: "Commandes rapides",
    chips: ["help", "domaines", "ctf", "bureau", "rejoindre"],
    bootLs: "ls domaines",
    bootEnd: "Tape help pour voir les commandes, ou touche une commande ci-dessous.",
    flagOk: "Flag valide.",
    welcome: "Bienvenue dans le club. La suite se passe ici :",
    joinLink: "Rejoindre EMI Tech",
    flagBad: "Flag incorrect. Essaie encore, ou tape hint.",
    helpTitle: "Commandes disponibles :",
    helpLines: [
      "  club        qui sommes-nous",
      "  domaines    ce qu'on explore",
      "  bureau      l'équipe",
      "  ctf         un défi à résoudre",
      "  rejoindre   nous rejoindre",
      "  clear       vider l'écran",
    ],
    about1: "EMI Tech, le club tech de l'École Mohammadia d'Ingénieurs, Rabat.",
    about2: "Nouveau nom d'OMNITECH, dans la continuité de la fusion avec ITAcadEMI.",
    dirs: "developpement/  cybersecurite/  intelligence-artificielle/  evenements/",
    domainsLink: "Voir les domaines",
    teamLink: "Rencontrer le bureau",
    joinSection: "Aller à la section Rejoindre",
    ctf1: "Défi 01 : échauffement",
    ctf2: "Décode ce message pour trouver le flag :",
    ctfFormat: "Format attendu : emi{...}. Tape le flag ici. Besoin d'aide ? tape hint.",
    hint1: "Ce message est encodé en base64.",
    hint2: "Dans la console du navigateur (F12) : atob('...'), ou n'importe quel décodeur en ligne.",
    sudo: "Pas de droits root ici. Par contre, tu peux rejoindre le club : tape rejoindre.",
    notFound: "commande introuvable : {cmd}. Tape help.",
  },

  /** Texte alternatif et légende de chaque photo (clé = nom du fichier dans public/images/). */
};

export type Dict = typeof fr;

const en: Dict = {
  htmlLang: "en",
  ogLocale: "en_US",
  skip: "Skip to content",
  soon: "Photo coming soon",
  tagline: "Ideas come to life.",
  description:
    "EMI Tech, the tech club of the Mohammadia School of Engineers in Rabat: learn, practise, innovate and share around development, cybersecurity and AI.",
  school: "Mohammadia School of Engineers",

  nav: {
    logo: "EMI Tech, back to top",
    label: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    cta: "Join us",
    switchLabel: "Passer en français",
    switchText: "FR",
    links: {
      club: "The club",
      bureau: "The board",
      domaines: "Fields",
      projets: "Projects",
      evenements: "Programme",
      partenaires: "Partners",
      contact: "Contact",
    },
  },

  hero: {
    title: "Ideas come to life.",
    words: ["Ideas", "come", "to"],
    rotating: ["life.", "light.", "fruition."],
    lead: "Software development, cybersecurity and artificial intelligence. Learn and build projects together at the Mohammadia School of Engineers.",
    join: "Join us",
    domains: "Explore our fields",
  },



  terminalSection: {
    title: "A challenge hidden in the site.",
    before: "This terminal answers a few commands. Type ",
    help: "help",
    middle: " to start, then run ",
    ctf: "ctf",
    after: ": the first flag opens the club's door.",
  },

  about: {
    title: "More than a club, a community.",
    p1: "EMI Tech is the new name of the OMNITECH club, following its merger with ITAcadEMI. The club brings together technology enthusiasts around learning, practice and real projects.",
    p2: "Our ambition: to contribute, at our scale, to Morocco's digital transition and technological progress.",
    lineage: "OMNITECH and ITAcadEMI become EMI Tech",
    verbs: [
      ["Learn", "Build solid foundations in programming, cybersecurity and artificial intelligence."],
      ["Practise", "Put knowledge into action through workshops, projects and challenges."],
      ["Innovate", "Design useful projects and encourage a spirit of initiative."],
      ["Share", "Keep an open community alive, between students and industry experts."],
    ],
  },

  bureau: {
    title: "One team, one vision.",
    p1: "The board drives EMI Tech's initiatives and keeps alive a community where people learn, practise, innovate and share.",
    p2: "Together, we prepare workshops, projects and events that bring students closer to technology.",
    link: "Contact the board",
    photoAlt:
      "The members of the EMI Tech board, in black suits, standing on the steps in front of a brick building of the Mohammadia School of Engineers",
    caption: "The EMI Tech board, on the campus of the Mohammadia School of Engineers.",
    portrait: "Portrait of {name}",
  },

  domains: {
    title: "Our fields",
    intro: "Pick a field to see what the community explores in it.",
    tablist: "EMI Tech fields",
    items: {
      dev: {
        label: "Development",
        title: "Build as a team",
        text: "Programming, web development and the design of digital solutions. Learn by building, experiment together.",
      },
      cyber: {
        label: "Cybersecurity",
        title: "Understand how things break",
        text: "CTFs, offensive and defensive security, awareness and practice in controlled lab environments.",
      },
      ia: {
        label: "Artificial intelligence",
        title: "Make sense of data",
        text: "Discover data, experiment with machine learning and turn ideas into smart prototypes.",
      },
      events: {
        label: "Events and sharing",
        title: "Grow together",
        text: "Talks, workshops, meetups and shared experience between students, graduates and professionals.",
      },
    },
    art: {
      devComment: "// an idea, a team, a prototype\n",
      devCode: 'export default function Idea() {\n  return <Project team="EMI Tech" />;\n}',
      cyberScan: "$ ctf\n",
      cyberPorts: "Challenge 01 · Decoding\n\n",
      cyberCat: "Find the hidden message.\n",
      cyberFlag: "Expected format  emi{...}",
      iaX: "iterations",
      iaY: "loss",
      eventsLs: "$ ls events/\n",
      eventsDirs: "talks/  workshops/\ncompetitions/  meetups/",
    },
  },


  events: {
    title: "The next challenge awaits you.",
    intro: "Talks, workshops, competitions and meetups around technology.",
    badge: "CTF",
    name: "Local and inter-university CTF",
    when: "2026-2027 season, dates to be announced",
    text: "Challenges designed to build reasoning, teamwork and information security skills.",
    cta: "Try a first challenge",
  },


  partners: {
    title: "Let's grow what's possible.",
    intro:
      "Ideas take on another dimension when they meet the right people. EMI Tech wants to build lasting ties with the companies, institutions and people who support education, innovation and young talent.",
    items: [
      ["Events", "Support our meetups", "Help us run talks, workshops, competitions and student gatherings."],
      [
        "Training and mentoring",
        "Share your expertise",
        "Pass on skills, offer mentoring and bring students closer to the professional world.",
      ],
      ["Innovation", "Help projects emerge", "Contribute to student initiatives, prototypes and technology experiments."],
    ],
    strip: "Current partners",
    cta: "Do you represent a company, an institution or an organisation? Let's talk about a partnership that fits your goals.",
    button: "Become a partner",
  },

  join: {
    title: "Your next idea starts here.",
    line: "Learn. Practise. Innovate. Share.",
    write: "Email the club",
    mailSubject: "I want to join EMI Tech",
  },

  footer: {
    nav: "Footer",
    explore: "Explore",
    contact: "Contact",
    soonBefore: "Find us on the ",
    soonLink: "EMI campus in Rabat",
    soonAfter: ".",
    orgs: "Companies and institutions",
    orgsText: "Would you like to support education and student innovation?",
    rights: "All rights reserved.",
    top: "Back to top",
  },

  sponsor: {
    title: "Become a partner",
    intro: "Introduce your organisation and the support you can offer the club.",
    draftTitle: "Your request is ready",
    draftText: "Online delivery is unavailable. Download your request and share it with the EMI Tech board.",
    download: "Download request",
    close: "Close the form",
    organisation: "Organisation",
    contact: "Contact name",
    email: "Email",
    phone: "Phone (optional)",
    support: "Type of support",
    options: ["Events", "Training and mentoring", "Innovation", "Other"],
    message: "Message (optional)",
    honeypot: "Do not fill in",
    sending: "Sending…",
    submit: "Send the request",
    cancel: "Cancel",
    sentTitle: "Request sent",
    sentText: "Thank you. The EMI Tech board will reply by email as soon as possible.",
    mailTitle: "Your email is ready",
    mailText: "Your mail app opened with the message filled in. Send it to complete the request.",
    done: "Close",
    errInvalid: "Check the organisation, the contact name and the email address.",
    errServer: "The form is temporarily unavailable. Please try again in a few minutes.",
    errNetwork: "Connection failed. Check your network and try again.",
    mailSubject: "Partnership with EMI Tech: {org}",
    summary: {
      organisation: "Organisation",
      contact: "Contact",
      email: "Email",
      phone: "Phone",
      support: "Planned support",
    },
  },

  terminal: {
    region: "EMI Tech interactive terminal",
    input: "Enter a command",
    chipsLabel: "Quick commands",
    chips: ["help", "domains", "ctf", "team", "join"],
    bootLs: "ls domains",
    bootEnd: "Type help to see the commands, or tap a command below.",
    flagOk: "Valid flag.",
    welcome: "Welcome to the club. The rest happens here:",
    joinLink: "Join EMI Tech",
    flagBad: "Wrong flag. Try again, or type hint.",
    helpTitle: "Available commands:",
    helpLines: [
      "  club        who we are",
      "  domains     what we explore",
      "  team        the board",
      "  ctf         a challenge to solve",
      "  join        join us",
      "  clear       clear the screen",
    ],
    about1: "EMI Tech, the tech club of the Mohammadia School of Engineers, Rabat.",
    about2: "New name of OMNITECH, following the merger with ITAcadEMI.",
    dirs: "development/  cybersecurity/  artificial-intelligence/  events/",
    domainsLink: "See the fields",
    teamLink: "Meet the board",
    joinSection: "Go to the Join section",
    ctf1: "Challenge 01: warm-up",
    ctf2: "Decode this message to find the flag:",
    ctfFormat: "Expected format: emi{...}. Type the flag here. Need help? type hint.",
    hint1: "This message is base64-encoded.",
    hint2: "In the browser console (F12): atob('...'), or any online decoder.",
    sudo: "No root access here. You can join the club though: type join.",
    notFound: "command not found: {cmd}. Type help.",
  },

};

export const dictionaries: Record<Locale, Dict> = { fr, en };
