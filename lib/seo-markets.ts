export type MarketLocale = "en" | "fr";

export type ServiceKey = "saas-building" | "mvp-development" | "vitrine-websites";

type ServiceInfo = {
  key: ServiceKey;
  title: Record<MarketLocale, string>;
  seoTitle: Record<MarketLocale, string>;
  description: Record<MarketLocale, string>;
};

type MarketCity = {
  slug: string;
  name: string;
  country: "fr" | "us";
};

type CityFaq = {
  q: string;
  a: string;
};

type CitySeoLocaleBlock = {
  localAngle: string;
  proofLine: string;
  faq: CityFaq[];
};

type CitySeoContent = Partial<Record<MarketLocale, CitySeoLocaleBlock>>;

type ServiceSnippet = {
  title: string;
  body: string;
};

export const MARKET_SERVICES: ServiceInfo[] = [
  {
    key: "saas-building",
    title: {
      en: "SaaS Building",
      fr: "Creation SaaS",
    },
    seoTitle: {
      en: "SaaS Development",
      fr: "Developpement SaaS",
    },
    description: {
      en: "We build secure and scalable SaaS products with clear business outcomes.",
      fr: "Nous construisons des produits SaaS securises et evolutifs avec des resultats metier clairs.",
    },
  },
  {
    key: "mvp-development",
    title: {
      en: "MVP Building",
      fr: "Creation de MVP",
    },
    seoTitle: {
      en: "MVP Development",
      fr: "Developpement MVP",
    },
    description: {
      en: "Launch your MVP fast, validate traction early, then scale the right architecture.",
      fr: "Lancez votre MVP rapidement, validez la traction tot, puis faites evoluer la bonne architecture.",
    },
  },
  {
    key: "vitrine-websites",
    title: {
      en: "Vitrine Websites",
      fr: "Sites vitrines",
    },
    seoTitle: {
      en: "Vitrine Website Development",
      fr: "Creation de site vitrine",
    },
    description: {
      en: "We craft high-converting business websites designed for speed, trust, and lead generation.",
      fr: "Nous realisons des sites business performants, rapides et concus pour la conversion.",
    },
  },
];

export const MARKET_CITIES: MarketCity[] = [
  { slug: "paris", name: "Paris", country: "fr" },
  { slug: "marseille", name: "Marseille", country: "fr" },
  { slug: "lyon", name: "Lyon", country: "fr" },
  { slug: "toulouse", name: "Toulouse", country: "fr" },
  { slug: "nice", name: "Nice", country: "fr" },
  { slug: "nantes", name: "Nantes", country: "fr" },
  { slug: "strasbourg", name: "Strasbourg", country: "fr" },
  { slug: "montpellier", name: "Montpellier", country: "fr" },
  { slug: "bordeaux", name: "Bordeaux", country: "fr" },
  { slug: "lille", name: "Lille", country: "fr" },
  { slug: "rennes", name: "Rennes", country: "fr" },
  { slug: "reims", name: "Reims", country: "fr" },
  { slug: "lehavre", name: "Le Havre", country: "fr" },
  { slug: "saintetienne", name: "Saint-Etienne", country: "fr" },
  { slug: "grenoble", name: "Grenoble", country: "fr" },
  { slug: "new-york", name: "New York", country: "us" },
  { slug: "los-angeles", name: "Los Angeles", country: "us" },
  { slug: "chicago", name: "Chicago", country: "us" },
  { slug: "houston", name: "Houston", country: "us" },
  { slug: "phoenix", name: "Phoenix", country: "us" },
  { slug: "philadelphia", name: "Philadelphia", country: "us" },
  { slug: "san-antonio", name: "San Antonio", country: "us" },
  { slug: "san-diego", name: "San Diego", country: "us" },
  { slug: "dallas", name: "Dallas", country: "us" },
  { slug: "san-jose", name: "San Jose", country: "us" },
  { slug: "austin", name: "Austin", country: "us" },
  { slug: "jacksonville", name: "Jacksonville", country: "us" },
  { slug: "san-francisco", name: "San Francisco", country: "us" },
  { slug: "seattle", name: "Seattle", country: "us" },
  { slug: "boston", name: "Boston", country: "us" },
  { slug: "miami", name: "Miami", country: "us" },
];

