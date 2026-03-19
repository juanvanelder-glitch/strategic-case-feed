import { useState, useCallback, useEffect } from "react";

const SOURCES = {
  consultor: { name: "Consultor", color: "#E63946", accent: "#FF6B6B" },
  echo: { name: "L'Écho", color: "#2A9D8F", accent: "#52D1C2" },
  training_you: { name: "Training You", color: "#E9C46A", accent: "#F4D58D" },
  ft: { name: "Financial Times", color: "#F2CEAE", accent: "#FFE0C2" },
  lesoir: { name: "Le Soir", color: "#7B68EE", accent: "#9D8FFF" },
};

const STEP_LABELS = ["Contexte", "Framework", "Deep Dive", "Brainstorm", "Pitch"];
const STEP_ICONS = ["◉", "△", "◈", "⚡", "→"];

const CASES = [
  {
    id: 1, source: "consultor", category: "M&A / Post-Merger Integration",
    title: "McKinsey restructure sa practice Legaltech après l'acquisition de Neota Logic",
    date: "Mars 2026",

    contexte: {
      body: "McKinsey a acquis Neota Logic, une plateforme d'automatisation juridique no-code, pour renforcer son offre dans le secteur juridique. Le Managing Partner de McKinsey Digital doit décider du modèle d'intégration. Neota Logic réalise ~$25M de CA, 120 employés dont 80 ingénieurs, croissance 35% YoY. Valorisation : ~8x revenue. Les 2 cofondateurs ont un earn-out de 3 ans. McKinsey a un précédent réussi : QuantumBlack (acquis en 2015, >$500M de revenus aujourd'hui, modèle semi-autonome).",
      keyFact: "Neota Logic : $25M CA, 120 FTE, 40+ clients Magic Circle",
      clarifyingQs: [
        { q: "Quel est l'objectif principal de l'acquisition ?", a: "Accélérer la cross-sell de services digitaux aux clients juridiques existants — pas un play technologique pur." },
        { q: "Y a-t-il un deadline pour la décision d'intégration ?", a: "Oui — le board veut un modèle validé d'ici 90 jours. Les clients Neota Logic attendent de la visibilité sur la continuité produit." },
        { q: "Quel est le risque talent principal ?", a: "Les 80 ingénieurs n'ont pas de clause de non-compete. Les benchmarks montrent que 30-40% des ingénieurs quittent dans les 18 mois post-acquisition en consulting." },
        { q: "Les clients existants de Neota Logic sont-ils aussi clients McKinsey ?", a: "Seulement 6 sur 40+ — il y a un énorme potentiel de cross-sell dans les deux sens." },
      ],
    },

    framework: {
      name: "Modèle d'Intégration Post-Acquisition",
      why: "On structure autour de 3 dimensions MECE : le degré d'autonomie opérationnelle, les synergies capturables, et les risques d'exécution. Cela permet de comparer les options d'intégration sur chaque dimension.",
      branches: [
        {
          label: "Degré d'autonomie",
          children: [
            { label: "Gouvernance", detail: "Reporting line, steering committee, droits de veto" },
            { label: "Identité", detail: "Marque préservée vs. absorbée, culture d'équipe" },
            { label: "Opérations", detail: "IT, RH, budgets — séparés ou mutualisés" },
          ],
        },
        {
          label: "Synergies capturables",
          children: [
            { label: "Revenue synergies", detail: "Cross-sell, pricing power, nouveaux marchés" },
            { label: "Cost synergies", detail: "Back-office, infra cloud, fonctions support" },
            { label: "Capability synergies", detail: "Talent sharing, data assets, méthodologies" },
          ],
        },
        {
          label: "Risques d'exécution",
          children: [
            { label: "Rétention talents", detail: "Ingénieurs clés, cofondateurs post-earn-out" },
            { label: "Vélocité produit", detail: "Cycles de release, autonomie R&D" },
            { label: "Conflit culturel", detail: "Startup vs. partnership model" },
          ],
        },
      ],
    },

    deepDive: {
      chosenBucket: "Risques d'exécution",
      whyThisBucket: "Les synergies revenue sont évidentes (34 clients non-partagés = upside clair). Le degré d'autonomie a un précédent (QuantumBlack). Le vrai make-or-break, c'est l'exécution : 60% des intégrations post-acquisition en consulting échouent, et le risque principal est la perte de talents ingénieurs.",
      matchAnalysis: [
        { dimension: "Rétention talents", caseMatch: "80 ingénieurs sans non-compete + benchmark 30-40% de départs en 18 mois = risque de perdre 24-32 ingénieurs. Coût de remplacement estimé : $200K/ingénieur = $4.8-6.4M de destruction de valeur potentielle.", severity: "critique" },
        { dimension: "Vélocité produit", caseMatch: "Neota release des updates toutes les 2 semaines. Le cycle d'approbation McKinsey moyen est de 6-8 semaines. Si on impose les process McKinsey, la vélocité chute de 75% — les clients Magic Circle partiront.", severity: "haut" },
        { dimension: "Conflit culturel", caseMatch: "Salaires ingénieurs Neota : $120-180K + equity. McKinsey consultants au même level : $150-200K + bonus. L'alignement des incentives est faisable mais le mindset (product vs. project) est le vrai friction point.", severity: "moyen" },
      ],
    },

    brainstorm: {
      subProblem: "Comment retenir >85% des ingénieurs Neota Logic dans les 24 premiers mois tout en les intégrant progressivement dans l'écosystème McKinsey ?",
      ideas: [
        { idea: "Retention equity package", detail: "Nouveau plan de vesting sur 3 ans indexé sur les KPIs produit (NPS, adoption, uptime) — pas sur les métriques McKinsey classiques (utilization, billing).", impact: "Fort", feasibility: "Fort" },
        { idea: "Engineering autonomy charter", detail: "Documenter par écrit que les cycles de release, le stack tech, et le recrutement engineering restent sous l'autorité du CTO Neota — zéro approbation McKinsey.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Reverse integration program", detail: "Envoyer 5 consultants McKinsey travailler 6 mois chez Neota (pas l'inverse) pour créer du respect mutuel et identifier les synergies naturelles.", impact: "Moyen", feasibility: "Fort" },
        { idea: "Dual career track", detail: "Créer un 'Technical Fellow' track chez McKinsey (comme Google/Meta) pour les ingénieurs seniors qui ne veulent pas devenir partners.", impact: "Moyen", feasibility: "Moyen" },
        { idea: "Client co-creation pods", detail: "Mixer 2 ingénieurs Neota + 2 consultants McKinsey sur des projets client pour créer du lien organique et montrer la valeur mutuelle.", impact: "Fort", feasibility: "Fort" },
      ],
    },

    elevatorPitch: {
      recommendation: "Intégrer Neota Logic en entité semi-autonome (modèle QuantumBlack) avec un Engineering Autonomy Charter et un retention equity package.",
      arguments: [
        "Le modèle semi-autonome a fait ses preuves avec QuantumBlack : >$500M de revenus, 95% de rétention talents à 3 ans",
        "Le potentiel de cross-sell est massif : 34 clients non-partagés, NPV estimée des synergies revenue : $45M sur 5 ans",
        "Le retention package indexé sur les KPIs produit aligne les incentives sans imposer la culture McKinsey",
      ],
      risks: [
        { risk: "Départ des cofondateurs post-earn-out (année 3)", mitigation: "Négocier un advisory board seat + equity dans les futures acquisitions tech McKinsey" },
        { risk: "Cannibalisation par les concurrents (Deloitte/EY ont des offres legaltech)", mitigation: "Accelerer le time-to-market des 3 pilotes Magic Circle dans les 90 premiers jours" },
        { risk: "Résistance interne des partners McKinsey Legal qui voient Neota comme une menace", mitigation: "Lier le bonus des partners à l'adoption de Neota (% de missions incluant le produit)" },
      ],
      nextSteps: [
        "Semaine 1-2 : Signer l'Engineering Autonomy Charter avec le CTO Neota",
        "Semaine 3-4 : Lancer le retention equity package pour les 80 ingénieurs",
        "Mois 2-3 : Démarrer 3 pilotes co-creation avec des cabinets Magic Circle",
        "Mois 6 : Premier review du steering committee — KPIs : rétention >90%, 3+ missions cross-staffées",
      ],
    },
  },

  {
    id: 2, source: "echo", category: "Procurement / Sustainability",
    title: "Engie accélère la décarbonation de sa supply chain — programme Scope 3",
    date: "Mars 2026",

    contexte: {
      body: "Le CPO d'Engie vous mandate pour structurer un programme de réduction Scope 3 via la fonction procurement. €12Mrd de spend annuel, objectif -30% d'émissions d'ici 2030. Budget transformation : €50M sur 3 ans. La CSRD impose un reporting Scope 3 détaillé dès 2026, et le CBAM impacte les fournisseurs acier/ciment.",
      keyFact: "Scope 3 = 85% de l'empreinte carbone totale d'Engie",
      clarifyingQs: [
        { q: "Quelle est la répartition du spend par catégorie ?", a: "4 catégories = 70% du Scope 3 : équipements industriels (30%), transport (20%), construction (12%), IT (8%). Le reste : 50+ catégories." },
        { q: "Engie mesure-t-il déjà le carbone fournisseur ?", a: "Seulement les 30 top fournisseurs (20% du spend). Le reste via facteurs d'émission sectoriels — très imprécis." },
        { q: "Existe-t-il des alternatives bas-carbone viables ?", a: "En transport : oui (véhicules électriques, biocarburants). En équipements industriels : émergentes (+15-25% de surcoût). En construction : limitées. En IT : matures." },
        { q: "Quel est le pouvoir de négociation d'Engie sur ces catégories ?", a: "Fort en transport et IT (marché compétitif). Moyen en construction. Faible en équipements industriels (oligopole : 3 fournisseurs pour 80% du volume)." },
      ],
    },

    framework: {
      name: "Matrice Impact Carbone × Levier Procurement",
      why: "On croise deux dimensions MECE : l'intensité carbone par catégorie (où agir ?) et le type de levier procurement (comment agir ?). Plus un troisième axe : les enablers nécessaires pour que ça fonctionne.",
      branches: [
        {
          label: "Où agir ? (Priorisation)",
          children: [
            { label: "Intensité carbone / €", detail: "tCO₂ par M€ de spend par catégorie" },
            { label: "Maturité alternatives", detail: "Existe-t-il des fournisseurs bas-carbone viables ?" },
            { label: "Pouvoir de négociation", detail: "Peut-on imposer des critères ou sommes-nous captifs ?" },
          ],
        },
        {
          label: "Comment agir ? (Leviers)",
          children: [
            { label: "Spécification", detail: "Réduire le besoin CO₂ dès le cahier des charges" },
            { label: "Sélection", detail: "Scoring carbone pondéré dans les appels d'offres" },
            { label: "Collaboration", detail: "Co-investir avec fournisseurs dans la transition" },
            { label: "Substitution", detail: "Changer de fournisseur ou de matériau" },
          ],
        },
        {
          label: "Enablers",
          children: [
            { label: "Data & mesure", detail: "Outils de calcul carbone fournisseurs" },
            { label: "Gouvernance", detail: "Carbon price interne, comité arbitrage coût/carbone" },
            { label: "Compétences", detail: "Former les acheteurs, recruter profils sustainability" },
          ],
        },
      ],
    },

    deepDive: {
      chosenBucket: "Où agir ? (Priorisation)",
      whyThisBucket: "Avant de choisir le levier, il faut savoir où concentrer les efforts. Avec 50+ catégories, tout attaquer serait inefficace. L'analyse croisée intensité carbone × pouvoir de négociation × maturité alternatives permet de segmenter le portefeuille en clusters actionnables.",
      matchAnalysis: [
        { dimension: "Transport (20% du Scope 3)", caseMatch: "Alternatives matures (EV, biocarburants), pouvoir de négociation fort, marché compétitif. C'est le quick win évident : switching possible sans surcoût majeur. Impact estimé : -12% du Scope 3 total en 12 mois.", severity: "quick-win" },
        { dimension: "Équipements industriels (30% du Scope 3)", caseMatch: "Plus grosse catégorie mais alternatives émergentes (+15-25%), pouvoir de négociation faible (oligopole de 3 fournisseurs pour 80% du volume). Le levier ici est la collaboration, pas la substitution.", severity: "critique" },
        { dimension: "IT (8% du Scope 3)", caseMatch: "Alternatives matures (cloud vert, hardware reconditionné), pouvoir de négociation fort. Impact unitaire faible mais quick win facile — et bon signal interne pour montrer le momentum.", severity: "quick-win" },
        { dimension: "Construction (12% du Scope 3)", caseMatch: "Alternatives limitées (béton bas-carbone naissant), pouvoir de négociation moyen, projets longs. C'est un bet à 3-5 ans, pas un levier immédiat.", severity: "moyen" },
      ],
    },

    brainstorm: {
      subProblem: "Comment décarboner la catégorie 'équipements industriels' (30% du Scope 3, €3.6Mrd de spend) alors que le marché est un oligopole de 3 fournisseurs et que les alternatives bas-carbone coûtent 15-25% de plus ?",
      ideas: [
        { idea: "Supplier Decarbonation Fund", detail: "Allouer €20M sur le budget de €50M pour co-financer les capex de transition des 3 fournisseurs stratégiques. En échange : engagement contractuel de -20% d'émissions sur 5 ans et prix préférentiel sur les produits verts.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Demand pooling avec d'autres utilities", detail: "Créer un consortium d'achat vert avec EDF, Iberdrola, Enel pour atteindre un volume de commande critique qui justifie l'investissement des fournisseurs dans des lignes bas-carbone.", impact: "Fort", feasibility: "Faible" },
        { idea: "Redesign des spécifications techniques", detail: "Travailler avec l'engineering interne pour réduire les specs matériaux de 10-15% là où c'est possible (sur-engineering systématique dans les turbines et échangeurs).", impact: "Moyen", feasibility: "Fort" },
        { idea: "Long-term take-or-pay contracts", detail: "Garantir des volumes sur 7-10 ans aux fournisseurs qui investissent dans la transition — le manque de visibilité demand est leur principal frein.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Internal carbon shadow price", detail: "Appliquer un prix carbone interne de €100/tCO₂ dans tous les business cases d'achat pour rendre les alternatives vertes compétitives sur le papier et accélérer les décisions.", impact: "Moyen", feasibility: "Fort" },
      ],
    },

    elevatorPitch: {
      recommendation: "Déployer un programme en 3 vagues : quick wins transport/IT (0-12 mois), co-investissement équipements industriels (12-24 mois), et construction à long terme (24-36 mois).",
      arguments: [
        "Vague 1 capture -14% du Scope 3 avec un ROI immédiat : le transport vert est déjà cost-neutral et l'IT verte réduit les coûts de 5-8%",
        "Le Supplier Decarbonation Fund de €20M pour les équipements industriels génère un ROI de 3.2x via réduction de l'exposition CBAM (€64M d'économies sur 10 ans)",
        "Le carbon shadow price à €100/t change le paradigme de décision interne sans investissement additionnel — chaque acheteur intègre le carbone par défaut",
      ],
      risks: [
        { risk: "Résistance interne des acheteurs habitués au 'lowest cost wins'", mitigation: "Former 100% des acheteurs en 6 mois + inclure un KPI carbone dans leurs objectifs annuels (20% du bonus)" },
        { risk: "Fournisseurs industriels refusent le co-investissement", mitigation: "Commencer par le fournisseur le plus coopératif comme pilote, puis utiliser le succès comme levier sur les 2 autres" },
        { risk: "Le surcoût bas-carbone impacte la compétitivité d'Engie à court terme", mitigation: "Répercuter le premium via la 'green premium' sur les contrats B2B — 68% des clients corporate déclarent être prêts à payer 3-5% de plus pour de l'énergie verte certifiée" },
      ],
      nextSteps: [
        "Mois 1 : Cartographier les émissions réelles des 30 top fournisseurs (remplacer les estimations sectorielles)",
        "Mois 2 : Lancer l'appel d'offres transport avec scoring carbone à 25% — premier quick win visible",
        "Mois 3 : Pitcher le Supplier Decarbonation Fund au board avec le business case CBAM",
        "Mois 6 : Review des premiers résultats et ajustement de la Vague 2",
      ],
    },
  },

  {
    id: 3, source: "training_you", category: "Digital / Private Equity",
    title: "Bain déploie l'IA générative pour accélérer les due diligences PE",
    date: "Février 2026",

    contexte: {
      body: "Le Head of PE Practice chez Bain veut savoir s'il faut doubler l'investissement dans 'Bain Lens' (IA générative analysant des data rooms en 48h vs. 2 semaines) ou pivoter vers un vendor. Investissement cumulé : $15M. Run cost : $3M/an. 23 deals en production. Satisfaction : 8.2/10. Trois erreurs factuelles détectées par les managers. Chaque deal tourne sur une instance cloud isolée (SOC 2 Type II).",
      keyFact: "$15M investis, 23 deals, réduction de 80% du temps d'analyse",
      clarifyingQs: [
        { q: "Combien coûterait le scaling à 200+ deals/an ?", a: "~$15M additionnels sur 3 ans (infra + 8 ML engineers). Alternative vendor : $6M sur 3 ans mais perte du fine-tuning propriétaire." },
        { q: "Les concurrents (McKinsey, BCG) ont-ils des outils similaires ?", a: "McKinsey a un partenariat avec un vendor (Kira Systems). BCG développe en interne mais est 12-18 mois derrière Bain. Aucun n'a le fine-tuning sectoriel de Bain Lens." },
        { q: "Les fonds PE voient-ils une différence mesurable ?", a: "Oui — un pricing test sur 8 deals montre une willingness-to-pay de +18% pour les fonds ayant utilisé Bain Lens. Le time-to-first-insight < 72h est cité comme game-changer." },
        { q: "Quel est le principal point de faiblesse de l'outil ?", a: "L'analyse des documents juridiques (contrats, litiges) : taux d'erreur 3x plus élevé que sur les financiers. Les managers passent 40% de leur temps de review sur la partie juridique." },
      ],
    },

    framework: {
      name: "Scale vs. Pivot : Investissement Tech Propriétaire",
      why: "Bain a déjà un sunk cost de $15M. La question n'est pas build-vs-buy mais scale-vs-pivot. On structure en 3 blocs MECE : la valeur de l'avantage concurrentiel (faut-il le protéger ?), l'économie du scaling (le ROI justifie-t-il ?), et la faisabilité technique (peut-on livrer ?).",
      branches: [
        {
          label: "Avantage concurrentiel",
          children: [
            { label: "Différenciation", detail: "L'outil crée-t-il un avantage mesurable vs. McKinsey/BCG ?" },
            { label: "Défendabilité", detail: "Le moat est-il durable ? (data flywheel, switching costs)" },
            { label: "Willingness to pay", detail: "Les fonds PE payent-ils une prime pour cette capacité ?" },
          ],
        },
        {
          label: "Économie du scaling",
          children: [
            { label: "Coût incrémental", detail: "$15M pour 200 deals/an vs. $6M en vendor" },
            { label: "Revenue uplift", detail: "Pricing power +18%, volume de deals captés" },
            { label: "Payback period", detail: "Quand l'investissement total ($30M) est-il rentabilisé ?" },
          ],
        },
        {
          label: "Faisabilité du scaling",
          children: [
            { label: "Talent pipeline", detail: "Capacité à recruter 8 ML engineers (marché tendu)" },
            { label: "Fiabilité", detail: "Réduire le taux d'erreur juridique de 3x" },
            { label: "Compliance", detail: "SOC 2 Type II, GDPR, exigences clients PE" },
          ],
        },
      ],
    },

    deepDive: {
      chosenBucket: "Avantage concurrentiel",
      whyThisBucket: "L'économie du scaling est positive (NPV $22M vs. $8M vendor) et la faisabilité est surmontable. La vraie question stratégique est : cet avantage concurrentiel vaut-il la peine d'être défendu ? Si McKinsey/BCG rattrapent dans 18 mois, l'investissement ne se justifie plus.",
      matchAnalysis: [
        { dimension: "Différenciation", caseMatch: "Bain Lens est 12-18 mois devant BCG et McKinsey utilise un vendor (Kira = générique). Le fine-tuning sur 10 ans de DD anonymisées est un actif unique. Le +18% de WTP est un signal fort — les fonds ne payent pas des primes pour du nice-to-have.", severity: "avantage-fort" },
        { dimension: "Défendabilité", caseMatch: "Le data flywheel se renforce à chaque deal : 23 deals = 23 datasets de fine-tuning. À 200 deals/an, l'avance sera insurmontable. Mais attention : les LLMs open-source évoluent vite — le moat technique se déprécie si Bain ne continue pas d'investir.", severity: "haut" },
        { dimension: "Willingness to pay", caseMatch: "Les 8 deals de pricing test montrent +18% mais sur un petit échantillon. Risque : les fonds PE les plus sophistiqués (Apollo, Blackstone) pourraient développer leurs propres outils internes. Le WTP est réel mais la fenêtre est de 3-5 ans.", severity: "moyen" },
      ],
    },

    brainstorm: {
      subProblem: "Comment transformer l'avantage Bain Lens d'un outil interne en une barrière à l'entrée durable, sachant que le moat technique se déprécie à mesure que les LLMs open-source progressent ?",
      ideas: [
        { idea: "Data moat via exclusive partnerships", detail: "Signer des accords d'exclusivité data avec 5 grands fonds PE : ils fournissent des données de portfolio anonymisées en échange d'un accès prioritaire à Bain Lens. Chaque partenariat renforce le flywheel.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Vertical expansion : au-delà de la DD", detail: "Étendre Bain Lens au monitoring post-deal (100-day plan, PMI tracking, portfolio analytics). Le coût de switching explose si l'outil est intégré dans tout le cycle de deal.", impact: "Fort", feasibility: "Moyen" },
        { idea: "SaaS spin-off en année 3", detail: "Licenser Bain Lens directement aux fonds PE mid-market qui n'ont pas de relationship Bain. Nouveau revenue stream à $20M ARR potentiel, mais risque de cannibalisation de l'advisory.", impact: "Fort", feasibility: "Faible" },
        { idea: "Acqui-hire spécialisé document juridique", detail: "Acquérir une startup NLP spécialisée en legal analytics (ex: Luminance, Eigen Technologies) pour combler la faiblesse juridique de Bain Lens et élargir le moat.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Academic pipeline program", detail: "Créer un fellowship Bain × MIT/Stanford en applied ML pour le PE. Coût modeste (~$1M/an), mais sécurise un pipeline de talent ML exclusif sur 5 ans.", impact: "Moyen", feasibility: "Fort" },
      ],
    },

    elevatorPitch: {
      recommendation: "Scaler Bain Lens en interne avec un investissement de $15M additionnel, combiné à une stratégie de data moat via partnerships exclusifs PE et une extension verticale post-deal.",
      arguments: [
        "L'avantage concurrentiel est réel et mesurable : +18% de WTP, 12-18 mois d'avance sur BCG/McKinsey, et un data flywheel qui se renforce à chaque deal",
        "L'économie est claire : NPV du scale interne = $22M vs. $8M en vendor — le ROI justifie l'investissement même avec un scénario conservateur",
        "L'extension verticale (DD → post-deal monitoring) multiplie le switching cost et transforme Bain Lens d'un outil ponctuel en une plateforme intégrée dans le cycle de deal complet",
      ],
      risks: [
        { risk: "Échec du recrutement ML (8 postes en marché tendu, time-to-hire : 6 mois)", mitigation: "Lancer le academic pipeline MIT/Stanford immédiatement + envisager un acqui-hire legal NLP pour combler 3-4 postes" },
        { risk: "Les LLMs open-source rattrapent le fine-tuning propriétaire en 18-24 mois", mitigation: "Le moat est dans les données (10 ans de DD), pas dans le modèle. Migrer vers les meilleurs foundation models au fil de l'eau tout en gardant le data layer propriétaire" },
        { risk: "Résistance des partners Bain qui voient l'outil comme un remplacement de headcount", mitigation: "Repositionner Bain Lens comme un multiplicateur de valeur par consultant, pas un réducteur d'effectifs — montrer que le ratio insight/extraction s'inverse (70/30)" },
      ],
      nextSteps: [
        "Semaine 1-4 : Pitcher 3 fonds PE pour les data partnerships exclusifs",
        "Mois 2 : Lancer le recrutement des 8 ML engineers + le academic pipeline",
        "Mois 3-6 : Résoudre le point de faiblesse juridique (acqui-hire ou partnership)",
        "Mois 6 : Atteindre 50 deals/an, lancer la R&D post-deal monitoring",
      ],
    },
  },

  {
    id: 4, source: "ft", category: "Strategy / Industrial",
    title: "ArcelorMittal relocalise sa R&D acier vert en Belgique — souveraineté industrielle",
    date: "Mars 2026",

    contexte: {
      body: "Le CEO d'ArcelorMittal Europe demande une recommandation d'allocation d'un investissement de €1.7Mrd entre 3 sites candidats (Gand, Hambourg, Dunkerque) pour la filière acier vert à l'hydrogène. Les subsides EU (€300M Innovation Fund) sont conditionnés à un démarrage des travaux avant Q1 2027. Demand estimée : 12Mt d'acier vert en Europe d'ici 2030. Le break-even vs. acier conventionnel nécessite un H2 à <€2.5/kg (actuellement €5-6/kg, projection €2-3 en 2030).",
      keyFact: "€1.7Mrd à allouer entre 3 sites, deadline board : juin 2026",
      clarifyingQs: [
        { q: "Faut-il choisir un seul site ou peut-on répartir ?", a: "Le board est ouvert à un split, mais veut un site 'champion' avec >60% de l'investissement pour éviter la dispersion." },
        { q: "Quelle est la situation H2 vert sur chaque site ?", a: "Gand : pipeline H2 portuaire prévu pour 2028. Hambourg : éolien offshore Mer du Nord mais infra H2 en retard. Dunkerque : projet H2 avec Air Liquide, timeline incertaine." },
        { q: "Quels clients ont déjà signé des lettres d'intention ?", a: "VW (1.2Mt, site préféré : Hambourg), Stellantis (0.8Mt, flexible), BMW (0.5Mt, site préféré : aucun). Total : 2.5Mt de demand quasi-garantie." },
        { q: "Quels concurrents sont les plus avancés ?", a: "H2 Green Steel (Suède) : usine 2.5Mt opérationnelle fin 2026 — le first-mover. ThyssenKrupp : pilote 0.4Mt à Duisburg. Tata Steel (NL) : en restructuration, probablement hors course pour 3-5 ans." },
      ],
    },

    framework: {
      name: "Décision de Localisation Industrielle Stratégique",
      why: "On structure en 4 dimensions MECE couvrant l'ensemble des facteurs de décision : accès aux inputs critiques (supply-side), accès aux marchés (demand-side), écosystème d'innovation, et environnement institutionnel.",
      branches: [
        {
          label: "Accès aux inputs",
          children: [
            { label: "Hydrogène vert", detail: "Production locale, pipeline, coût/kg projeté" },
            { label: "Énergie", detail: "Prix électricité, mix renouvelable, stabilité réseau" },
            { label: "Minerai/ferraille", detail: "Accès portuaire, coût logistique" },
          ],
        },
        {
          label: "Accès aux marchés",
          children: [
            { label: "Clients auto", detail: "Proximité VW/Stellantis/BMW, coût logistique output" },
            { label: "Hub logistique", detail: "Port, rail, multimodalité" },
            { label: "Export", detail: "Positionnement UK, Nordics, Benelux" },
          ],
        },
        {
          label: "Écosystème innovation",
          children: [
            { label: "R&D / universités", detail: "Partenariats matériaux, process, digital" },
            { label: "Talent pool", detail: "Ingénieurs process, métallurgie, H2" },
            { label: "Cluster industriel", detail: "Fournisseurs spécialisés, sous-traitants" },
          ],
        },
        {
          label: "Environnement institutionnel",
          children: [
            { label: "Subsides & fiscalité", detail: "Innovation Fund, aides nationales, tax shelter" },
            { label: "Régulation", detail: "Permis, CBAM, délais administratifs" },
            { label: "Stabilité politique", detail: "Risque de revirement, fiabilité engagements" },
          ],
        },
      ],
    },

    deepDive: {
      chosenBucket: "Accès aux inputs",
      whyThisBucket: "L'acier vert est un produit dont 60-70% du coût de production dépend de l'input principal : l'hydrogène vert. Le site qui sécurise le H2 le moins cher et le plus fiable gagne structurellement. Les autres dimensions (marché, innovation, institutions) sont importants mais secondaires vs. le coût de l'input principal.",
      matchAnalysis: [
        { dimension: "Hydrogène vert — Gand", caseMatch: "Pipeline H2 portuaire prévu 2028 via North Sea Port. Accès direct aux importations H2 par bateau (Chili, Moyen-Orient, Australie). Le port de Gand-Terneuzen est positionné comme le hub H2 du Benelux. Projection : €2.8/kg en 2029.", severity: "avantage-fort" },
        { dimension: "Hydrogène vert — Hambourg", caseMatch: "Éolien offshore Mer du Nord = production locale potentielle, mais l'infra pipeline H2 est en retard de 18 mois vs. Gand. Coût projeté : €3.2/kg en 2029. Avantage : le H2 serait produit localement, pas importé.", severity: "moyen" },
        { dimension: "Hydrogène vert — Dunkerque", caseMatch: "Projet Air Liquide intéressant mais timeline incertaine (pas de FID). Dépendance à un seul opérateur = risque de concentration. Coût projeté : €3.0/kg mais avec une variance élevée.", severity: "haut" },
        { dimension: "Énergie & minerai", caseMatch: "Gand : coût élec +25% vs. moyenne EU (point faible belge), mais compensé par le tax shelter R&D (+15%). Accès minerai : les 3 sites sont portuaires, avantage marginal de Gand via le canal Gand-Terneuzen.", severity: "neutre" },
      ],
    },

    brainstorm: {
      subProblem: "Comment sécuriser un coût H2 <€2.5/kg à Gand d'ici 2029, sachant que la projection actuelle est de €2.8/kg et que le break-even de l'acier vert en dépend ?",
      ideas: [
        { idea: "PPA H2 multi-sources", detail: "Signer des power purchase agreements avec 3+ opérateurs H2 (pas seulement un) pour diversifier le risque et créer de la compétition. Cible : 60% importé (bateau), 40% local (pipeline).", impact: "Fort", feasibility: "Fort" },
        { idea: "Co-investissement dans l'infra portuaire", detail: "Investir €100-150M dans un terminal H2 dédié à Gand-Terneuzen en partenariat avec North Sea Port. En échange : tarif préférentiel sur 15 ans.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Hedge via production H2 captive", detail: "Installer 50MW d'électrolyseurs sur site alimentés par un PPA éolien offshore. Couvre 20-25% du besoin en H2 à un coût controlé et réduit la dépendance au marché spot.", impact: "Moyen", feasibility: "Fort" },
        { idea: "Lobby pour un corridor H2 européen", detail: "Pousser la European Hydrogen Backbone pour accélérer le pipeline Gand-Rotterdam-Ruhr. ArcelorMittal serait un anchor tenant qui dérisque l'infra pour les investisseurs.", impact: "Fort", feasibility: "Faible" },
        { idea: "Flexibilité technologique : DRI dual-fuel", detail: "Concevoir le four DRI pour fonctionner au H2 ET au gaz naturel. Cela permet de démarrer la production en 2027 au gaz puis de switcher progressivement au H2 au fur et à mesure que les coûts baissent.", impact: "Fort", feasibility: "Fort" },
      ],
    },

    elevatorPitch: {
      recommendation: "Concentrer 70% de l'investissement (€1.2Mrd) sur Gand avec un four DRI dual-fuel (gaz/H2), combiné à une stratégie de sécurisation H2 multi-sources et un co-investissement portuaire.",
      arguments: [
        "Gand offre le meilleur accès H2 d'Europe (hub portuaire, projection €2.8/kg en 2029) — le surcoût électrique belge (+25%) est plus que compensé par le tax shelter R&D (+15%) et les subsides EU (€300M)",
        "Le design dual-fuel DRI permet de démarrer la production dès 2027 au gaz puis de migrer au H2 progressivement — élimine le risque de timing sur le coût H2",
        "Le co-investissement portuaire de €150M sécurise un tarif H2 préférentiel sur 15 ans et positionne ArcelorMittal comme l'anchor tenant du hub H2 de Gand",
      ],
      risks: [
        { risk: "Le coût H2 ne descend pas sous €2.5/kg avant 2031 (scénario pessimiste)", mitigation: "Le four dual-fuel permet de produire au gaz à coût compétitif en attendant — pas de stranded asset" },
        { risk: "H2 Green Steel (Suède) capte les premiers contrats auto avec son avance de 12 mois", mitigation: "Les lettres d'intention de VW et Stellantis (2.0Mt) sécurisent la demand. Allouer 30% (€500M) à Hambourg comme hub commercial près des clients allemands" },
        { risk: "Instabilité politique belge : risque de revirement sur les subsides", mitigation: "Les €300M EU Innovation Fund sont sanctuarisés au niveau européen. Le tax shelter R&D est une mesure structurelle belge, pas un programme ponctuel" },
      ],
      nextSteps: [
        "Mois 1 : Finaliser l'étude de faisabilité DRI dual-fuel avec le partner engineering",
        "Mois 2 : Lancer les discussions PPA H2 avec 3 opérateurs (Air Liquide, Lhyfe, Plug Power)",
        "Mois 3 : Présenter le business case au board pour validation de l'allocation Gand 70% / Hambourg 30%",
        "Mois 4-6 : Signer le co-investissement portuaire avec North Sea Port avant la deadline Innovation Fund",
      ],
    },
  },

  {
    id: 5, source: "lesoir", category: "Consulting / Talent Strategy",
    title: "War for talent en consulting belge : pourquoi les Big4 perdent face aux boutiques",
    date: "Février 2026",

    contexte: {
      body: "Le Country Managing Partner de Deloitte Belgique vous mandate. Turnover de 25% chez les 2-4 ans d'XP (vs. 12% en boutique). Les exit interviews révèlent : manque d'impact (42%), distance au C-level (28%), heures/rémunération (18%), promotion lente (12%). 60% partent en boutique (Kearney, Roland Berger, Argon & Co), 25% en industrie, 15% en PE/VC. Coût : ~€6.7M/an. Budget de rétention : €2M/an.",
      keyFact: "150 départs/an × €45K/départ = €6.7M de coût annuel",
      clarifyingQs: [
        { q: "Le turnover est-il uniforme dans les practices ?", a: "Non — Strategy & M&A : 32% (le pire). Audit/Tax : 18% (plus stable). Consulting/Tech : 24%. Les top performers partent 2x plus que la moyenne." },
        { q: "Les boutiques sont-elles vraiment mieux en termes de package ?", a: "Non — en brut, -10-15%. Mais les heures réelles sont 20-25% inférieures, donc le taux horaire effectif est comparable. Le vrai gap est dans l'expérience, pas le salaire." },
        { q: "Y a-t-il un effet réseau dans les départs ?", a: "Oui, massif. Quand un senior consultant part, 2-3 juniors suivent dans les 6 mois. Les alumni Deloitte en boutique recrutent activement dans leur ancien réseau." },
        { q: "Qu'ont fait les autres Big4 en Belgique ?", a: "EY a lancé un bonus de rétention à 3 ans — résultat décevant (-2pts). PwC teste des 'innovation sabbaticals'. KPMG n'a rien fait de significatif." },
      ],
    },

    framework: {
      name: "Push × Pull × Friction : Diagnostic Rétention",
      why: "Le turnover s'explique par 3 forces MECE : les facteurs Push (ce qui repousse du Big4), les facteurs Pull (ce qui attire vers les boutiques), et la Friction (ce qui rend le départ facile ou difficile). Agir sur un seul axe est insuffisant.",
      branches: [
        {
          label: "Push (quitter le Big4)",
          children: [
            { label: "Meaningfulness gap", detail: "% temps sur delivery standardisé vs. stratégique" },
            { label: "Distance C-level", detail: "Années avant de présenter au client senior" },
            { label: "Rendements décroissants", detail: "Effort perçu vs. impact et progression" },
          ],
        },
        {
          label: "Pull (attrait boutiques)",
          children: [
            { label: "Exposition client directe", detail: "Accès CEO/CFO dès la 2e année" },
            { label: "Variété sectorielle", detail: "Rotation rapide industries et problématiques" },
            { label: "Culture d'ownership", detail: "Responsabilité livrables, autonomie de décision" },
          ],
        },
        {
          label: "Friction (facilité de départ)",
          children: [
            { label: "Coût de switching", detail: "Ce que le consultant perd en partant (séniorité, bonus)" },
            { label: "Offre du marché", detail: "Volume de postes ouverts en boutique BE" },
            { label: "Social proof", detail: "Effet cascade : chaque départ en encourage d'autres" },
          ],
        },
      ],
    },

    deepDive: {
      chosenBucket: "Push (quitter le Big4)",
      whyThisBucket: "Le Pull est difficile à contrer (les boutiques ne vont pas devenir moins attractives). La Friction est un levier négatif (golden handcuffs = signal toxique). Le Push est le seul axe où Deloitte contrôle directement les variables et peut créer un changement rapide dans l'expérience quotidienne du consultant.",
      matchAnalysis: [
        { dimension: "Meaningfulness gap", caseMatch: "Les consultants Strategy & M&A (32% turnover, le pire) passent ~60% de leur temps sur du delivery standardisé : slides templates, data cleaning, benchmark formatting. En boutique, c'est 35%. Le gap est structurel : le modèle de leverage 1:15 en Big4 force la délégation de tâches à faible valeur ajoutée.", severity: "critique" },
        { dimension: "Distance C-level", caseMatch: "Chez Deloitte, un consultant de 2 ans n'a jamais présenté directement au client. Chez Argon & Co ou Kearney, il présente dès le 3e mois. Le feedback des exit interviews est clair : 'Je veux voir l'impact de mon travail, pas l'envoyer dans un void'.", severity: "critique" },
        { dimension: "Rendements décroissants", caseMatch: "Les heures hebdomadaires sont comparables (55-60h) mais le ratio impact/heure perçu chute après 18 mois. Le consultant 3e année fait essentiellement le même travail qu'en 2e année avec plus de volume. La courbe d'apprentissage s'aplatit.", severity: "haut" },
      ],
    },

    brainstorm: {
      subProblem: "Comment réduire le meaningfulness gap et la distance C-level dans un modèle de leverage 1:15 qui a été conçu structurellement pour éloigner les juniors du client senior ?",
      ideas: [
        { idea: "Strategic pods (4-6 personnes)", detail: "Créer 10 mini-équipes permanentes, chacune attachée à un Partner et un client C-level. Le consultant junior présente en réunion client dès le premier mois. Modèle inspiré d'Accenture Strategy : résultat mesuré = -8pts de turnover.", impact: "Fort", feasibility: "Fort" },
        { idea: "Rotation express : 3 industries en 2 ans", detail: "Au lieu du staffing aléatoire, garantir une rotation sectorielle planifiée. Le consultant voit 3 industries différentes avec des problématiques variées. Adresse directement la plainte 'je fais toujours la même chose'.", impact: "Moyen", feasibility: "Fort" },
        { idea: "'CEO Shadow' program", detail: "Chaque trimestre, 5 consultants de 2-3 ans passent 2 semaines en immersion chez un client C-level (pas un projet, une immersion). Coût quasi-nul mais impact énorme sur la perception de proximité au leadership.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Supprimer 30% du delivery standardisé", detail: "Automatiser les slides templates, le data cleaning, et le benchmark formatting via des outils IA/no-code. Libérer du temps pour le travail à haute valeur ajoutée. Investissement : ~€500K.", impact: "Fort", feasibility: "Moyen" },
        { idea: "Alumni network premium inversé", detail: "Au lieu de chercher à retenir, créer le meilleur programme alumni du marché. Paradoxalement, cela augmente la fierté d'appartenance et ralentit les départs — les consultants veulent partir 'au bon moment' pas en fuyant.", impact: "Moyen", feasibility: "Fort" },
      ],
    },

    elevatorPitch: {
      recommendation: "Déployer un programme 'Impact First' combinant Strategic Pods (10 équipes de 5) et suppression de 30% du delivery standardisé via l'automatisation, pour un budget de €700K — soit 10x le ROI vs. le coût du turnover.",
      arguments: [
        "Les Strategic Pods adressent les 2 premiers drivers de départ simultanément : le meaningfulness gap (travail stratégique dès le jour 1) et la distance C-level (présentation client dès le premier mois) — benchmark Accenture Strategy : -8pts de turnover",
        "L'automatisation du delivery standardisé libère 15-20h/semaine par consultant pour du travail à haute valeur ajoutée — cela change fondamentalement la proposition de valeur du poste sans changer le modèle de leverage",
        "Le budget total (€700K) représente 10% du coût annuel du turnover (€6.7M) — même une réduction de 5pts de turnover (de 25% à 20%) génère €2.2M d'économies annuelles",
      ],
      risks: [
        { risk: "Résistance des Partners habitués au modèle de leverage traditionnel", mitigation: "Piloter avec 3 Partners volontaires en Strategy & M&A (la practice la plus touchée) — laisser les résultats convaincre les autres en 6 mois" },
        { risk: "Les pods créent des 'fiefdoms' et réduisent la flexibilité de staffing", mitigation: "Les pods sont stables pour les client relationships mais les consultants font 2 pods par an (rotation semestrielle) pour maintenir la diversité" },
        { risk: "L'effet cascade des départs continue malgré les pods", mitigation: "Lancer le CEO Shadow program en parallèle comme signal fort immédiat — ne nécessite pas 6 mois de setup comme les pods" },
      ],
      nextSteps: [
        "Semaine 1-2 : Identifier 3 Partners Strategy & M&A volontaires pour le pilote",
        "Mois 1 : Constituer les 3 premiers pods de 5 consultants avec brief client",
        "Mois 2 : Lancer l'audit du delivery standardisé automatisable (slides, data, benchmarks)",
        "Mois 6 : Mesurer le turnover des pods vs. le reste de la practice — décider du scale",
      ],
    },
  },
];

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,300;1,6..72,400&family=IBM+Plex+Mono:wght@400;500&display=swap');`;

