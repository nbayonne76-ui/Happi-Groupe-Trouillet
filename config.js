window.CONFIG = {

  /* ─── IDENTITÉ CLIENT ─── */
  client: {
    name:    "Groupe Trouillet",
    initials:"GT",
    tagline: "Carrosserie industrielle · 90M€ · 14 agences · 4 usines · France entière",
    colors: {
      primary:   "#0C2340",   /* navy Trouillet        */
      secondary: "#F47920",   /* orange signature      */
      accent:    "#E85C1A"    /* orange action foncé   */
    }
  },

  /* ─── SLIDE 1 — COVER ─── */
  cover: {
    headline:  "H'appi pour Groupe Trouillet",
    sub:       "Automatiser l'assistance flottes, les pièces détachées et le suivi chantier sans toucher à votre SI existant",
    chips: [
      { label: "🚨 Assistance urgente 24h/24"         },
      { label: "🔧 Pièces détachées en self-service"  },
      { label: "🏭 Suivi de commande véhicule"        },
      { label: "🔗 Intégration SI existant"           }
    ],
    presenter: "Nicolas Bayonne",
    role:      "Fondateur H'appi",
    contact:   "nbayonne76@gmail.com · contact@happi-bot.com",
    date:      "Mars 2026"
  },

  /* ─── SLIDE 2 — PROBLÈME ─── */
  problems: [
    {
      icon:  "🚨",
      title: "Pannes et urgences flottes traitées manuellement",
      desc:  "Vos clients (Chronopost, FM Logistic, Carrefour, Eiffage) ont des flottes de plusieurs centaines de véhicules. Chaque panne, chaque incident carrosserie génère un appel vers votre réseau d'agences. Sans canal structuré 24h/24, vos coordinateurs passent l'essentiel de leur temps sur du triage, au détriment de la réactivité terrain."
    },
    {
      icon:  "🔧",
      title: "6 500 références pièces sans accès client autonome",
      desc:  "Vos clients doivent appeler ou envoyer un email pour vérifier la disponibilité d'une pièce, connaître le délai de livraison (24-48h) ou identifier la bonne référence. Sans self-service, chaque demande mobilise un interlocuteur interne pour une information qui pourrait être fournie en quelques secondes."
    },
    {
      icon:  "🏭",
      title: "Suivi de fabrication opaque pour les clients",
      desc:  "Vous produisez 2 500 à 3 500 véhicules par an sur 4 sites de production. Vos clients n'ont aucune visibilité autonome sur l'avancement de leur commande, les jalons de fabrication ou la date de livraison. Chaque mise à jour passe par un appel ou un email, créant une charge chronique sur vos équipes commerciales."
    }
  ],

  /* ─── SLIDE 3 — SOLUTION ─── */
  features: [
    {
      icon:  "🚨",
      title: "Bot assistance urgente : déclaration et routage 24h/24",
      desc:  "Le client signale l'incident via le bot (identification flotte, localisation, nature de la panne). Le bot route automatiquement vers l'agence Trouillet la plus proche et génère un dossier d'intervention pré-rempli. Réactivité maximale, zéro appel à gérer pour le triage initial.",
      tag:   "En production"
    },
    {
      icon:  "🔧",
      title: "Catalogue pièces détachées en self-service",
      desc:  "6 500 références accessibles en langage naturel : vérification de disponibilité, délai de livraison 24-48h, identification par description ou numéro de série. Le bot connecté à votre stock en temps réel réduit de 70% les appels entrants sur la gestion des pièces.",
      tag:   "En production"
    },
    {
      icon:  "📊",
      title: "Suivi de commande et planification entretien",
      desc:  "Vos clients suivent l'avancement de fabrication de leur véhicule en temps réel et planifient leurs entretiens préventifs directement via le bot, avec affectation automatique à l'agence la plus proche. Vue consolidée des demandes pour vos équipes SAV sur les 14 agences.",
      tag:   "Phase 2"
    }
  ],

  /* ─── SLIDE 4 — DÉMO CHATBOT ─── */
  chatbot: {
    name:    "Bot H'appi · Groupe Trouillet",
    welcome: "Bonjour et bienvenue chez Groupe Trouillet. 🚛\nJe suis votre assistant digital. Comment puis-je vous aider ?",
    steps: {
      start: {
        opts: [
          ["🚨 Déclarer une panne ou incident",      "panne"],
          ["🔧 Pièces détachées",                    "pieces"],
          ["🏭 Suivi de commande véhicule",           "commande"],
          ["🗓️ Planifier un entretien",              "entretien"],
          ["📍 Trouver une agence",                   "agence"]
        ]
      },

      /* ── PANNE ── */
      panne: {
        fan: "🚨 Déclarer une panne ou incident",
        bot: "Je prends en charge votre déclaration en urgence. Quel est le type d'incident ?",
        opts: [
          ["⚙️ Panne mécanique / moteur",           "panne_mecanique"],
          ["🚛 Incident carrosserie",                 "panne_carrosserie"],
          ["💡 Autre problème technique",             "panne_autre"],
          ["← Retour",                                "start"]
        ]
      },
      panne_mecanique: {
        fan: "⚙️ Panne mécanique",
        bot: "Votre incident est pris en charge en urgence. Indiquez-moi votre immatriculation, votre localisation et une description rapide de la panne. L'agence Trouillet la plus proche est alertée immédiatement — un technicien vous rappelle sous 30 minutes.",
        opts: [["← Retour", "start"]]
      },
      panne_carrosserie: {
        fan: "🚛 Incident carrosserie",
        bot: "Dossier d'incident carrosserie ouvert. Indiquez-moi le numéro de flotte ou d'immatriculation, la localisation du véhicule et la nature des dégâts. Notre équipe carrosserie la plus proche est notifiée et vous recontacte sous 1 heure.",
        opts: [["← Retour", "start"]]
      },
      panne_autre: {
        fan: "💡 Autre problème technique",
        bot: "Décrivez-moi le problème et indiquez l'immatriculation du véhicule concerné. Je route votre demande vers le bon interlocuteur technique et vous confirme la prise en charge sous 15 minutes.",
        opts: [["← Retour", "start"]]
      },

      /* ── PIÈCES ── */
      pieces: {
        fan: "🔧 Pièces détachées",
        bot: "Je consulte notre catalogue de 6 500 références. Que souhaitez-vous faire ?",
        opts: [
          ["🔍 Trouver une pièce par description",   "pieces_recherche"],
          ["📋 Vérifier disponibilité / délai",       "pieces_dispo"],
          ["📦 Passer une commande",                  "pieces_commande"],
          ["← Retour",                                "start"]
        ]
      },
      pieces_recherche: {
        fan: "🔍 Trouver une pièce",
        bot: "Décrivez-moi la pièce (type de véhicule, organe concerné, référence constructeur si connue) — je l'identifie dans notre catalogue et vous transmets la fiche technique complète.",
        opts: [["← Retour", "start"]]
      },
      pieces_dispo: {
        fan: "📋 Disponibilité et délai",
        bot: "Indiquez-moi la référence pièce (format TR-XXXXX) et l'agence ou le site de livraison souhaité. Je vous confirme la disponibilité en stock et le délai exact — livraison sous 24 à 48h sur tout le territoire.",
        opts: [["← Retour", "start"]]
      },
      pieces_commande: {
        fan: "📦 Passer une commande",
        bot: "Je prépare votre bon de commande. Indiquez-moi la référence, la quantité souhaitée et l'adresse de livraison. Confirmation de commande et numéro de suivi transmis par email sous 2 heures ouvrées.",
        opts: [["← Retour", "start"]]
      },

      /* ── COMMANDE VÉHICULE ── */
      commande: {
        fan: "🏭 Suivi de commande véhicule",
        bot: "Je consulte votre dossier de fabrication. Quel type de véhicule souhaitez-vous suivre ?",
        opts: [
          ["🚚 Carrosserie sur porteur",             "cmd_porteur"],
          ["🚛 Semi-remorque",                        "cmd_semi"],
          ["🔧 Véhicule en maintenance",              "cmd_maintenance"],
          ["← Retour",                                "start"]
        ]
      },
      cmd_porteur: {
        fan: "🚚 Carrosserie sur porteur",
        bot: "Je consulte l'avancement de votre commande sur nos sites de production. Indiquez-moi votre numéro de commande (format TRK-XXXXX) — je vous transmets le jalon de fabrication actuel, le taux d'avancement et la date de livraison prévisionnelle.",
        opts: [["← Retour", "start"]]
      },
      cmd_semi: {
        fan: "🚛 Semi-remorque",
        bot: "Je recherche votre dossier semi-remorque. Indiquez votre référence commande — avancement de fabrication, contrôle qualité et date de livraison estimée vous sont transmis en temps réel.",
        opts: [["← Retour", "start"]]
      },
      cmd_maintenance: {
        fan: "🔧 Véhicule en maintenance",
        bot: "Je consulte le statut de votre véhicule en atelier. Indiquez l'immatriculation ou le numéro de dossier — état de l'intervention, pièces commandées et date de restitution estimée vous sont transmis immédiatement.",
        opts: [["← Retour", "start"]]
      },

      /* ── ENTRETIEN ── */
      entretien: {
        fan: "🗓️ Planifier un entretien",
        bot: "Quel type d'entretien souhaitez-vous planifier ?",
        opts: [
          ["📋 Entretien préventif planifié",        "entretien_preventif"],
          ["🛡️ Entretien sous garantie",             "entretien_garantie"],
          ["🚗 Contrôle technique / réglementaire",  "entretien_controle"],
          ["← Retour",                                "start"]
        ]
      },
      entretien_preventif: {
        fan: "📋 Entretien préventif",
        bot: "Je planifie votre entretien préventif sur l'agence Trouillet de votre choix. Indiquez-moi la région souhaitée, le type de véhicule et vos disponibilités — je vous propose un créneau et confirme le rendez-vous sous 24h.",
        opts: [["← Retour", "start"]]
      },
      entretien_garantie: {
        fan: "🛡️ Entretien sous garantie",
        bot: "Votre carrosserie Trouillet est garantie 1 an. Décrivez-moi le défaut constaté et indiquez le numéro de série du véhicule — j'ouvre votre dossier garantie et planifie l'intervention dans l'agence la plus proche.",
        opts: [["← Retour", "start"]]
      },
      entretien_controle: {
        fan: "🚗 Contrôle réglementaire",
        bot: "Je planifie votre visite de contrôle réglementaire. Indiquez-moi la région, le type de véhicule et l'échéance souhaitée — notre réseau de 14 agences vous propose le créneau le plus proche.",
        opts: [["← Retour", "start"]]
      },

      /* ── AGENCE ── */
      agence: {
        fan: "📍 Trouver une agence",
        bot: "Groupe Trouillet dispose de 14 agences de service sur toute la France. Dans quelle région cherchez-vous ?",
        opts: [
          ["🗺️ Nord / Île-de-France",               "agence_nord"],
          ["🗺️ Ouest / Bretagne",                   "agence_ouest"],
          ["🗺️ Centre / Sud",                        "agence_sud"],
          ["← Retour",                                "start"]
        ]
      },
      agence_nord: {
        fan: "🗺️ Nord / Île-de-France",
        bot: "Plusieurs agences Trouillet couvrent le nord et l'Île-de-France. Je vous transmets les coordonnées, horaires d'ouverture et spécialités de l'agence la plus proche de votre localisation — indiquez-moi votre département.",
        opts: [["← Retour", "start"]]
      },
      agence_ouest: {
        fan: "🗺️ Ouest / Bretagne",
        bot: "Nos sites de Neuville-aux-Bois et Fontenay-le-Comte couvrent le grand Ouest. Indiquez-moi votre département pour l'agence de service la plus proche et ses disponibilités.",
        opts: [["← Retour", "start"]]
      },
      agence_sud: {
        fan: "🗺️ Centre / Sud",
        bot: "Notre réseau couvre également le Centre et le Sud de la France. Indiquez-moi votre département — je vous transmets l'agence la plus proche avec ses horaires et son équipe dédiée.",
        opts: [["← Retour", "start"]]
      }
    }
  },

  /* ─── SLIDE 5 — TÉMOIGNAGE CLIENT ─── */
  testimonial: {
    show: true,
    client: {
      name:     "Mobilier de France",
      initials: "MF",
      sector:   "Ameublement · Distribution multi-magasins · SAV & traçabilité terrain"
    },
    built: [
      { icon: "🤖", title: "Bot SAV & accompagnement client",      desc: "Triage automatique des incidents, suivi en temps réel, interface vocale — même logique que l'assistance flotte Trouillet" },
      { icon: "📱", title: "Application mobile de traçabilité",    desc: "Suivi terrain des interventions et livraisons sur réseau multi-sites — en production" }
    ],
    quote:   "Olivier Bouteiller peut témoigner directement de la qualité de notre travail et de la valeur concrète apportée à Mobilier de France.",
    contact: "Olivier Bouteiller · Référence client Mobilier de France",
    note:    "Coordonnées LinkedIn et téléphone disponibles sur demande"
  },

  /* ─── SLIDE 6 — CONTACT ─── */
  cta: {
    title:    "Prochaine étape",
    subtitle: "30 minutes pour une démo live sur vos cas d'usage : assistance urgente, pièces détachées, suivi de commande",
    chips: [
      "📅 Démo sur vos données réelles",
      "🔗 Intégration SI / ERP existant",
      "📋 Référence client terrain disponible",
      "🚀 Déploiement en 4 semaines"
    ],
    contact: {
      name:   "Nicolas Bayonne",
      role:   "Fondateur H'appi",
      email:  "nbayonne76@gmail.com",
      email2: "contact@happi-bot.com",
      site:   "happi-bot.com"
    }
  }

};