export const STRATEGIC_CITY_SEO: Partial<Record<string, CitySeoContent>> = {
  paris: {
    en: {
      localAngle: "Paris teams move fast but expect enterprise rigor. We structure delivery for speed, governance, and board-level clarity.",
      proofLine: "Best fit for B2B SaaS, automation-heavy operations, and product teams scaling under compliance constraints.",
      faq: [
        {
          q: "Do you support French and English product teams in Paris?",
          a: "Yes. We run bilingual collaboration and deliver technical outputs ready for both local and international stakeholders.",
        },
        {
          q: "Can you ship an MVP quickly in Paris?",
          a: "Yes. Our MVP tracks are designed for fast validation with production-safe architecture from day one.",
        },
      ],
    },
    fr: {
      localAngle: "A Paris, les equipes veulent aller vite sans perdre en rigueur. Notre execution concilie velocite produit et gouvernance.",
      proofLine: "Ideal pour SaaS B2B, automatisation des operations et equipes produit en croissance.",
      faq: [
        {
          q: "Travaillez-vous avec des equipes francaises et internationales a Paris ?",
          a: "Oui. Nous operons en mode bilingue et livrons des supports techniques exploitables des deux cotes.",
        },
        {
          q: "Pouvez-vous livrer un MVP rapidement a Paris ?",
          a: "Oui. Nos tracks MVP sont concus pour valider vite, avec une base technique solide des la premiere version.",
        },
      ],
    },
  },
  lyon: {
    en: {
      localAngle: "Lyon combines industrial depth and strong software teams. We connect product execution with operational reality.",
      proofLine: "Strong results for manufacturing, logistics, and workflow-heavy B2B platforms.",
      faq: [
        {
          q: "Can you modernize legacy workflows in Lyon-based companies?",
          a: "Yes. We redesign processes incrementally so teams gain value quickly without major operational disruption.",
        },
        {
          q: "Do you handle both product and automation scopes?",
          a: "Yes. We combine software product delivery with practical automation layers when they improve ROI.",
        },
      ],
    },
    fr: {
      localAngle: "Lyon combine un tissu industriel fort et des equipes tech solides. Nous relions execution produit et terrain operationnel.",
      proofLine: "Tres pertinent pour industrie, logistique et plateformes B2B avec process complexes.",
      faq: [
        {
          q: "Pouvez-vous moderniser des workflows existants a Lyon ?",
          a: "Oui. Nous modernisons par etapes pour produire de la valeur rapidement sans bloquer l'operationnel.",
        },
        {
          q: "Vous couvrez produit et automatisation ?",
          a: "Oui. Nous combinons build produit et automatisation pratique quand cela augmente clairement le ROI.",
        },
      ],
    },
  },
  marseille: {
    en: {
      localAngle: "Marseille organizations often need robust digital execution with clear ownership and fast feedback loops.",
      proofLine: "Well suited for service businesses, marketplaces, and operations dashboards.",
      faq: [
        {
          q: "Can you improve an existing web platform in Marseille?",
          a: "Yes. We audit, prioritize high-impact fixes, and ship improvements in short sprints.",
        },
        {
          q: "Do you work with small and mid-size teams?",
          a: "Yes. We adapt scope and cadence to startup, SMB, and scale-up contexts.",
        },
      ],
    },
    fr: {
      localAngle: "A Marseille, beaucoup d'equipes ont besoin d'une execution digitale robuste avec des responsabilites claires.",
      proofLine: "Approche efficace pour business de services, marketplaces et dashboards operationnels.",
      faq: [
        {
          q: "Pouvez-vous ameliorer une plateforme web existante a Marseille ?",
          a: "Oui. Nous auditons, priorisons les gains rapides puis livrons par sprints courts.",
        },
        {
          q: "Travaillez-vous avec petites et moyennes equipes ?",
          a: "Oui. Nous adaptons le cadrage au contexte startup, PME et scale-up.",
        },
      ],
    },
  },
  toulouse: {
    en: {
      localAngle: "Toulouse teams value technical precision and reliable delivery. We align software execution with business milestones.",
      proofLine: "Great fit for regulated environments, high-quality engineering, and long-term product roadmaps.",
      faq: [
        {
          q: "Can you work with regulated sectors in Toulouse?",
          a: "Yes. We design with traceability, auditability, and maintainability from the beginning.",
        },
        {
          q: "Do you support roadmap-based product delivery?",
          a: "Yes. We structure sprints around measurable business milestones and user outcomes.",
        },
      ],
    },
    fr: {
      localAngle: "A Toulouse, la precision technique et la fiabilite comptent beaucoup. Nous alignons execution logicielle et jalons business.",
      proofLine: "Bon fit pour secteurs reglementes, engineering exigeant et roadmap produit long terme.",
      faq: [
        {
          q: "Pouvez-vous intervenir sur des contextes reglementes a Toulouse ?",
          a: "Oui. Nous integrons tracabilite, auditabilite et maintenabilite des le debut.",
        },
        {
          q: "Proposez-vous un suivi par roadmap produit ?",
          a: "Oui. Les sprints sont cadres autour de jalons business et d'impacts utilisateurs mesurables.",
        },
      ],
    },
  },
  lille: {
    en: {
      localAngle: "Lille is a strong hub for digital commerce and operations. We help teams ship practical systems that scale.",
      proofLine: "Ideal for e-commerce platforms, B2B portals, and internal tooling modernization.",
      faq: [
        {
          q: "Can you optimize conversion and backend operations together?",
          a: "Yes. We treat product UX and operational efficiency as one system.",
        },
        {
          q: "Do you work with existing stacks in Lille companies?",
          a: "Yes. We integrate with your current stack and improve progressively.",
        },
      ],
    },
    fr: {
      localAngle: "Lille est un hub fort pour commerce digital et operations. Nous aidons a livrer des systemes concrets qui passent a l'echelle.",
      proofLine: "Ideal pour plateformes e-commerce, portails B2B et modernisation d'outillage interne.",
      faq: [
        {
          q: "Pouvez-vous optimiser conversion et back-office en meme temps ?",
          a: "Oui. Nous traitons UX produit et efficacite operationnelle comme un seul systeme.",
        },
        {
          q: "Travaillez-vous sur des stacks deja en place ?",
          a: "Oui. Nous nous integrons a votre stack et faisons evoluer sans rupture brutale.",
        },
      ],
    },
  },
  "new-york": {
    en: {
      localAngle: "New York teams need speed, clarity, and execution under pressure. We deliver fast while keeping architecture sane.",
      proofLine: "Strong for venture-backed products, automation programs, and growth-stage platform teams.",
      faq: [
        {
          q: "Can you accelerate product launch timelines in New York?",
          a: "Yes. We run focused delivery tracks that reduce time-to-market without sacrificing quality.",
        },
        {
          q: "Do you support cross-functional US teams?",
          a: "Yes. We collaborate with product, engineering, and operations in a single execution loop.",
        },
      ],
    },
    fr: {
      localAngle: "A New York, les equipes attendent vitesse, clarte et execution sous pression. Nous livrons vite avec une architecture solide.",
      proofLine: "Approche adaptee aux produits financees, programmes d'automatisation et equipes en croissance rapide.",
      faq: [
        {
          q: "Pouvez-vous accelerer les lancements produit a New York ?",
          a: "Oui. Nous operons en tracks de delivery resserres pour reduire le time-to-market sans sacrifier la qualite.",
        },
        {
          q: "Travaillez-vous avec des equipes US pluridisciplinaires ?",
          a: "Oui. Nous synchronisons produit, engineering et operations dans une meme boucle d'execution.",
        },
      ],
    },
  },
  "los-angeles": {
    en: {
      localAngle: "Los Angeles companies need polished customer experiences with strong technical foundations behind the scenes.",
      proofLine: "Great fit for consumer-facing platforms, marketplaces, and media-adjacent products.",
      faq: [
        {
          q: "Can you build both UX polish and reliable backend systems?",
          a: "Yes. We balance frontend quality with backend reliability from the first iteration.",
        },
        {
          q: "Do you handle MVP to scale transitions?",
          a: "Yes. We design MVPs to evolve cleanly into scalable production platforms.",
        },
      ],
    },
    fr: {
      localAngle: "A Los Angeles, il faut une experience client soignee avec une base technique robuste en coulisses.",
      proofLine: "Pertinent pour plateformes orientees clients, marketplaces et produits lies aux medias.",
      faq: [
        {
          q: "Pouvez-vous gerer UX premium et fiabilite backend ?",
          a: "Oui. Nous equilibrons qualite front et robustesse backend des la premiere iteration.",
        },
        {
          q: "Accompagnez-vous la transition MVP vers scale ?",
          a: "Oui. Nos MVP sont penses pour evoluer proprement vers la production a grande echelle.",
        },
      ],
    },
  },
  chicago: {
    en: {
      localAngle: "Chicago teams often prioritize operational efficiency and measurable impact. We ship systems that improve execution quality.",
      proofLine: "Strong for B2B operations, internal tooling, and workflow automation programs.",
      faq: [
        {
          q: "Can you modernize fragmented operations workflows?",
          a: "Yes. We unify tools and automate repetitive operations while preserving team control.",
        },
        {
          q: "How do you prove ROI on Chicago projects?",
          a: "We define KPI baselines upfront and track measurable gains sprint by sprint.",
        },
      ],
    },
    fr: {
      localAngle: "A Chicago, les equipes priorisent souvent l'efficacite operationnelle et l'impact mesurable. Nous livrons des systemes utiles et concrets.",
      proofLine: "Tres adapte aux operations B2B, outillage interne et automatisation de process.",
      faq: [
        {
          q: "Pouvez-vous moderniser des workflows operationnels fragmentes ?",
          a: "Oui. Nous unifions les outils et automatisons le repetitif tout en gardant le controle metier.",
        },
        {
          q: "Comment mesurer le ROI des projets a Chicago ?",
          a: "Nous posons des baselines KPI au depart puis suivons les gains reellement obtenus sprint apres sprint.",
        },
      ],
    },
  },
  miami: {
    en: {
      localAngle: "Miami businesses move quickly and need agile digital execution with clear business visibility.",
      proofLine: "Great fit for service businesses, growth teams, and automation-first operations.",
      faq: [
        {
          q: "Can you deliver fast iterations for Miami growth teams?",
          a: "Yes. We run rapid cycles with clear milestones and continuous stakeholder feedback.",
        },
        {
          q: "Do you support automation-heavy business models?",
          a: "Yes. Automation is integrated where it reduces cycle time and improves quality.",
        },
      ],
    },
    fr: {
      localAngle: "A Miami, les entreprises avancent vite et ont besoin d'une execution digitale agile et lisible pour le business.",
      proofLine: "Approche ideale pour business de services, equipes growth et operations tres automatisees.",
      faq: [
        {
          q: "Pouvez-vous livrer des iterations rapides pour des equipes growth a Miami ?",
          a: "Oui. Nous operons en cycles rapides avec jalons clairs et feedback continu des parties prenantes.",
        },
        {
          q: "Integrez-vous l'automatisation dans des business models intensifs ?",
          a: "Oui. L'automatisation est ajoutee la ou elle reduit les delais et augmente la qualite.",
        },
      ],
    },
  },
  "san-francisco": {
    en: {
      localAngle: "San Francisco product teams expect high velocity and technical excellence. We bring structured execution to ambitious roadmaps.",
      proofLine: "Best for SaaS platforms, AI-driven features, and startup-to-scale transition phases.",
      faq: [
        {
          q: "Can you collaborate with product-led engineering teams in SF?",
          a: "Yes. We integrate directly into product discovery and delivery workflows.",
        },
        {
          q: "Do you build AI features with production constraints?",
          a: "Yes. We prioritize reliability, observability, and governance from the first release.",
        },
      ],
    },
    fr: {
      localAngle: "A San Francisco, les equipes produit attendent vitesse et excellence technique. Nous apportons un cadre d'execution robuste.",
      proofLine: "Ideal pour plateformes SaaS, features IA et transitions startup vers scale-up.",
      faq: [
        {
          q: "Pouvez-vous collaborer avec des equipes engineering tres produit a SF ?",
          a: "Oui. Nous nous integrons aux workflows discovery et delivery sans friction.",
        },
        {
          q: "Construisez-vous des features IA avec contraintes de prod ?",
          a: "Oui. Nous priorisons fiabilite, observabilite et gouvernance des la premiere release.",
        },
      ],
    },
  },
  nantes: {
    en: {
      localAngle: "Nantes teams often balance product ambition with operational pragmatism. We help structure delivery so execution stays predictable.",
      proofLine: "Strong fit for SaaS workflows, internal platforms, and automation-first operations.",
      faq: [
        {
          q: "Can you support product modernization in Nantes?",
          a: "Yes. We modernize incrementally and prioritize high-impact improvements first.",
        },
        {
          q: "Do you build MVPs and production versions?",
          a: "Yes. We design MVPs that evolve cleanly into scalable production systems.",
        },
      ],
    },
    fr: {
      localAngle: "A Nantes, les equipes doivent concilier ambition produit et pragmatisme operationnel. Nous cadrons l'execution pour rester previsibles.",
      proofLine: "Tres adapte aux workflows SaaS, plateformes internes et operations automatisees.",
      faq: [
        {
          q: "Pouvez-vous accompagner une modernisation produit a Nantes ?",
          a: "Oui. Nous modernisons par etapes en priorisant les gains les plus utiles.",
        },
        {
          q: "Construisez-vous MVP puis version production ?",
          a: "Oui. Nos MVP sont penses pour evoluer proprement vers des systemes scalables.",
        },
      ],
    },
  },
  bordeaux: {
    en: {
      localAngle: "Bordeaux companies need elegant customer journeys backed by robust software execution. We combine both in one delivery track.",
      proofLine: "Effective for digital services, B2B interfaces, and process-heavy web platforms.",
      faq: [
        {
          q: "Can you improve both UX and system reliability?",
          a: "Yes. We treat UX quality and technical reliability as one product system.",
        },
        {
          q: "Do you work with existing teams in Bordeaux?",
          a: "Yes. We integrate into existing teams and keep communication tight.",
        },
      ],
    },
    fr: {
      localAngle: "A Bordeaux, les entreprises attendent des parcours clients fluides avec une execution technique solide. Nous combinons les deux.",
      proofLine: "Approche efficace pour services digitaux, interfaces B2B et plateformes web complexes.",
      faq: [
        {
          q: "Pouvez-vous ameliorer UX et fiabilite systeme en meme temps ?",
          a: "Oui. Nous traitons qualite UX et robustesse technique dans une meme logique produit.",
        },
        {
          q: "Travaillez-vous avec des equipes deja en place a Bordeaux ?",
          a: "Oui. Nous nous integrons a l'existant avec une communication resserree.",
        },
      ],
    },
  },
  strasbourg: {
    en: {
      localAngle: "Strasbourg organizations value reliability, compliance awareness, and long-term maintainability. We optimize for all three.",
      proofLine: "Well suited for regulated workflows, public-facing services, and robust SaaS operations.",
      faq: [
        {
          q: "Can you support compliance-sensitive projects in Strasbourg?",
          a: "Yes. We integrate governance and traceability from architecture to delivery.",
        },
        {
          q: "Do you provide maintainable long-term systems?",
          a: "Yes. Our code and architecture decisions prioritize long-term stability.",
        },
      ],
    },
    fr: {
      localAngle: "A Strasbourg, la fiabilite, la conformite et la maintenabilite long terme sont critiques. Nous optimisons ces trois dimensions.",
      proofLine: "Pertinent pour workflows reglementes, services exposes au public et operations SaaS robustes.",
      faq: [
        {
          q: "Pouvez-vous intervenir sur des projets sensibles a la conformite a Strasbourg ?",
          a: "Oui. Nous integrons gouvernance et tracabilite depuis l'architecture jusqu'au delivery.",
        },
        {
          q: "Livrez-vous des systemes maintenables dans la duree ?",
          a: "Oui. Les choix de code et d'architecture privilegient la stabilite long terme.",
        },
      ],
    },
  },
  montpellier: {
    en: {
      localAngle: "Montpellier startups and digital teams need speed with structure. We help turn momentum into stable product delivery.",
      proofLine: "Great for startup MVPs, growth platforms, and automation-backed execution.",
      faq: [
        {
          q: "Can you deliver quickly for startup teams in Montpellier?",
          a: "Yes. We run short, high-focus sprints with measurable milestones.",
        },
        {
          q: "Do you support post-MVP scaling?",
          a: "Yes. We plan architecture early to avoid costly rewrites.",
        },
      ],
    },
    fr: {
      localAngle: "A Montpellier, les startups et equipes digitales veulent de la vitesse avec une methode claire. Nous transformons cette dynamique en delivery stable.",
      proofLine: "Ideal pour MVP startup, plateformes en croissance et execution appuyee par l'automatisation.",
      faq: [
        {
          q: "Pouvez-vous livrer rapidement pour des startups a Montpellier ?",
          a: "Oui. Nous operons en sprints courts avec jalons mesurables.",
        },
        {
          q: "Accompagnez-vous le passage MVP vers scale ?",
          a: "Oui. L'architecture est anticipee tot pour eviter les refontes couteuses.",
        },
      ],
    },
  },
  nice: {
    en: {
      localAngle: "Nice businesses need clean digital products that convert and stay easy to operate. We focus on both growth and execution quality.",
      proofLine: "Strong for service websites, customer portals, and process automation.",
      faq: [
        {
          q: "Can you build conversion-focused web platforms in Nice?",
          a: "Yes. We design for trust, speed, and measurable lead generation.",
        },
        {
          q: "Do you automate repetitive operations?",
          a: "Yes. We automate where it shortens cycles and increases reliability.",
        },
      ],
    },
    fr: {
      localAngle: "A Nice, les entreprises veulent des produits digitaux efficaces, qui convertissent et restent simples a operer. Nous couvrons les deux.",
      proofLine: "Tres adapte aux sites de services, portails clients et automatisation de process.",
      faq: [
        {
          q: "Pouvez-vous concevoir des plateformes web orientees conversion a Nice ?",
          a: "Oui. Nous designons pour la confiance, la vitesse et la generation de leads mesurable.",
        },
        {
          q: "Automatisez-vous les operations repetitives ?",
          a: "Oui. Nous automatisons la ou cela reduit les delais et augmente la fiabilite.",
        },
      ],
    },
  },
  rennes: {
    en: {
      localAngle: "Rennes has a strong tech ecosystem and product culture. We help teams move from ideas to robust delivery quickly.",
      proofLine: "Excellent for SaaS products, automation initiatives, and technical scaling phases.",
      faq: [
        {
          q: "Do you work with tech teams based in Rennes?",
          a: "Yes. We collaborate closely with local product and engineering teams.",
        },
        {
          q: "Can you support both MVP and scaling in Rennes?",
          a: "Yes. We build MVPs and prepare architecture for growth from the start.",
        },
      ],
    },
    fr: {
      localAngle: "Rennes dispose d'un ecosysteme tech fort et d'une vraie culture produit. Nous aidons les equipes a transformer vite les idees en delivery robuste.",
      proofLine: "Ideal pour produits SaaS, initiatives d'automatisation et phases de mise a l'echelle technique.",
      faq: [
        {
          q: "Travaillez-vous avec des equipes tech basees a Rennes ?",
          a: "Oui. Nous collaborons etroitement avec les equipes produit et engineering locales.",
        },
        {
          q: "Pouvez-vous couvrir MVP et scale a Rennes ?",
          a: "Oui. Nous construisons des MVP et preparons l'architecture pour la croissance des le debut.",
        },
      ],
    },
  },
  dallas: {
    en: {
      localAngle: "Dallas teams need execution that balances growth and operational control. We deliver systems that scale without chaos.",
      proofLine: "Best for B2B operations, automation-heavy workflows, and platform modernization.",
      faq: [
        {
          q: "Can you modernize operations platforms in Dallas?",
          a: "Yes. We structure upgrades to deliver value continuously while reducing operational risk.",
        },
        {
          q: "Do you help define measurable KPIs?",
          a: "Yes. KPI baselines and impact tracking are included in delivery planning.",
        },
      ],
    },
    fr: {
      localAngle: "A Dallas, les equipes cherchent une execution qui combine croissance et controle operationnel. Nous livrons des systemes scalables sans chaos.",
      proofLine: "Tres adapte aux operations B2B, workflows automatises et modernisation de plateformes.",
      faq: [
        {
          q: "Pouvez-vous moderniser des plateformes operations a Dallas ?",
          a: "Oui. Nous planifions les evolutions pour produire de la valeur en continu et reduire les risques.",
        },
        {
          q: "Aidez-vous a definir des KPI mesurables ?",
          a: "Oui. Les baselines KPI et le suivi d'impact sont integres au plan de delivery.",
        },
      ],
    },
  },
  seattle: {
    en: {
      localAngle: "Seattle product organizations expect strong engineering standards and measurable outcomes. We align both in delivery.",
      proofLine: "Great for SaaS roadmaps, API-heavy systems, and AI-enabled product workflows.",
      faq: [
        {
          q: "Can you support API-first products in Seattle?",
          a: "Yes. We design and ship API-centric systems with reliability and observability in mind.",
        },
        {
          q: "Do you deliver AI features responsibly?",
          a: "Yes. We include safeguards, evaluation loops, and operational visibility.",
        },
      ],
    },
    fr: {
      localAngle: "A Seattle, les organisations produit attendent un haut niveau d'engineering et des resultats mesurables. Nous alignons les deux.",
      proofLine: "Ideal pour roadmaps SaaS, systemes riches en API et workflows produit augmentes par l'IA.",
      faq: [
        {
          q: "Pouvez-vous accompagner des produits API-first a Seattle ?",
          a: "Oui. Nous concevons des systemes API-centriques fiables et observables.",
        },
        {
          q: "Livrez-vous des features IA de facon responsable ?",
          a: "Oui. Nous incluons garde-fous, boucles d'evaluation et visibilite operationnelle.",
        },
      ],
    },
  },
  boston: {
    en: {
      localAngle: "Boston teams often combine product ambition with high-quality engineering constraints. We deliver with both speed and rigor.",
      proofLine: "Strong fit for SaaS, data-heavy products, and structured innovation programs.",
      faq: [
        {
          q: "Can you support complex product execution in Boston?",
          a: "Yes. We break complexity into focused delivery blocks with clear business outcomes.",
        },
        {
          q: "Do you integrate with existing engineering teams?",
          a: "Yes. We plug into your processes while improving velocity and execution quality.",
        },
      ],
    },
    fr: {
      localAngle: "A Boston, les equipes combinent souvent ambition produit et fortes exigences techniques. Nous livrons avec vitesse et rigueur.",
      proofLine: "Approche adaptee aux SaaS, produits data et programmes d'innovation structures.",
      faq: [
        {
          q: "Pouvez-vous accompagner des executions produit complexes a Boston ?",
          a: "Oui. Nous decomposons la complexite en blocs delivery axes sur l'impact business.",
        },
        {
          q: "Vous integrez-vous aux equipes engineering existantes ?",
          a: "Oui. Nous nous branchons aux process en place tout en augmentant vitesse et qualite.",
        },
      ],
    },
  },
  austin: {
    en: {
      localAngle: "Austin companies scale fast and need delivery systems that keep up. We combine product velocity with technical sustainability.",
      proofLine: "Excellent for startup growth, SaaS expansion, and automation-backed operations.",
      faq: [
        {
          q: "Can you help Austin startups scale software delivery?",
          a: "Yes. We design delivery pipelines and architecture that support rapid growth.",
        },
        {
          q: "Do you work on both product and operations tooling?",
          a: "Yes. We align customer-facing product work and internal tooling improvements.",
        },
      ],
    },
    fr: {
      localAngle: "A Austin, les entreprises grossissent vite et ont besoin d'un systeme de delivery qui suit le rythme. Nous combinons velocite et durabilite technique.",
      proofLine: "Tres pertinent pour croissance startup, expansion SaaS et operations automatisees.",
      faq: [
        {
          q: "Pouvez-vous aider des startups a Austin a scaler leur delivery logiciel ?",
          a: "Oui. Nous cadrons pipeline delivery et architecture pour accompagner la croissance rapide.",
        },
        {
          q: "Intervenez-vous sur produit et outillage operations ?",
          a: "Oui. Nous alignons evolutions produit et ameliorations de l'outillage interne.",
        },
      ],
    },
  },
};