/* ─── Components ─── */

function ClarifyingQuestions({ questions, sourceColor, sourceAccent }) {
  const [revealed, setRevealed] = useState({});
  // Reset when questions change
  useEffect(() => setRevealed({}), [questions]);

  return (
    <div style={{ marginTop: 14 }}>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, fontWeight: 500, color: sourceColor, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>
        Questions clarificatrices
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {questions.map((item, i) => (
          <div key={i} style={{
            borderRadius: 9, overflow: "hidden",
            border: `1px solid ${revealed[i] ? sourceColor + "25" : "rgba(255,255,255,0.06)"}`,
            background: revealed[i] ? `${sourceColor}06` : "rgba(255,255,255,0.02)",
            transition: "all .3s", animation: `fadeInUp .3s ease ${i * 0.05}s both`,
          }}>
            <button onClick={(e) => { e.stopPropagation(); setRevealed(p => ({ ...p, [i]: !p[i] })); }}
              style={{ width: "100%", padding: "9px 11px", border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "flex-start", gap: 7, textAlign: "left" }}>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: sourceAccent, fontWeight: 500, flexShrink: 0, marginTop: 1 }}>Q{i + 1}</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11.5, color: "#F0EDE8", lineHeight: 1.45, fontWeight: 400 }}>{item.q}</span>
              <span style={{ marginLeft: "auto", flexShrink: 0, fontSize: 11, color: "rgba(255,255,255,.3)", transition: "transform .3s", transform: revealed[i] ? "rotate(90deg)" : "rotate(0)" }}>›</span>
            </button>
            {revealed[i] && (
              <div style={{ padding: "0 11px 9px 32px", animation: "fadeInUp .2s ease" }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, lineHeight: 1.55, color: "rgba(240,237,232,.52)", fontWeight: 300, borderLeft: `2px solid ${sourceColor}30`, paddingLeft: 9 }}>
                  {item.a}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function FrameworkStep({ framework, sourceColor, sourceAccent }) {
  return (
    <div style={{ animation: "fadeInUp .4s ease" }}>
      <div style={{ marginBottom: 12, padding: "13px 15px", borderRadius: 13, background: `linear-gradient(135deg, ${sourceColor}15, ${sourceColor}05)`, border: `1px solid ${sourceColor}28`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.03, backgroundImage: `linear-gradient(${sourceColor} 1px, transparent 1px), linear-gradient(90deg, ${sourceColor} 1px, transparent 1px)`, backgroundSize: "16px 16px", pointerEvents: "none" }} />
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, fontWeight: 500, color: sourceColor, letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 5, position: "relative" }}>△ Framework candidat</div>
        <div style={{ fontFamily: "'Newsreader', serif", fontSize: 17, color: "#F0EDE8", lineHeight: 1.3, position: "relative", fontWeight: 500 }}>{framework.name}</div>
      </div>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11.5, lineHeight: 1.55, color: "rgba(240,237,232,.45)", fontWeight: 300, marginBottom: 14, fontStyle: "italic", paddingLeft: 11, borderLeft: `2px solid ${sourceColor}22` }}>{framework.why}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {framework.branches.map((b, i) => (
          <div key={i} style={{ animation: `fadeInUp .3s ease ${i * 0.06}s both` }}>
            <div style={{ padding: "7px 11px", borderRadius: 7, marginBottom: 4, background: `${sourceColor}12`, border: `1px solid ${sourceColor}22`, display: "flex", alignItems: "center", gap: 7 }}>
              <div style={{ width: 5, height: 5, borderRadius: 2, background: sourceAccent, flexShrink: 0 }} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11.5, fontWeight: 600, color: "#F0EDE8" }}>{b.label}</span>
            </div>
            {b.children && (
              <div style={{ paddingLeft: 12, borderLeft: `1px solid ${sourceColor}12`, marginLeft: 9, marginBottom: 10 }}>
                {b.children.map((child, j) => (
                  <div key={j} style={{ padding: "6px 9px", marginTop: 3, borderRadius: 6, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 2 }}>
                      <div style={{ width: 3, height: 3, borderRadius: "50%", background: `${sourceColor}55`, flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 10.5, fontWeight: 500, color: "rgba(240,237,232,.75)" }}>{child.label}</span>
                    </div>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 9.5, lineHeight: 1.45, color: "rgba(240,237,232,.35)", fontWeight: 300, paddingLeft: 8 }}>{child.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DeepDiveStep({ data, sourceColor, sourceAccent }) {
  const sevColors = { "critique": "#FF4444", "haut": "#FF8C42", "moyen": "#FFD166", "quick-win": "#06D6A0", "avantage-fort": "#06D6A0", "neutre": "#888" };
  return (
    <div style={{ animation: "fadeInUp .4s ease" }}>
      <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 18, fontWeight: 500, color: "#F0EDE8", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, color: sourceColor }}>◈</span> Deep Dive
      </h2>
      {/* Chosen bucket */}
      <div style={{ padding: "10px 13px", borderRadius: 10, background: `${sourceColor}12`, border: `1px solid ${sourceColor}28`, marginBottom: 10 }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: sourceColor, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Bucket prioritaire</div>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 600, color: sourceAccent }}>{data.chosenBucket}</div>
      </div>
      <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, lineHeight: 1.65, color: "rgba(240,237,232,.55)", fontWeight: 300, marginBottom: 14, fontStyle: "italic" }}>{data.whyThisBucket}</p>
      {/* Match analysis */}
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: "rgba(255,255,255,.3)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Match avec le case</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {data.matchAnalysis.map((m, i) => (
          <div key={i} style={{ padding: "10px 12px", borderRadius: 9, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", animation: `fadeInUp .3s ease ${i * 0.06}s both` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11.5, fontWeight: 600, color: "#F0EDE8" }}>{m.dimension}</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, fontWeight: 500, color: sevColors[m.severity] || "#888", letterSpacing: ".05em", textTransform: "uppercase", padding: "2px 6px", borderRadius: 4, background: (sevColors[m.severity] || "#888") + "15", border: `1px solid ${sevColors[m.severity] || "#888"}30` }}>{m.severity}</span>
            </div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, lineHeight: 1.55, color: "rgba(240,237,232,.55)", fontWeight: 300 }}>{m.caseMatch}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrainstormStep({ data, sourceColor, sourceAccent }) {
  const impactColors = { "Fort": "#06D6A0", "Moyen": "#FFD166", "Faible": "#FF8C42" };
  return (
    <div style={{ animation: "fadeInUp .4s ease" }}>
      <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 18, fontWeight: 500, color: "#F0EDE8", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, color: sourceColor }}>⚡</span> Brainstorm
      </h2>
      {/* Sub-problem */}
      <div style={{ padding: "10px 13px", borderRadius: 10, background: `${sourceColor}08`, border: `1px solid ${sourceColor}18`, marginBottom: 14 }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: sourceColor, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>Sous-problématique</div>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, lineHeight: 1.55, color: "rgba(240,237,232,.7)", fontWeight: 400 }}>{data.subProblem}</p>
      </div>
      {/* Ideas */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {data.ideas.map((item, i) => (
          <div key={i} style={{ padding: "10px 12px", borderRadius: 9, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", animation: `fadeInUp .3s ease ${i * 0.05}s both` }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11.5, fontWeight: 600, color: "#F0EDE8" }}>{item.idea}</span>
              <div style={{ display: "flex", gap: 4 }}>
                {[["I", item.impact], ["F", item.feasibility]].map(([lbl, val]) => (
                  <span key={lbl} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 7.5, color: impactColors[val] || "#888", padding: "1px 5px", borderRadius: 3, background: (impactColors[val] || "#888") + "15", border: `1px solid ${impactColors[val] || "#888"}25` }}>{lbl}:{val[0]}</span>
                ))}
              </div>
            </div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 10.5, lineHeight: 1.5, color: "rgba(240,237,232,.45)", fontWeight: 300 }}>{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ElevatorPitchStep({ data, sourceColor, sourceAccent }) {
  return (
    <div style={{ animation: "fadeInUp .4s ease" }}>
      <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 18, fontWeight: 500, color: "#F0EDE8", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13, color: sourceColor }}>→</span> Elevator Pitch
      </h2>
      {/* Reco */}
      <div style={{ padding: "12px 14px", borderRadius: 11, background: `linear-gradient(135deg, ${sourceColor}15, ${sourceColor}06)`, border: `1px solid ${sourceColor}30`, marginBottom: 14 }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: sourceColor, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 5 }}>Recommandation</div>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12.5, lineHeight: 1.55, color: "#F0EDE8", fontWeight: 500 }}>{data.recommendation}</p>
      </div>
      {/* Arguments */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: "rgba(255,255,255,.3)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 6 }}>Arguments</div>
        {data.arguments.map((a, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, animation: `fadeInUp .3s ease ${i * 0.05}s both` }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#06D6A0", fontWeight: 500, flexShrink: 0, marginTop: 2 }}>{i + 1}.</span>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, lineHeight: 1.55, color: "rgba(240,237,232,.65)", fontWeight: 300 }}>{a}</p>
          </div>
        ))}
      </div>
      {/* Risks */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: "rgba(255,255,255,.3)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 6 }}>Risques & mitigations</div>
        {data.risks.map((r, i) => (
          <div key={i} style={{ padding: "8px 10px", borderRadius: 8, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", marginBottom: 5, animation: `fadeInUp .3s ease ${(i + 3) * 0.05}s both` }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 4 }}>
              <span style={{ color: "#FF6B6B", fontSize: 9, flexShrink: 0, marginTop: 2 }}>⚠</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 10.5, color: "rgba(240,237,232,.7)", fontWeight: 500 }}>{r.risk}</span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 6, paddingLeft: 15 }}>
              <span style={{ color: "#06D6A0", fontSize: 9, flexShrink: 0, marginTop: 2 }}>→</span>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 10, color: "rgba(240,237,232,.45)", fontWeight: 300, lineHeight: 1.5 }}>{r.mitigation}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Next steps */}
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, color: "rgba(255,255,255,.3)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 6 }}>Next Steps</div>
        {data.nextSteps.map((s, i) => (
          <div key={i} style={{ display: "flex", gap: 7, marginBottom: 5, animation: `fadeInUp .3s ease ${(i + 6) * 0.04}s both` }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: sourceAccent, fontWeight: 500, flexShrink: 0, marginTop: 2 }}>→</span>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 10.5, lineHeight: 1.5, color: "rgba(240,237,232,.55)", fontWeight: 300 }}>{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main Feed ─── */
export default function StrategyFeed() {
  const [ci, setCi] = useState(0);
  const [si, setSi] = useState(0);
  const [dir, setDir] = useState(null);
  const [anim, setAnim] = useState(false);
  const [ts, setTs] = useState(null);
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const c = CASES[ci];
  const nC = CASES.length;
  const nS = 5;
  const src = SOURCES[c.source];

  const getStepContent = () => {
    switch (si) {
      case 0: return <div style={{ animation: "fadeInUp .4s ease" }}>
        <h2 style={{ fontFamily: "'Newsreader', serif", fontSize: 18, fontWeight: 500, color: "#F0EDE8", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: src.color }}>◉</span> Contexte
        </h2>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12.5, lineHeight: 1.68, color: "rgba(240,237,232,.65)", fontWeight: 300, marginBottom: 12 }}>{c.contexte.body}</p>
        {c.contexte.keyFact && (
          <div style={{ padding: "9px 12px", borderRadius: 9, background: `linear-gradient(135deg, ${src.color}08, ${src.color}03)`, border: `1px solid ${src.color}15`, marginBottom: 2 }}>
            <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8, fontWeight: 500, color: src.color, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 3 }}>Key Fact</div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11.5, fontWeight: 500, color: src.accent, lineHeight: 1.45 }}>{c.contexte.keyFact}</div>
          </div>
        )}
        <ClarifyingQuestions questions={c.contexte.clarifyingQs} sourceColor={src.color} sourceAccent={src.accent} />
      </div>;
      case 1: return <FrameworkStep framework={c.framework} sourceColor={src.color} sourceAccent={src.accent} />;
      case 2: return <DeepDiveStep data={c.deepDive} sourceColor={src.color} sourceAccent={src.accent} />;
      case 3: return <BrainstormStep data={c.brainstorm} sourceColor={src.color} sourceAccent={src.accent} />;
      case 4: return <ElevatorPitchStep data={c.elevatorPitch} sourceColor={src.color} sourceAccent={src.accent} />;
      default: return null;
    }
  };

  const nav = useCallback((d) => {
    if (anim) return;
    const go = (fn, timeout, dirVal) => {
      setDir(dirVal); setAnim(true);
      setTimeout(() => { fn(); setDir(null); setAnim(false); }, timeout);
    };
    if (d === "down" && ci < nC - 1) go(() => { setCi(ci + 1); setSi(0); }, 400, "up");
    else if (d === "up" && ci > 0) go(() => { setCi(ci - 1); setSi(0); }, 400, "down");
    else if (d === "left" && si < nS - 1) go(() => setSi(si + 1), 350, "left");
    else if (d === "right" && si > 0) go(() => setSi(si - 1), 350, "right");
  }, [anim, ci, si, nC, nS]);

  const resolve = useCallback((start, off) => {
    if (!start) return;
    const ax = Math.abs(off.x), ay = Math.abs(off.y), t = 50;
    if (ax > ay && ax > t) nav(off.x < 0 ? "left" : "right");
    else if (ay > ax && ay > t) nav(off.y < 0 ? "down" : "up");
  }, [nav]);

  const onTS = (e) => { setTs({ x: e.touches[0].clientX, y: e.touches[0].clientY }); setDragging(true); };
  const onTM = (e) => { if (!ts) return; setDrag({ x: e.touches[0].clientX - ts.x, y: e.touches[0].clientY - ts.y }); };
  const onTE = () => { resolve(ts, drag); setTs(null); setDrag({ x: 0, y: 0 }); setDragging(false); };
  const onMD = (e) => { setTs({ x: e.clientX, y: e.clientY }); setDragging(true); };
  const onMM = (e) => { if (!dragging || !ts) return; setDrag({ x: e.clientX - ts.x, y: e.clientY - ts.y }); };
  const onMU = () => { resolve(ts, drag); setTs(null); setDrag({ x: 0, y: 0 }); setDragging(false); };

  useEffect(() => {
    const h = (e) => {
      const m = { ArrowDown: "down", ArrowUp: "up", ArrowLeft: "left", ArrowRight: "right" };
      if (m[e.key]) { e.preventDefault(); nav(m[e.key]); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [nav]);

  const tx = dir === "up" ? "translateY(-110%)" : dir === "down" ? "translateY(110%)" :
    dir === "left" ? "translateX(-110%) rotateY(-6deg)" : dir === "right" ? "translateX(110%) rotateY(6deg)" :
    dragging ? `translate(${drag.x * 0.25}px, ${drag.y * 0.25}px)` : "translate(0,0)";

  return (
    <div onTouchStart={onTS} onTouchMove={onTM} onTouchEnd={onTE} onMouseDown={onMD} onMouseMove={onMM} onMouseUp={onMU} onMouseLeave={onMU}
      style={{ width: "100%", height: "100vh", background: "#08080A", overflow: "hidden", position: "relative", cursor: dragging ? "grabbing" : "grab", userSelect: "none", fontFamily: "'Space Grotesk', sans-serif" }}>
      <style>{fonts}</style>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}
        .ad{animation:pulse 2s ease-in-out infinite}
        .cs::-webkit-scrollbar{width:2px}
        .cs::-webkit-scrollbar-track{background:transparent}
        .cs::-webkit-scrollbar-thumb{background:rgba(255,255,255,.08);border-radius:2px}
      `}</style>

      <div style={{ position: "absolute", top: "-30%", left: "-20%", width: "140%", height: "55%", background: `radial-gradient(ellipse at center, ${src.color}12 0%, transparent 70%)`, pointerEvents: "none", transition: "background .6s" }} />

      {/* Header */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 10, padding: "14px 18px 0" }}>
        <div style={{ height: 2.5, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden", marginBottom: 10 }}>
          <div style={{ height: "100%", width: `${((si + 1) / nS) * 100}%`, background: `linear-gradient(90deg, ${src.color}, ${src.accent})`, borderRadius: 2, transition: "width .4s cubic-bezier(.22,1,.36,1)" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: src.color, boxShadow: `0 0 10px ${src.color}80` }} />
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fontWeight: 500, color: src.accent, letterSpacing: ".08em", textTransform: "uppercase" }}>{src.name}</span>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "rgba(255,255,255,.22)" }}>{c.date}</span>
          </div>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "rgba(255,255,255,.25)" }}>{ci + 1}/{nC}</span>
        </div>
      </div>

      {/* Card */}
      <div style={{ position: "absolute", top: 62, left: 14, right: 14, bottom: 68, transform: tx, transition: anim ? "transform .4s cubic-bezier(.22,1,.36,1), opacity .4s" : dragging ? "none" : "transform .3s cubic-bezier(.22,1,.36,1)", opacity: anim ? 0 : 1 }}>
        <div style={{ width: "100%", height: "100%", background: si === 1 ? `linear-gradient(165deg, #111114 0%, ${src.color}05 50%, #0D0D10 100%)` : "linear-gradient(165deg, #111114 0%, #0C0C0F 50%, #0F0F13 100%)", borderRadius: 18, border: `1px solid ${src.color}${si === 1 ? "28" : "18"}`, padding: "22px 18px", display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, right: 0, width: 100, height: 100, background: `radial-gradient(circle at top right, ${src.color}12 0%, transparent 70%)`, pointerEvents: "none" }} />

          <div style={{ display: "inline-flex", alignSelf: "flex-start", padding: "3px 9px", borderRadius: 4, background: `${src.color}10`, border: `1px solid ${src.color}20`, marginBottom: 8 }}>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8.5, fontWeight: 500, color: src.accent, letterSpacing: ".05em", textTransform: "uppercase" }}>{c.category}</span>
          </div>

          <h1 style={{ fontFamily: "'Newsreader', serif", fontSize: "clamp(14px, 3.2vw, 20px)", fontWeight: 500, color: "#F0EDE8", lineHeight: 1.28, marginBottom: 12, maxWidth: "95%" }}>{c.title}</h1>

          {/* Step pills */}
          <div style={{ display: "flex", gap: 3, marginBottom: 10, flexShrink: 0 }}>
            {STEP_LABELS.map((l, i) => (
              <button key={i} onClick={(e) => { e.stopPropagation(); if (!anim) setSi(i); }}
                style={{ flex: 1, padding: "5px 2px", borderRadius: 5, border: "none", background: i === si ? `linear-gradient(135deg, ${src.color}28, ${src.color}12)` : "rgba(255,255,255,0.025)", cursor: "pointer", transition: "all .3s", position: "relative", overflow: "hidden" }}>
                {i === si && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: src.color }} />}
                <span style={{ display: "block", fontFamily: "'IBM Plex Mono', monospace", fontSize: 7, fontWeight: i === si ? 600 : 400, color: i === si ? src.accent : i < si ? "rgba(255,255,255,.3)" : "rgba(255,255,255,.15)", letterSpacing: ".01em", textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {STEP_ICONS[i]} {l}
                </span>
              </button>
            ))}
          </div>

          <div className="cs" key={`${ci}-${si}`} style={{ flex: 1, overflow: "auto" }}>
            {getStepContent()}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 18px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {CASES.map((_, i) => (
              <div key={i} className={i === ci ? "ad" : ""} style={{ width: i === ci ? 5 : 3, height: i === ci ? 12 : 3, borderRadius: 2, background: i === ci ? SOURCES[CASES[i].source].color : "rgba(255,255,255,.12)", transition: "all .3s" }} />
            ))}
          </div>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "rgba(255,255,255,.18)" }}>↕ cases</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "rgba(255,255,255,.18)" }}>↔ étapes</span>
          <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, color: "rgba(255,255,255,.12)", padding: "3px 7px", borderRadius: 3, border: "1px solid rgba(255,255,255,.06)" }}>{si + 1}/{nS}</div>
        </div>
      </div>
    </div>
  );
}
