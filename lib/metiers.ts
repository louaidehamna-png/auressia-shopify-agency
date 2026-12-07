export type Metier = {
  slug: string;
  nom: string; // "plombiers"
  singulier: string; // "plombier"
  titre: string; // H1 ligne 2
  intro: string;
  douleurs: { t: string; d: string }[];
  exemple: { client: string; objet: string; message: string };
  faqs: { q: string; a: string }[];
};

export const metiers: Metier[] = [
  {
    slug: "plombier",
    nom: "plombiers",
    singulier: "plombier",
    titre: "Vos devis de plomberie relancés pour vous.",
    intro:
      "Entre deux dépannages et un chantier de salle de bain, relancer un devis passe toujours après. Auressia s'en charge à votre nom, par email, jusqu'à ce que le client réponde.",
    douleurs: [
      { t: "Le client compare trois devis", d: "Celui qui relance au bon moment a souvent l'avantage. Sans relance, votre devis reste au fond de sa boîte mail." },
      { t: "Pas le temps entre deux interventions", d: "Vous êtes sous un évier, pas devant un ordinateur. Les relances partent sans vous." },
      { t: "Les gros chantiers se décident lentement", d: "Une rénovation de salle de bain se réfléchit des semaines. Les relances espacées gardent le contact sans insister." },
    ],
    exemple: {
      client: "Mme Leroy",
      objet: "Rénovation salle de bain",
      message: "Bonjour Mme Leroy, avez-vous pu regarder le devis pour la rénovation de votre salle de bain ? Je reste disponible si vous voulez ajuster quelque chose.",
    },
    faqs: [
      { q: "Ça marche avec mon logiciel de devis de plomberie ?", a: "Oui. Vous gardez votre logiciel. Vous transférez simplement l'email du devis ou déposez le PDF dans Auressia." },
      { q: "Et pour les petits dépannages ?", a: "Vous choisissez quels devis relancer. Beaucoup de plombiers réservent les relances aux devis de chantier, et laissent les petits dépannages de côté." },
    ],
  },
  {
    slug: "electricien",
    nom: "électriciens",
    singulier: "électricien",
    titre: "Vos devis d'électricité relancés pour vous.",
    intro:
      "Mise aux normes, tableau électrique, rénovation complète : vos devis demandent du temps à préparer. Auressia s'assure qu'ils ne restent pas sans réponse.",
    douleurs: [
      { t: "Un devis long à faire, puis plus de nouvelles", d: "Vous passez une heure sur un chiffrage détaillé, et le client ne répond plus. Une relance polie suffit souvent à relancer la discussion." },
      { t: "Le client ne comprend pas tout", d: "Une mise aux normes, c'est technique. La relance invite le client à poser ses questions au lieu de laisser tomber." },
      { t: "Vous êtes sur le chantier toute la journée", d: "Les relances partent automatiquement, à votre nom, pendant que vous travaillez." },
    ],
    exemple: {
      client: "M. Garcia",
      objet: "Remplacement du tableau électrique",
      message: "Bonjour M. Garcia, je reviens vers vous pour le devis de remplacement de votre tableau électrique. Si un point n'est pas clair, je peux vous l'expliquer en deux minutes au téléphone.",
    },
    faqs: [
      { q: "Je peux écrire mes propres messages de relance ?", a: "Oui. Vous partez de modèles prêts à l'emploi et vous les modifiez avec vos mots." },
      { q: "Le client voit que c'est automatique ?", a: "Les relances partent à votre nom, avec le texte que vous avez validé. Elles ressemblent à un message que vous auriez écrit vous-même." },
    ],
  },
  {
    slug: "chauffagiste",
    nom: "chauffagistes",
    singulier: "chauffagiste",
    titre: "Vos devis de chauffage relancés pour vous.",
    intro:
      "Pompe à chaleur, chaudière, climatisation : ce sont des devis importants, que les clients mettent du temps à signer. Auressia garde le contact à votre place.",
    douleurs: [
      { t: "Des montants élevés, des décisions lentes", d: "Le client attend une aide, compare, en parle en famille. Sans relance, il oublie qui lui a fait le meilleur devis." },
      { t: "La saison passe vite", d: "Avant l'hiver ou avant l'été, chaque semaine compte. Les relances évitent que le chantier glisse au mois suivant." },
      { t: "Trop de devis pour tout suivre", d: "Le tableau de bord vous montre en un coup d'œil qui a répondu et qui appeler." },
    ],
    exemple: {
      client: "M. et Mme Petit",
      objet: "Installation pompe à chaleur",
      message: "Bonjour, je me permets de revenir vers vous au sujet du devis pour la pompe à chaleur. Si vous attendez une réponse pour une aide, je peux vous indiquer les documents utiles.",
    },
    faqs: [
      { q: "Et les rappels d'entretien annuel ?", a: "C'est prévu dans une prochaine version : rappeler automatiquement vos clients quand leur entretien approche. Pour l'instant, Auressia relance les devis." },
      { q: "Combien de relances par devis ?", a: "Par défaut trois (J+3, J+7, J+14). Vous pouvez changer le rythme ou le nombre." },
    ],
  },
  {
    slug: "peintre",
    nom: "peintres",
    singulier: "peintre",
    titre: "Vos devis de peinture relancés pour vous.",
    intro:
      "Le client demande plusieurs devis pour repeindre son appartement, puis ne rappelle personne. Auressia relance le vôtre, poliment, au bon moment.",
    douleurs: [
      { t: "Beaucoup de demandes, peu de réponses", d: "Les devis de peinture sont souvent comparés. Être celui qui relance fait la différence." },
      { t: "Le client hésite sur le prix", d: "La relance lui donne une porte d'entrée pour discuter au lieu de partir ailleurs sans rien dire." },
      { t: "Vous préférez peindre que faire de l'administratif", d: "Une fois le devis ajouté, vous n'avez plus rien à faire." },
    ],
    exemple: {
      client: "M. Benali",
      objet: "Peinture appartement 3 pièces",
      message: "Bonjour M. Benali, avez-vous pu regarder le devis pour la peinture de votre appartement ? Je peux adapter les finitions si vous le souhaitez.",
    },
    faqs: [
      { q: "Je dois changer ma façon de faire mes devis ?", a: "Non. Vous continuez exactement comme avant. Auressia s'occupe seulement de ce qui se passe après l'envoi." },
      { q: "Ça s'arrête si le client répond ?", a: "Oui, les relances s'arrêtent dès que le client répond, ou quand vous marquez le devis comme signé ou perdu." },
    ],
  },
  {
    slug: "nettoyage",
    nom: "entreprises de nettoyage",
    singulier: "entreprise de nettoyage",
    titre: "Vos devis de nettoyage relancés pour vous.",
    intro:
      "Contrats de bureaux, copropriétés, fins de chantier : vos devis partent vers des gestionnaires très sollicités. Auressia les relance pour qu'ils ne restent pas en bas de la pile.",
    douleurs: [
      { t: "Des interlocuteurs débordés", d: "Un gestionnaire de copropriété reçoit des dizaines d'emails par jour. Une relance bien placée remet votre devis sous ses yeux." },
      { t: "Des contrats récurrents à la clé", d: "Un contrat d'entretien signé, c'est un revenu chaque mois. Il mérite d'être relancé." },
      { t: "Vos équipes sur le terrain, pas au bureau", d: "Les relances partent automatiquement, même quand personne n'est au bureau." },
    ],
    exemple: {
      client: "Cabinet Azur Gestion",
      objet: "Entretien des parties communes",
      message: "Bonjour, je reviens vers vous concernant notre proposition pour l'entretien des parties communes. Nous pouvons organiser une visite si vous souhaitez ajuster la fréquence.",
    },
    faqs: [
      { q: "Ça marche pour les clients professionnels ?", a: "Oui. Le ton des relances s'adapte : plus formel pour un syndic ou une entreprise, plus simple pour un particulier." },
      { q: "Plusieurs personnes de mon équipe peuvent l'utiliser ?", a: "C'est prévu. Pour le lancement, un compte par entreprise." },
    ],
  },
  {
    slug: "demenageur",
    nom: "déménageurs",
    singulier: "déménageur",
    titre: "Vos devis de déménagement relancés pour vous.",
    intro:
      "Le client demande trois ou quatre devis de déménagement et choisit souvent le premier qui le recontacte. Auressia fait en sorte que ce soit vous.",
    douleurs: [
      { t: "Une décision rapide", d: "Un déménagement se décide en quelques jours. Une relance à J+2 ou J+3 peut tout changer." },
      { t: "Des dates qui se remplissent", d: "La relance peut rappeler au client que la date qu'il souhaite est encore disponible." },
      { t: "Des demandes qui arrivent le soir", d: "Vous traitez les devis quand vous pouvez, les relances suivent toutes seules." },
    ],
    exemple: {
      client: "Mme Martin",
      objet: "Déménagement Nice → Lyon",
      message: "Bonjour Mme Martin, je reviens vers vous pour votre déménagement vers Lyon. La date que vous aviez indiquée est encore disponible chez nous, souhaitez-vous la bloquer ?",
    },
    faqs: [
      { q: "Je peux relancer plus vite que J+3 ?", a: "Oui, le rythme est réglable. Pour un déménagement, une première relance à J+1 ou J+2 est souvent plus adaptée." },
      { q: "Les relances partent de mon adresse ?", a: "Pas de votre boîte mail : elles partent d'une adresse d'envoi d'Auressia, avec le nom de votre entreprise. Votre e-mail et votre téléphone figurent dans chaque relance pour que le client vous réponde directement." },
    ],
  },
  {
    slug: "paysagiste",
    nom: "paysagistes",
    singulier: "paysagiste",
    titre: "Vos devis d'aménagement relancés pour vous.",
    intro:
      "Création de jardin, terrasse, entretien à l'année : vos clients prennent leur temps pour décider. Auressia garde le lien jusqu'à leur réponse.",
    douleurs: [
      { t: "Des projets qui mûrissent longtemps", d: "Un aménagement de jardin se décide parfois en plusieurs semaines. Les relances espacées vous gardent en tête." },
      { t: "Des contrats d'entretien à décrocher", d: "Un contrat à l'année vaut bien quelques relances polies." },
      { t: "Vous êtes dehors toute la journée", d: "Pas besoin de penser aux relances, elles partent seules." },
    ],
    exemple: {
      client: "M. Rossi",
      objet: "Création d'une terrasse bois",
      message: "Bonjour M. Rossi, je me permets de revenir vers vous pour le projet de terrasse. Si vous voulez, je peux repasser pour affiner les dimensions.",
    },
    faqs: [
      { q: "Ça marche pour l'entretien saisonnier ?", a: "Pour l'instant, Auressia relance les devis. Les rappels de saison sont prévus dans une prochaine version." },
      { q: "C'est compliqué à mettre en place ?", a: "Non. Pour les 50 premiers inscrits, l'installation est faite avec vous en 15 minutes en visio." },
    ],
  },
  {
    slug: "freelance",
    nom: "freelances",
    singulier: "freelance",
    titre: "Vos propositions commerciales relancées pour vous.",
    intro:
      "Développeur, graphiste, consultant, photographe : vous envoyez une proposition, et le prospect disparaît. Auressia le relance à votre nom, sans que vous ayez à vous sentir insistant.",
    douleurs: [
      { t: "La gêne de relancer", d: "Beaucoup de freelances n'osent pas relancer. Les messages sont écrits pour rester professionnels et légers." },
      { t: "Le prospect est passé à autre chose", d: "Il n'a pas dit non, il a juste eu d'autres priorités. Une relance au bon moment le fait revenir." },
      { t: "Vous êtes en production pour vos clients", d: "Vous travaillez, les relances tournent en arrière-plan." },
    ],
    exemple: {
      client: "Studio Lumen",
      objet: "Refonte du site internet",
      message: "Bonjour, je reviens vers vous au sujet de la proposition pour la refonte de votre site. Si le calendrier a changé de votre côté, dites-le-moi, on peut adapter.",
    },
    faqs: [
      { q: "Ça marche pour des propositions, pas seulement des devis ?", a: "Oui. Devis, proposition commerciale, estimation : tout document envoyé à un prospect peut être relancé." },
      { q: "Je travaille avec des clients à l'étranger.", a: "Les relances peuvent être écrites dans la langue de votre choix. L'interface est en français pour le lancement." },
    ],
  },
];

export const getMetier = (slug: string) => metiers.find((m) => m.slug === slug);