export const SERVICE_CASE_SNIPPETS: Record<ServiceKey, Record<MarketLocale, ServiceSnippet[]>> = {
  "saas-building": {
    en: [
      {
        title: "Usage snapshot: B2B SaaS launch",
        body: "A city-based operations team replaces spreadsheet-heavy workflows with one SaaS surface, reducing reporting cycles from days to hours.",
      },
      {
        title: "Usage snapshot: Multi-role platform",
        body: "A product team ships role-based dashboards for sales, ops, and leadership in one release stream with clear KPI ownership.",
      },
      {
        title: "Usage snapshot: Scalable architecture",
        body: "A startup moves from fragile MVP code to a modular SaaS base that supports fast feature iteration without quality drift.",
      },
    ],
    fr: [
      {
        title: "Exemple local: lancement SaaS B2B",
        body: "Une equipe operations remplace des workflows sur tableurs par une surface SaaS unique et reduit fortement les cycles de reporting.",
      },
      {
        title: "Exemple local: plateforme multi-metiers",
        body: "Une equipe produit livre des dashboards par role (sales, ops, direction) avec des KPI clairs et actionnables.",
      },
      {
        title: "Exemple local: architecture evolutive",
        body: "Une startup passe d'un MVP fragile a une base SaaS modulaire qui accelere les livraisons sans degrader la qualite.",
      },
    ],
  },
  "mvp-development": {
    en: [
      {
        title: "Usage snapshot: MVP to traction",
        body: "A founder ships an MVP in weeks, validates demand with real users, then prioritizes the next releases using conversion signals.",
      },
      {
        title: "Usage snapshot: Fast validation loop",
        body: "A team launches core product flows early, instruments behavior, and iterates based on measurable activation and retention data.",
      },
      {
        title: "Usage snapshot: Investor-ready roadmap",
        body: "An MVP track is structured to produce both market proof and a technical baseline fit for post-funding scaling.",
      },
    ],
    fr: [
      {
        title: "Exemple local: MVP vers traction",
        body: "Un fondateur lance un MVP en quelques semaines, valide la demande avec de vrais utilisateurs, puis priorise selon la conversion.",
      },
      {
        title: "Exemple local: boucle de validation rapide",
        body: "L'equipe lance les parcours coeur tot, instrumente les usages, puis itere sur des signaux d'activation et retention.",
      },
      {
        title: "Exemple local: roadmap investor-ready",
        body: "Le track MVP produit a la fois une preuve marche et une base technique solide pour scaler apres financement.",
      },
    ],
  },
  "vitrine-websites": {
    en: [
      {
        title: "Usage snapshot: Service business website",
        body: "A local company upgrades to a high-trust website that clarifies offer positioning and consistently increases qualified leads.",
      },
      {
        title: "Usage snapshot: Conversion-focused pages",
        body: "Landing pages are redesigned around clear value blocks, proof signals, and contact intent to improve pipeline quality.",
      },
      {
        title: "Usage snapshot: Brand + performance",
        body: "A showcase site is rebuilt to align premium brand perception with fast load times and production-grade technical quality.",
      },
    ],
    fr: [
      {
        title: "Exemple local: site vitrine business",
        body: "Une entreprise locale passe sur un site plus credible qui clarifie l'offre et augmente regulierement les leads qualifies.",
      },
      {
        title: "Exemple local: pages orientees conversion",
        body: "Les pages sont repensees autour de propositions de valeur claires, preuves concretes et intentions de contact.",
      },
      {
        title: "Exemple local: marque + performance",
        body: "Un site vitrine est reconstruit pour aligner image premium, rapidite de chargement et qualite technique en production.",
      },
    ],
  },
};

export function getServiceByKey(key: string) {
  return MARKET_SERVICES.find((s) => s.key === key);
}

export function getCityBySlug(slug: string) {
  return MARKET_CITIES.find((c) => c.slug === slug);
}

export function getNearbyCities(citySlug: string, count: number = 4): MarketCity[] {
  const city = getCityBySlug(citySlug);
  if (!city) return [];

  const sameCountry = MARKET_CITIES.filter((c) => c.country === city.country);
  const idx = sameCountry.findIndex((c) => c.slug === citySlug);
  if (idx < 0) return [];

  const picked: MarketCity[] = [];
  for (let step = 1; picked.length < count && step < sameCountry.length; step++) {
    const right = sameCountry[(idx + step) % sameCountry.length];
    if (right.slug !== citySlug && !picked.some((p) => p.slug === right.slug)) picked.push(right);
    if (picked.length >= count) break;

    const left = sameCountry[(idx - step + sameCountry.length) % sameCountry.length];
    if (left.slug !== citySlug && !picked.some((p) => p.slug === left.slug)) picked.push(left);
  }

  return picked.slice(0, count);
}
