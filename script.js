/* projects.html, profile.html and 404.html: EN/FR text, the profile globe, the
   GitHub list and the offline cache. The homepage has its own file, home.js. */

const LANGUAGE_KEY = "siteLang";

const translations = {
  en: {
    "meta.description.profile": "Detailed profile of Arnaud Jouan: education, internships, certifications, and career goals.",
    "meta.title.profile": "Arnaud Jouan | Detailed Profile",
    "nav.profile": "Profile",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "proj.nexum.dashboardAlt": "Nexum home screen: the Gaming profile selected, with its actions shown as a constellation",
    "proj.nexum.studioAlt": "Studio: the no-code profile editor",
    "proj.nexum.rulesAlt": "Rules: profiles that start on their own at a set time",
    "proj.nexum.marketplaceAlt": "Marketplace: ready-made profiles, each with a risk level",
    "proj.rtype.play": "Play my year on GitHub",
    "proj.rtype.title": "R-Type",
    "proj.rtype.oneliner": "Authoritative C++20 multiplayer remake of the 1987 arcade classic, built with a custom ECS and a UDP-first binary protocol.",
    "proj.rtype.about": "R-Type splits gameplay from presentation: a headless server runs the real, authoritative simulation while a thin SFML client only renders and captures input. The two talk over a custom binary UDP protocol with explicit headers and bounds-checked serialization, and all gameplay logic runs on a lightweight custom ECS (rtype_engine) shared by both binaries, so the simulation stays deterministic and in sync across every connected player.",
    "proj.rtype.role": "Built enemies and weapons across the server and the client: two bosses, kamikaze enemies with collisions and explosions, laser and rocket weapons, enemy animations and the first sound effects. I also wrote the API reference.",
    "proj.rtype.stack": "C++20, SFML, ECS, UDP, CMake",
    "proj.area.title": "AREA",
    "proj.area.oneliner": "Action-Reaction automation platform (IFTTT-style) connecting GitHub, Microsoft 365, Steam, and more through OAuth-driven workflows.",
    "proj.area.about": "AREA lets a user connect third-party services through OAuth, then chain an Action on one service to a Reaction on another — the same idea as IFTTT or Zapier. A FastAPI backend owns users, OAuth credentials, webhooks, and background schedulers; a Vue 3 web app and an Android companion app give two ways to build and monitor automations, with the whole stack running behind Docker Compose and a PostgreSQL database.",
    "proj.area.role": "Designed the architecture diagrams and wrote the contribution guide and README the team worked from, with small front-end changes to the dashboard and services catalog.",
    "proj.area.stack": "FastAPI, Vue 3, PostgreSQL, Docker, Android",
    "proj.zappy.title": "Zappy",
    "proj.zappy.oneliner": "Multiplayer network game where teams compete on a resource-tile map — server, AI client, and 2D GUI over a custom protocol.",
    "proj.zappy.about": "Zappy is a real-time strategy game where several AI-controlled teams compete on a shared tile map, gathering resources and performing elevation rituals to win. The project is split into three pieces that only ever agree on a text protocol: a C server that owns the authoritative game state, an AI client written in any language, and a 2D GUI that visualizes the match live.",
    "proj.zappy.role": "Wrote end-to-end Doxygen documentation across the server, AI client, and GUI — reading and accurately documenting three subsystems across two languages — and started the README.",
    "proj.zappy.stack": "C, C++",
    "proj.arcade.title": "Arcade",
    "proj.arcade.oneliner": "Game engine with dynamically loaded graphics and game modules — swap SDL2, SFML, or ncurses, and Snake, Nibbler, or Solar Fox, at runtime.",
    "proj.arcade.about": "Arcade is built around runtime plugin-loading in C++: the core loads graphics libraries (SDL2, SFML, ncurses) and games (Snake, Nibbler, Solar Fox) as shared libraries via dlopen, so either one can be swapped live without recompiling. A shared IGraphics/IGame interface keeps every graphics backend and every game fully decoupled from the core — the main architectural challenge of the project.",
    "proj.arcade.role": "Implemented the Nibbler game module and kept the codebase documented end-to-end: inline function docs, the README, and the published documentation site.",
    "proj.arcade.stack": "C++, dlopen, SDL2, SFML, ncurses",
    "projectsPage.about": "About the project",
    "proj.raytracer.title": "Raytracer",
    "proj.raytracer.oneliner": "Configurable raytracer rendering spheres and planes with directional and ambient lighting, driven by a scene description file.",
    "proj.raytracer.stack": "C++17, libconfig",
    "proj.jetpack.title": "Jetpack",
    "proj.jetpack.oneliner": "Multiplayer platformer inspired by Jetpack Joyride, with a custom TCP protocol synchronizing client and server in real time.",
    "proj.jetpack.stack": "C++, TCP",
    "proj.panoramix.title": "Panoramix",
    "proj.panoramix.oneliner": "Concurrent programming simulation modeling villagers and a druid with threads, mutexes, and semaphores (solo project).",
    "proj.panoramix.stack": "C, pthreads",
    "projectsPage.docs": "Documentation",
    "projectsPage.moreProjects": "More Projects",
    "projectsPage.fullIndex.body": "Looking for the full trail? Every project I built at EPITECH — including the smaller Year 1 fundamentals — is indexed by year, each entry linking to its own repository.",
    "place.singapore": "Singapore",
    "place.vietnam": "Vietnam",
    "place.australia": "Australia",
    "place.france": "France",
    "place.montreal": "Montréal",
    "contact.body": "I'm looking for software engineering internships and junior roles, ideally in teams where developers work closely with product.",
    "profile.heroText": "<p><strong>What I Am Building Toward</strong></p><p>I'm building a career as a software engineer who understands the product side. On Nexum, a five-person Epitech innovation project, I do both: I own the backlog and I write code.</p><p>Born in Singapore with French nationality, I have lived in Singapore, Vietnam, Australia and France, and I am now studying in Canada. I work fluently in English and French.</p><p>On the tech side, I have spent three internships inside development teams: migrating legacy Java components at CPAM des Bouches-du-Rhône, acting as the sole internal IT referent at BARJANE, and developing production Java features for an aeronautical maintenance application at REACTIS Group. I know what sprints, code reviews and technical debt look like from the developer's chair.</p><p>On the business side, as Regional Director and Business Manager for Junior Conseil Taker, I built the Marseille branch from scratch and grew it to 11 members, selling B2B projects and managing client projects end to end. During my term, Taker won the Best Engineering Study award, presented by ALTEN, at the CNJE's national summer congress. As Vice President of the EPITECH Marseille BDE, I led weekly meetings, tracked the budget and set up local company partnerships.</p>",
    "profile.ctaDownload": "Download CV",
    "education.title": "Academic Path",
    "education.epitech.location": "Marseille, France",
    "education.epitech.program": "Diplôme d'Établissement - Expert en Technologies de l'information (Bac +5)",
    "education.epitech.expected": "Expected in 2028",
    "education.mcgill.location": "Montreal, Canada",
    "education.mcgill.program": "Certificate in Management (Bachelor Degree track)",
    "education.mcgill.expected": "Expected in 2027",
    "education.hec.location": "Paris, France",
    "education.hec.program": "AI Entrepreneurship Certificate",
    "education.hec.status": "Obtained in 2026",
    "education.earlier": "Earlier schooling in Singapore, Australia and France.",
    "experience.reactis.body": "Built features, improved performance and fixed bugs in a critical aeronautical maintenance application in Java. Wrote unit and integration tests, took part in code reviews and worked closely with the Product Owner in Scrum.",
    "experience.reactis.tools": "Java, SQL, Neo4j, Python",
    "experience.barjane.body": "The company's only IT contact. Wrote the disaster recovery plan with the IT providers, automated business processes with Excel macros and Power Automate, audited and updated the group's 3 websites and helped launch a new one.",
    "experience.barjane.tools": "Excel VBA, Power Automate, JavaScript, HTML, CSS, SQL, WordPress",
    "experience.cpam.body": "Migrated a tool that calculates health insurance entitlements from Java 6 to Java 8. Fixed vulnerabilities found with SonarQube and wrote JUnit tests, reaching 70% coverage on one module and 52% on another.",
    "experience.cpam.tools": "Java, JUnit, SQL, Python, Git, SonarQube, SoapUI",
    "cert.title": "Certifications and Test Scores",
    "cert.mantu.meta": "Mantu · Issued Nov 2025",
    "cert.oxford.meta": "Oxford, United Kingdom · Issued Jul 2022",
    "cert.toefl.meta": "TOEFL iBT · Score 105 · Issued Jun 2025",
    "community.title": "Leadership and Volunteering",
    "community.bde.title": "Vice President of the BDE - EPITECH Marseille",
    "community.bde.meta": "EPITECH - European Institute of Technology · May 2025 - Mar 2026 (11 months) · Education",
    "community.bde.detail1": "Organized student events (parties, integrations, LAN events) to strengthen campus cohesion.",
    "community.bde.detail2": "Managed the BDE office, led weekly meetings, and coordinated with administration.",
    "community.bde.detail3": "Planned annual priorities, budget tracking, and local partnerships.",
    "community.bde.detail4": "Managed social media communication and visual content for student life updates.",
    "community.bde.impact2": "Established local company partnerships to support activities.",
    "community.cobra.title": "Coding Clubs & Camps Lead (Cobra Keeper) - EPITECH Marseille",
    "community.cobra.meta": "EPITECH - European Institute of Technology · Jan 2025 - 2026 · Education",
    "community.cobra.detail1": "Organised 34 workshops that introduced more than 901 participants to programming (Python, JavaScript, Lua, Unity, Arduino, C and more).",
    "community.cobra.detail2": "Led and coordinated the team of workshop animators, and helped set up the team's Discord server as a mutual-help community.",
    "community.cobra.detail3": "Co-designed new workshop topics with the school's pedagogical team and ran the school's open days.",
    "community.planete.title": "Volunteer - Planète Perles (Les Perles de la Côte Bleue)",
    "community.planete.meta": "Since Sep 2018 · Environment",
    "community.bootcamp.title": "Volunteer - Bootcamp Côte Bleue",
    "community.bootcamp.meta": "Since Sep 2018 · Sport and community",
    "projects.jeb.title": "JEB Incubator - Survivor Seminar EPITECH",
    "projects.jeb.meta": "Sep 2025 · Associated with EPITECH - European Institute of Technology",
    "projects.jeb.body": "A web platform delivered in 21 days for a client brief simulated by EPITECH. It showcases incubator projects and connects startups, investors and partners.",
    "projects.jeb.detail1": "Built project catalog pages, startup spaces, internal messaging, news, and event calendar features.",
    "projects.jeb.detail2": "Implemented a full backend with CRUD operations and synchronized database integration with an existing API.",
    "projects.jeb.detail3": "Developed a responsive, accessibility-focused frontend and an admin back-office for content, user, and statistics management.",
    "projects.jeb.detail4": "Worked in agile mode with regular feedback from the simulated client and changing requirements on features, priorities, and design.",
    "projects.jeb.impact1": "Grade A for the project delivery.",
    "projects.jeb.impact2": "Functional solution delivered within a short timeline.",
    "projects.jeb.impact3": "Strengthened fullstack, UX/UI, client management, and agile collaboration skills.",
    "projects.jeb.stack": "Vite, Vue.js, Django, Python, Docker, GitHub Actions",
    "projects.hackathon.title": "Hackathon KEDGE Business School x EPITECH",
    "projects.hackathon.meta": "Mar 2025 - Apr 2025 · Associated with EPITECH - European Institute of Technology",
    "projects.hackathon.body": "Contributed to solving a real business challenge for Biotech One by combining technical perspective with market and strategic analysis.",
    "projects.hackathon.detail1": "Analyzed ingredient profitability to recommend the strongest economic option.",
    "projects.hackathon.detail2": "Performed market research and competitive analysis to identify trends, opportunities, and customer needs.",
    "projects.hackathon.detail3": "Collected Voice of Customer insights through interviews and field feedback.",
    "projects.hackathon.detail4": "Built a full business model including SWOT, value proposition, target markets, and cost estimations.",
    "projects.hackathon.impact1": "Delivered a complete strategic report to Biotech One at the end of the hackathon.",
    "skills.technical": "Technical",
    "skills.technical.item1": "TypeScript, JavaScript, Rust, Java, Python, C, C++, SQL",
    "skills.technical.item2": "Web: React, Next.js, NestJS, Vue.js, FastAPI, Django",
    "skills.technical.item3": "Tauri, PostgreSQL, Docker, Git, GitHub Actions, SonarQube",
    "skills.professional": "Professional",
    "skills.professional.item1": "Product ownership: roadmap, backlog, MoSCoW, acceptance criteria",
    "skills.professional.item2": "Team leadership and client relations",
    "skills.professional.item3": "Agile delivery with GitHub Projects, reviews and milestones",
    "skills.languages": "Languages",
    "skills.languages.item1": "English (bilingual)",
    "skills.languages.item2": "French (bilingual)",
    "skills.languages.item3": "Spanish (limited working proficiency)",
    "skills.languages.item4": "Chinese (elementary proficiency)",
    "skills.title": "Skills Snapshot",
    "meta.title.projects": "Arnaud Jouan | Projects",
    "meta.description.projects": "A detailed look at Arnaud Jouan's EPITECH projects across all three years.",
    "projectsPage.intro": "A closer look at what I've built and the parts I owned. Nexum combines product ownership and code, Meridian is my solo full-stack project, and JEB Incubator, Milo and the EPITECH projects cover web, AI and C++.",
    "projectsPage.whatIBuilt": "My Role",
    "projectsPage.results": "Results",
    "projectsPage.clientKicker": "Simulated Client Project · EPITECH",
    "projectsPage.viewRepo": "View Repository",
    "common.repoLink": "Repository",
    "githubPage.title": "Latest on GitHub",
    "githubPage.loading": "Loading repositories…",
    "contact.vcard": "Save contact",
    "notfound.title": "Page Not Found",
    "notfound.body": "The page you're looking for doesn't exist or has moved. Let's get you back on track.",
    "proj.meridian.kicker": "Solo Project · In Progress",
    "proj.meridian.title": "Meridian",
    "proj.meridian.oneliner": "A vessel and container management system for small shipping carriers. Vessels, ports, containers and voyages already work end to end, with unit tests and CI.",
    "proj.meridian.stack": "TypeScript, NestJS, Prisma, PostgreSQL, Next.js, Docker",
    "proj.meridian.about": "Small and regional carriers often can't justify expensive enterprise logistics software. Meridian is an open-source, self-hostable alternative: a NestJS REST API on PostgreSQL, and a Next.js web app in one TypeScript monorepo, with the database running in Docker.",
    "proj.meridian.role": "I work on it alone, from the database schema to the web pages. Each feature goes through its own branch and pull request, and CI runs lint, tests and build.",
    "proj.meridian.status": "Core data and voyages with ordered port calls are done. Next come container tracking events, then a live map.",
    "proj.nexum.title": "Nexum",
    "proj.nexum.oneliner": "A no-code control centre that switches your whole PC setup (volume, brightness, lights, apps, games) in one click. Epitech Innovative Project, built by a team of five from July 2026 to July 2027.",
    "proj.nexum.meta": "Product Owner and developer · Jul 2026 - Jul 2027 (ongoing)",
    "proj.nexum.stack": "Rust, Tauri 2, React, TypeScript, SQLite, GitHub Projects",
    "projectsPage.problem": "The problem and who it's for",
    "proj.nexum.problem": "Switching from work to gaming, streaming or a quiet evening means adjusting a dozen things by hand, and every hardware brand ships its own app. Nexum is designed around three personas: Léo, a competitive gamer who wants zero setup time; Maxime, a streamer who wants to go live in one click; and Sarah, a remote developer who wants work and personal time clearly separated.",
    "proj.nexum.role": "As Product Owner, I own the roadmap, the backlog and the milestones, and run the mentor follow-ups. As a developer, I work in Rust and TypeScript: macOS system actions (volume, brightness, media, windows), push-to-talk voice commands with local Whisper transcription, and retries and time limits for each action in the engine.",
    "projectsPage.prioritise": "How we prioritise",
    "proj.nexum.prio1": "Every beta feature is ranked with MoSCoW: a Must blocks the beta, a Could is dropped if time runs out.",
    "proj.nexum.prio2": "One scoping rule: 9 features that work 100% live beat 30 half-finished ones. The final jury demo has to run live, and video is not allowed.",
    "proj.nexum.prio3": "Deliberately cut from the beta: macOS support, real RGB peripherals, marketplace payments, the full mobile app and the Epic/GOG launchers. Philips Hue stays as the one real hardware effect in the demo.",
    "projectsPage.backlog": "From the backlog",
    "proj.nexum.story1": "<strong>As Sarah</strong>, I want to build a Chill mode without writing code, so my evening setup is one click away.",
    "proj.nexum.story1.ac": "Acceptance: a new user creates and saves a mode with 3+ steps in under 3 minutes · the mode survives an app restart · the editor only offers allowlisted actions, so no code can be injected.",
    "proj.nexum.story2": "<strong>As Maxime</strong>, I want my Live mode to switch my Philips Hue lights, so my stream scene is set in one click.",
    "proj.nexum.story2.ac": "Acceptance: activating the mode physically changes a real Hue lamp in front of the jury · without a Hue bridge the step is flagged as incompatible, with no crash · under 2 seconds between activation and the light change.",
    "proj.nexum.story3": "<strong>As Léo</strong>, I want to describe a session in one sentence and get a ready-to-use mode.",
    "proj.nexum.story3.ac": "Acceptance: “set me up for a quiet Valorant session tonight” produces a coherent mode with valid actions · the generated mode passes the allowlist check before it can run · no AI output runs without going through validation.",
    "projectsPage.teamWork": "How the team works",
    "proj.nexum.team1": "I set up the GitHub Projects board (To do, In progress, Review, Done) with four milestones that mirror the EIP phases. By December 2026 the backlog had grown to 198 issues, 114 of them closed.",
    "proj.nexum.team2": "Every task gets its own branch, and nothing reaches main without a review and one approval from another teammate.",
    "proj.nexum.team3": "Clear ownership: one main front-end developer, two back-end developers, one business and KPI owner, and me as Product Owner.",
    "proj.nexum.team4": "Mentor follow-ups every six weeks, each one expected to show measurable progress.",
    "projectsPage.aiSecurity": "AI and security by design",
    "proj.nexum.ai1": "Mode-as-Code: users describe a mode in a sentence. The AI only returns declarative data, which is checked against an allowlist before anything runs. It never generates executable code.",
    "proj.nexum.ai2": "Modes shared on the marketplace go through static analysis and get a risk score before anyone can import them.",
    "proj.nexum.ai3": "For voice commands I chose local Whisper transcription: free, offline, and no audio ever leaves the user's computer.",
    "projectsPage.status": "Where it stands",
    "proj.nexum.status": "As of December 2026, the core app works and we're building the beta. A first survey (13 replies) led us to focus the beta on work setups, and user interviews come next to confirm or correct that choice. The first beta test plan is due in February 2027, and the live jury demo is in July 2027.",
    "projectsPage.website": "Website",
    "community.networks.title": "Junior-Entreprise and Epitech networks",
    "community.networks.meta": "2026 - 2027 · Current roles",
    "community.networks.detail1": "Communications lead for Junior-Entreprises Méditerranée, the regional network.",
    "community.networks.detail2": "Emissary in Canada for the CNJE, the French national confederation of Junior-Entreprises.",
    "community.networks.detail3": "Epitech International ambassador at McGill.",
    "community.taker.title": "Regional Director, now strategic adviser - Junior Conseil Taker (Marseille)",
    "community.taker.meta": "Junior-Entreprise · Jul 2025 - present · Business development, then regional leadership",
    "community.taker.detail1": "Founded Taker's Marseille branch from scratch and grew it to a team of 11 members.",
    "community.taker.detail2": "Started as Chargé d'Affaires (business developer) before becoming Regional Director, and also worked on the information-system side.",
    "community.taker.detail3": "Hosted and co-organised the JEM × Mantu prospecting contest on the Epitech Marseille campus (22 May 2026): mixed teams from the region's Junior-Entreprises and Mantu consultants, ending with a prize ceremony.",
    "community.taker.detail4": "Represented Taker in the regional Junior-Entreprise network, including at its board meeting on 6 April 2026.",
    "community.taker.detail5": "Trained the communication lead who took over after me.",
    "community.taker.impact1": "Taker won the Best Engineering Study award (Prix de la meilleure étude d'ingénierie), presented by ALTEN, at the CNJE's Congrès National d'Été 2026 (5-7 June, 1,200 students from more than 100 schools).",
    "community.taker.impact2": "Took part in the national congresses (CNE and CNH) with the Taker team.",
    "community.taker.impact3": "Left behind a team of 11 and a branch now established in Marseille's business and Junior-Entreprise landscape.",
    "community.planete.body": "Beach and natural-area cleanups along the Côte Bleue, plus environmental awareness sessions for groups of children.",
    "community.bootcamp.body": "Built the bootcamp's website, edited its YouTube videos and ran its social media to grow the community.",
    "projectsPage.businessKicker": "Business Case · Real Client",
    "projectsPage.whatIDid": "What I did",
    "community.cobra.detail4": "Handed the role over to a trained successor at the end of the year.",
    "projectsPage.aiKicker": "AI Product · HEC Paris",
    "proj.milo.title": "Milo - e-Health Platform",
    "proj.milo.oneliner": "An AI-driven e-health mobile app that tackles medication non-adherence in chronic diseases through automated tracking and smoother care coordination.",
    "proj.milo.meta": "2026 · Co-developed in a cross-functional team for the AI Entrepreneurship Certificate at HEC Paris",
    "proj.milo.detail1": "User research and Lean Startup: field interviews to map patients' friction points and validate the market need before any development.",
    "proj.milo.detail2": "Product management and AI MVP: designed a functional AI-augmented prototype that automates personalised reminders and eases communication with healthcare providers.",
    "proj.milo.detail3": "Go-to-market and pitch: built a viable business model and delivered the final pitch to a jury of investors on the HEC Paris campus.",
    "education.hec.project": "Project: Milo, an AI e-health MVP",
    "nav.home": "Home",
    "nav.back": "Back to the homepage",
    "nav.fullProfile": "Full profile",
    "nav.allProjects": "All projects",
    "projectsPage.title": "Projects",
    "projectsPage.year1": "Year 1",
    "projectsPage.year2": "Year 2",
    "projectsPage.year3": "Year 3",
    "projectsPage.fullIndex.title": "All coursework",
    "proj.meridian.shotAlt": "Meridian containers page: a table with type, status, vessel and port",
    "contact.title": "Next stop: your team?",
    "contact.email": "Email me",
    "experience.title.profile": "Internships",
    "profile.ctaProjects": "See my projects",
    "experience.reactis.when": "Mar - Aug 2026",
    "experience.reactis.what": "Software developer",
    "experience.barjane.when": "Sep 2025 - Feb 2026",
    "experience.barjane.what": "Internal IT referent",
    "experience.cpam.when": "Sep - Dec 2024",
    "experience.cpam.what": "Java developer",
    "githubPage.error": "Couldn't load the repositories right now.",
    "githubPage.all": "See them all on GitHub",
  },
  fr: {
    "meta.description.profile": "Profil détaillé d'Arnaud Jouan : formation, stages, certifications et objectifs.",
    "meta.title.profile": "Arnaud Jouan | Profil détaillé",
    "nav.profile": "Profil",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "proj.nexum.dashboardAlt": "Écran d'accueil de Nexum : le profil Gaming sélectionné, ses actions affichées en constellation",
    "proj.nexum.studioAlt": "Studio : l'éditeur de profils no-code",
    "proj.nexum.rulesAlt": "Règles : des profils qui se lancent seuls à l'heure choisie",
    "proj.nexum.marketplaceAlt": "Marketplace : des profils prêts à l'emploi, chacun avec un niveau de risque",
    "proj.rtype.play": "Jouez mon année GitHub",
    "proj.rtype.title": "R-Type",
    "proj.rtype.oneliner": "Remake multijoueur autoritaire du classique d'arcade de 1987, développé en C++20 avec un ECS maison et un protocole binaire UDP.",
    "proj.rtype.about": "R-Type sépare la logique de jeu de l'affichage : un serveur headless fait tourner la simulation autoritaire réelle, tandis qu'un client SFML léger se contente d'afficher et de capter les entrées. Les deux communiquent via un protocole binaire UDP maison avec en-têtes explicites et sérialisation vérifiée, et toute la logique de jeu tourne sur un ECS maison (rtype_engine) partagé par les deux binaires, ce qui garde la simulation déterministe et synchronisée pour chaque joueur connecté.",
    "proj.rtype.role": "Développement d'ennemis et d'armes côté serveur et côté client : deux boss, des ennemis kamikazes avec collisions et explosions, un laser et des roquettes, les animations des ennemis et les premiers effets sonores. J'ai aussi rédigé la référence API.",
    "proj.rtype.stack": "C++20, SFML, ECS, UDP, CMake",
    "proj.area.title": "AREA",
    "proj.area.oneliner": "Plateforme d'automatisation Action-Réaction (façon IFTTT) connectant GitHub, Microsoft 365, Steam et plus via des workflows OAuth.",
    "proj.area.about": "AREA permet à un utilisateur de connecter des services tiers via OAuth, puis d'enchaîner une Action sur un service à une Réaction sur un autre — le même principe qu'IFTTT ou Zapier. Un backend FastAPI gère les utilisateurs, les identifiants OAuth, les webhooks et les planificateurs en arrière-plan ; une application web Vue 3 et une application Android compagnon offrent deux façons de créer et surveiller ces automatisations, le tout tournant derrière Docker Compose et une base PostgreSQL.",
    "proj.area.role": "Conception des diagrammes d'architecture, rédaction du guide de contribution et du README utilisés par l'équipe, et petites modifications front-end sur le tableau de bord et le catalogue de services.",
    "proj.area.stack": "FastAPI, Vue 3, PostgreSQL, Docker, Android",
    "proj.zappy.title": "Zappy",
    "proj.zappy.oneliner": "Jeu en réseau multijoueur où des équipes s'affrontent sur une carte de ressources — serveur, IA client et interface 2D via un protocole maison.",
    "proj.zappy.about": "Zappy est un jeu de stratégie en temps réel où plusieurs équipes pilotées par IA s'affrontent sur une carte partagée, récoltant des ressources et effectuant des rituels d'élévation pour gagner. Le projet est découpé en trois parties qui ne s'accordent que sur un protocole texte : un serveur en C qui détient l'état de jeu autoritaire, un client IA écrit dans n'importe quel langage, et une interface 2D qui visualise la partie en direct.",
    "proj.zappy.role": "Rédaction d'une documentation Doxygen de bout en bout sur le serveur, le client IA et l'interface graphique — lecture et documentation précise de trois sous-systèmes dans deux langages — et démarrage du README.",
    "proj.zappy.stack": "C, C++",
    "proj.arcade.title": "Arcade",
    "proj.arcade.oneliner": "Moteur de jeu à chargement dynamique de bibliothèques graphiques et de jeux — SDL2, SFML ou ncurses, et Snake, Nibbler ou Solar Fox, au choix à l'exécution.",
    "proj.arcade.about": "Arcade repose sur le chargement dynamique de plugins en C++ : le cœur charge les bibliothèques graphiques (SDL2, SFML, ncurses) et les jeux (Snake, Nibbler, Solar Fox) comme bibliothèques partagées via dlopen, permettant de changer l'un ou l'autre à la volée sans recompiler. Une interface commune IGraphics/IGame garde chaque backend graphique et chaque jeu totalement découplé du cœur — le principal défi d'architecture du projet.",
    "proj.arcade.role": "Implémentation du module de jeu Nibbler et maintien d'une documentation de bout en bout : documentation des fonctions, README, et site de documentation publié.",
    "proj.arcade.stack": "C++, dlopen, SDL2, SFML, ncurses",
    "proj.raytracer.title": "Raytracer",
    "proj.raytracer.oneliner": "Raytracer configurable rendant sphères et plans avec éclairage directionnel et ambiant, piloté par un fichier de scène.",
    "proj.raytracer.stack": "C++17, libconfig",
    "proj.jetpack.title": "Jetpack",
    "proj.jetpack.oneliner": "Jeu de plateforme multijoueur inspiré de Jetpack Joyride, avec un protocole TCP maison synchronisant client et serveur en temps réel.",
    "proj.jetpack.stack": "C++, TCP",
    "proj.panoramix.title": "Panoramix",
    "proj.panoramix.oneliner": "Simulation de programmation concurrente modélisant des villageois et un druide avec threads, mutex et sémaphores (projet solo).",
    "proj.panoramix.stack": "C, pthreads",
    "projectsPage.docs": "Documentation",
    "projectsPage.about": "À propos du projet",
    "projectsPage.moreProjects": "Plus de projets",
    "projectsPage.fullIndex.body": "Vous cherchez la trace complète ? Tous les projets réalisés à EPITECH — y compris les fondamentaux de première année — sont indexés par année, chaque entrée renvoyant vers son propre dépôt.",
    "place.singapore": "Singapour",
    "place.vietnam": "Vietnam",
    "place.australia": "Australie",
    "place.france": "France",
    "place.montreal": "Montréal",
    "contact.body": "Je recherche des stages et des postes juniors en développement logiciel, idéalement dans des équipes où les développeurs travaillent de près avec le produit.",
    "profile.heroText": "<p><strong>Ce que je construis</strong></p><p>Je construis un parcours d'ingénieur logiciel qui comprend aussi le côté produit. Sur Nexum, un projet d'innovation Epitech à cinq, je fais les deux : je porte le backlog et j'écris du code.</p><p>Né à Singapour, de nationalité française, j'ai vécu à Singapour, au Vietnam, en Australie et en France, et j'étudie aujourd'hui au Canada. Je travaille couramment en anglais et en français.</p><p>Côté tech, j'ai passé trois stages au sein d'équipes de développement : migration de composants Java legacy à la CPAM des Bouches-du-Rhône, rôle d'unique référent IT interne chez BARJANE, et développement de fonctionnalités Java en production pour une application de maintenance aéronautique chez REACTIS Group. Je sais à quoi ressemblent les sprints, les revues de code et la dette technique côté développeur.</p><p>Côté business, en tant que Directeur Régional et Business Manager de Junior Conseil Taker, j'ai créé l'antenne de Marseille de zéro et l'ai fait grandir jusqu'à 11 membres, en vendant des projets B2B et en pilotant des projets client de bout en bout. Pendant mon mandat, Taker a remporté le Prix de la meilleure étude d'ingénierie, remis par ALTEN, au Congrès National d'Été de la CNJE. En tant que Vice-Président du BDE d'EPITECH Marseille, j'ai animé les réunions hebdomadaires, suivi le budget et mis en place des partenariats avec des entreprises locales.</p>",
    "profile.ctaDownload": "Télécharger le CV",
    "education.title": "Parcours académique",
    "education.epitech.location": "Marseille, France",
    "education.epitech.program": "Diplôme d'établissement - Expert en Technologies de l'information (Bac +5)",
    "education.epitech.expected": "Prévu en 2028",
    "education.mcgill.location": "Montréal, Canada",
    "education.mcgill.program": "Certificat en management (parcours Bachelor)",
    "education.mcgill.expected": "Prévu en 2027",
    "education.hec.location": "Paris, France",
    "education.hec.program": "Certificat d'entrepreneuriat IA",
    "education.hec.status": "Obtenu en 2026",
    "education.earlier": "Scolarité antérieure à Singapour, en Australie et en France.",
    "experience.reactis.body": "Nouvelles fonctionnalités, optimisation des performances et corrections de bugs sur une application critique de maintenance aéronautique en Java. Tests unitaires et d'intégration, revues de code et travail en lien étroit avec le Product Owner, en Scrum.",
    "experience.reactis.tools": "Java, SQL, Neo4j, Python",
    "experience.barjane.body": "Seul point de contact informatique de l'entreprise. Rédaction du plan de reprise d'activité avec les prestataires, automatisation de processus métiers (macros Excel, Power Automate), audit et mise à jour des 3 sites web du groupe et participation au lancement d'un nouveau site.",
    "experience.barjane.tools": "Excel VBA, Power Automate, JavaScript, HTML, CSS, SQL, WordPress",
    "experience.cpam.body": "Migration de Java 6 vers Java 8 d'un outil de calcul des droits des assurés. Correction de vulnérabilités repérées avec SonarQube et tests unitaires JUnit : 70 % de couverture sur un module, 52 % sur un autre.",
    "experience.cpam.tools": "Java, JUnit, SQL, Python, Git, SonarQube, SoapUI",
    "cert.title": "Certifications et résultats",
    "cert.mantu.meta": "Mantu · Délivré nov 2025",
    "cert.oxford.meta": "Oxford, Royaume-Uni · Délivré juil 2022",
    "cert.toefl.meta": "TOEFL iBT · Score 105 · Délivré juin 2025",
    "community.title": "Leadership et bénévolat",
    "community.bde.title": "Vice-président du BDE - EPITECH Marseille",
    "community.bde.meta": "EPITECH - Institut européen de technologie · mai 2025 - mars 2026 (11 mois) · Éducation",
    "community.bde.detail1": "Organisation d'événements étudiants (soirées, intégrations, LAN) pour renforcer la cohésion du campus.",
    "community.bde.detail2": "Gestion du bureau BDE, animation des réunions hebdomadaires et coordination avec l'administration.",
    "community.bde.detail3": "Planification des priorités annuelles, suivi budgétaire et partenariats locaux.",
    "community.bde.detail4": "Gestion de la communication et du contenu visuel pour la vie étudiante.",
    "community.bde.impact2": "Mise en place de partenariats locaux.",
    "community.cobra.title": "Responsable des Coding Clubs & Camps (Cobra Keeper) - EPITECH Marseille",
    "community.cobra.meta": "EPITECH - Institut européen de technologie · jan 2025 - 2026 · Éducation",
    "community.cobra.detail1": "Organisation de 34 ateliers pour initier plus de 901 participants à la programmation (Python, JavaScript, Lua, Unity, Arduino, C et d'autres).",
    "community.cobra.detail2": "Animation et coordination de l'équipe d'animateurs, et aide à la création du serveur Discord de l'équipe pour en faire une communauté d'entraide.",
    "community.cobra.detail3": "Co-conception de nouveaux sujets d'ateliers avec l'équipe pédagogique et organisation des journées portes ouvertes de l'école.",
    "community.planete.title": "Bénévole - Planète Perles (Les Perles de la Côte Bleue)",
    "community.planete.meta": "Depuis sept. 2018 · Environnement",
    "community.bootcamp.title": "Bénévole - Bootcamp Côte Bleue",
    "community.bootcamp.meta": "Depuis sept. 2018 · Sport et vie associative",
    "projects.jeb.title": "JEB Incubator - Survivor Seminar EPITECH",
    "projects.jeb.meta": "sept 2025 · Associé à EPITECH - Institut européen de technologie",
    "projects.jeb.body": "Une plateforme web livrée en 21 jours pour un brief client simulé par EPITECH. Elle valorise les projets d'un incubateur et met en relation startups, investisseurs et partenaires.",
    "projects.jeb.detail1": "Création de pages catalogue, espaces startup, messagerie interne, actualités et calendrier d'événements.",
    "projects.jeb.detail2": "Implémentation d'un backend complet avec opérations CRUD et intégration base de données avec une API existante.",
    "projects.jeb.detail3": "Développement d'un frontend responsive et accessible, avec back-office admin pour contenu, utilisateurs et statistiques.",
    "projects.jeb.detail4": "Travail en mode agile avec des retours réguliers du client simulé et des exigences qui évoluaient.",
    "projects.jeb.impact1": "Note A pour la livraison du projet.",
    "projects.jeb.impact2": "Solution fonctionnelle livrée dans un délai court.",
    "projects.jeb.impact3": "Renforcement des compétences fullstack, UX/UI, gestion client et collaboration agile.",
    "projects.jeb.stack": "Vite, Vue.js, Django, Python, Docker, GitHub Actions",
    "projects.hackathon.title": "Hackathon KEDGE Business School x EPITECH",
    "projects.hackathon.meta": "mars 2025 - avril 2025 · Associé à EPITECH - Institut européen de technologie",
    "projects.hackathon.body": "Contribution à la résolution d'un challenge business pour Biotech One en combinant technique, analyse de marché et stratégie.",
    "projects.hackathon.detail1": "Analyse de la rentabilité des ingrédients pour recommander la meilleure option économique.",
    "projects.hackathon.detail2": "Études de marché et analyse concurrentielle pour identifier tendances, opportunités et besoins clients.",
    "projects.hackathon.detail3": "Collecte de la Voix du Client via interviews et retours terrain.",
    "projects.hackathon.detail4": "Construction d'un modèle business complet incluant SWOT, proposition de valeur, cibles et estimations de coûts.",
    "projects.hackathon.impact1": "Remise d'un rapport stratégique complet à Biotech One en fin de hackathon.",
    "skills.technical": "Technique",
    "skills.technical.item1": "TypeScript, JavaScript, Rust, Java, Python, C, C++, SQL",
    "skills.technical.item2": "Web : React, Next.js, NestJS, Vue.js, FastAPI, Django",
    "skills.technical.item3": "Tauri, PostgreSQL, Docker, Git, GitHub Actions, SonarQube",
    "skills.professional": "Professionnel",
    "skills.professional.item1": "Product ownership : roadmap, backlog, MoSCoW, critères d'acceptation",
    "skills.professional.item2": "Management d'équipe et relation client",
    "skills.professional.item3": "Livraison agile avec GitHub Projects, revues et jalons",
    "skills.languages": "Langues",
    "skills.languages.item1": "Anglais (bilingue)",
    "skills.languages.item2": "Français (bilingue)",
    "skills.languages.item3": "Espagnol (niveau professionnel limité)",
    "skills.languages.item4": "Chinois (niveau débutant)",
    "skills.title": "Aperçu des compétences",
    "meta.title.projects": "Arnaud Jouan | Projets",
    "meta.description.projects": "Un aperçu détaillé des projets EPITECH d'Arnaud Jouan sur les trois années.",
    "projectsPage.intro": "Un aperçu de ce que j'ai construit et de la partie dont je me suis occupé. Nexum mêle rôle de Product Owner et code, Meridian est mon projet full-stack en solo, et JEB Incubator, Milo et les projets EPITECH couvrent le web, l'IA et le C++.",
    "projectsPage.whatIBuilt": "Mon rôle",
    "projectsPage.results": "Résultats",
    "projectsPage.clientKicker": "Projet client simulé · EPITECH",
    "projectsPage.viewRepo": "Voir le dépôt",
    "common.repoLink": "Dépôt",
    "githubPage.title": "Derniers dépôts GitHub",
    "githubPage.loading": "Chargement des dépôts…",
    "contact.vcard": "Enregistrer le contact",
    "notfound.title": "Page introuvable",
    "notfound.body": "La page que vous cherchez n'existe pas ou a été déplacée. Revenons sur la bonne voie.",
    "proj.meridian.kicker": "Projet solo · En cours",
    "proj.meridian.title": "Meridian",
    "proj.meridian.oneliner": "Un système de gestion de navires et de conteneurs pour les petits transporteurs maritimes. Navires, ports, conteneurs et voyages fonctionnent déjà de bout en bout, avec tests unitaires et CI.",
    "proj.meridian.stack": "TypeScript, NestJS, Prisma, PostgreSQL, Next.js, Docker",
    "proj.meridian.about": "Les petits transporteurs régionaux peuvent rarement justifier un logiciel de logistique d'entreprise coûteux. Meridian est une alternative open source et auto-hébergeable : une API REST NestJS sur PostgreSQL, et une application web Next.js dans un même monorepo TypeScript, avec la base de données sous Docker.",
    "proj.meridian.role": "J'y travaille seul, du schéma de base de données aux pages web. Chaque fonctionnalité passe par sa propre branche et sa pull request, et la CI lance le lint, les tests et le build.",
    "proj.meridian.status": "Les données de base et les voyages avec escales ordonnées sont terminés. Prochaines étapes : les événements de suivi des conteneurs, puis une carte en direct.",
    "proj.nexum.title": "Nexum",
    "proj.nexum.oneliner": "Un centre de contrôle no-code qui bascule tout ton setup PC (volume, luminosité, lumières, applis, jeux) en un clic. Projet innovant Epitech (EIP), mené par une équipe de cinq de juillet 2026 à juillet 2027.",
    "proj.nexum.meta": "Product Owner et développeur · juil. 2026 - juil. 2027 (en cours)",
    "proj.nexum.stack": "Rust, Tauri 2, React, TypeScript, SQLite, GitHub Projects",
    "projectsPage.problem": "Le problème et pour qui",
    "proj.nexum.problem": "Passer du travail au jeu, au stream ou à une soirée calme oblige à régler une dizaine de choses à la main, et chaque marque impose sa propre appli. Nexum est conçu autour de trois personas : Léo, joueur compétitif qui veut zéro temps de préparation ; Maxime, streamer qui veut lancer son live en un clic ; et Sarah, développeuse en télétravail qui veut séparer nettement pro et perso.",
    "proj.nexum.role": "En tant que Product Owner, je porte la roadmap, le backlog et les jalons, et je mène les suivis avec le mentor. En tant que développeur, je travaille en Rust et en TypeScript : actions système sur macOS (volume, luminosité, médias, fenêtres), commandes vocales push-to-talk avec transcription Whisper en local, et nouvelles tentatives et délais maximaux pour chaque action dans le moteur.",
    "projectsPage.prioritise": "Comment on priorise",
    "proj.nexum.prio1": "Chaque fonctionnalité de la bêta est classée en MoSCoW : un Must bloque la bêta, un Could saute si le temps manque.",
    "proj.nexum.prio2": "Une règle de cadrage : mieux vaut 9 fonctionnalités qui marchent à 100 % en live que 30 à moitié. La démo finale devant le jury se fait en direct, la vidéo est interdite.",
    "proj.nexum.prio3": "Volontairement sortis de la bêta : le support macOS, les vrais périphériques RGB, le paiement sur la marketplace, l'appli mobile complète et les launchers Epic/GOG. Philips Hue reste le seul effet matériel réel de la démo.",
    "projectsPage.backlog": "Extraits du backlog",
    "proj.nexum.story1": "<strong>En tant que Sarah</strong>, je veux créer un mode Chill sans écrire de code, pour retrouver mon setup du soir en un clic.",
    "proj.nexum.story1.ac": "Critères : un nouvel utilisateur crée et sauvegarde un mode de 3 étapes ou plus en moins de 3 minutes · le mode est toujours là après redémarrage · l'éditeur ne propose que des actions autorisées, aucune injection de code possible.",
    "proj.nexum.story2": "<strong>En tant que Maxime</strong>, je veux que mon mode Direct change mes lumières Philips Hue, pour installer ma scène de stream en un clic.",
    "proj.nexum.story2.ac": "Critères : activer le mode change physiquement une vraie lampe Hue devant le jury · sans pont Hue, l'étape est signalée incompatible, sans crash · moins de 2 secondes entre l'activation et le changement de lumière.",
    "proj.nexum.story3": "<strong>En tant que Léo</strong>, je veux décrire une session en une phrase et obtenir un mode prêt à l'emploi.",
    "proj.nexum.story3.ac": "Critères : « prépare-moi une session Valorant tranquille ce soir » produit un mode cohérent avec des actions valides · le mode généré passe le contrôle d'allowlist avant toute exécution · aucune sortie de l'IA ne s'exécute sans validation.",
    "projectsPage.teamWork": "Comment l'équipe travaille",
    "proj.nexum.team1": "J'ai mis en place le board GitHub Projects (À faire, En cours, Revue, Terminé) avec quatre jalons calqués sur les phases de l'EIP. En décembre 2026, le backlog comptait 198 issues, dont 114 terminées.",
    "proj.nexum.team2": "Chaque tâche a sa propre branche, et rien n'arrive sur main sans relecture et validation d'un autre membre.",
    "proj.nexum.team3": "Des rôles clairs : un développeur front principal, deux développeurs back, un responsable business et KPI, et moi en Product Owner.",
    "proj.nexum.team4": "Des suivis avec le mentor toutes les six semaines, chacun devant montrer une progression mesurable.",
    "projectsPage.aiSecurity": "IA et sécurité dès la conception",
    "proj.nexum.ai1": "Mode-as-Code : l'utilisateur décrit un mode en une phrase. L'IA ne renvoie que des données déclaratives, vérifiées contre une allowlist avant toute exécution. Elle ne génère jamais de code exécutable.",
    "proj.nexum.ai2": "Les modes partagés sur la marketplace passent par une analyse statique et reçoivent un score de risque avant de pouvoir être importés.",
    "proj.nexum.ai3": "Pour la commande vocale, j'ai choisi la transcription Whisper en local : gratuite, hors ligne, et aucun son ne quitte l'ordinateur de l'utilisateur.",
    "projectsPage.status": "Où en est le projet",
    "proj.nexum.status": "En décembre 2026, le cœur de l'appli fonctionne et nous construisons la bêta. Un premier questionnaire (13 réponses) nous a amenés à centrer la bêta sur le travail ; des entretiens utilisateurs viendront ensuite confirmer ou corriger ce choix. Le premier plan de bêta-test est attendu en février 2027 et la démo live devant le jury en juillet 2027.",
    "projectsPage.website": "Site web",
    "community.networks.title": "Réseaux Junior-Entreprise et Epitech",
    "community.networks.meta": "2026 - 2027 · Rôles actuels",
    "community.networks.detail1": "Responsable communication de Junior-Entreprises Méditerranée, le réseau régional.",
    "community.networks.detail2": "Émissaire au Canada de la CNJE, la Confédération nationale des Junior-Entreprises.",
    "community.networks.detail3": "Ambassadeur Epitech International à McGill.",
    "community.taker.title": "Directeur régional, puis conseiller stratégique - Junior Conseil Taker (Marseille)",
    "community.taker.meta": "Junior-Entreprise · Juil. 2025 - présent · Développement commercial, puis direction régionale",
    "community.taker.detail1": "Création de l'antenne marseillaise de Taker à partir de zéro, jusqu'à une équipe de 11 membres.",
    "community.taker.detail2": "Débuts en tant que Chargé d'Affaires avant de devenir Directeur Régional, avec aussi un rôle sur le système d'information.",
    "community.taker.detail3": "Accueil et co-organisation du concours de prospection JEM × Mantu sur le campus d'Epitech Marseille (22 mai 2026) : équipes mixtes des Junior-Entreprises de la région et consultants Mantu, clôturé par une remise des prix.",
    "community.taker.detail4": "Représentation de Taker dans le réseau régional des Junior-Entreprises, notamment au conseil du 6 avril 2026.",
    "community.taker.detail5": "Formation du responsable communication qui a pris le relais après moi.",
    "community.taker.impact1": "Taker a remporté le Prix de la meilleure étude d'ingénierie, remis par ALTEN, au Congrès National d'Été 2026 de la CNJE (5-7 juin, 1 200 étudiants de plus de 100 écoles).",
    "community.taker.impact2": "Participation aux congrès nationaux (CNE et CNH) avec l'équipe Taker.",
    "community.taker.impact3": "Une équipe de 11 membres et une antenne désormais installée dans le paysage économique et Junior-Entreprise marseillais.",
    "community.planete.body": "Nettoyages de plages et d'espaces naturels sur la Côte Bleue, et sensibilisation de groupes d'enfants à l'environnement.",
    "community.bootcamp.body": "Création du site du bootcamp, montage de ses vidéos YouTube et gestion de ses réseaux sociaux pour faire grandir la communauté.",
    "projectsPage.businessKicker": "Cas business · Client réel",
    "projectsPage.whatIDid": "Ce que j'ai fait",
    "community.cobra.detail4": "Passation du rôle à un successeur formé en fin d'année.",
    "projectsPage.aiKicker": "Produit IA · HEC Paris",
    "proj.milo.title": "Milo - Plateforme e-santé",
    "proj.milo.oneliner": "Une application e-santé augmentée par l'IA qui améliore l'observance des traitements chroniques grâce à un suivi automatisé et une coordination des soins plus fluide.",
    "proj.milo.meta": "2026 · Co-développé en équipe pluridisciplinaire dans le cadre du Certificat AI Entrepreneurship d'HEC Paris",
    "proj.milo.detail1": "Recherche utilisateur et Lean Startup : entretiens terrain pour cartographier les frictions des patients et valider le besoin marché avant tout développement.",
    "proj.milo.detail2": "Product management et MVP IA : conception d'un prototype fonctionnel augmenté par l'IA qui automatise les rappels personnalisés et facilite la communication avec les soignants.",
    "proj.milo.detail3": "Go-to-market et pitch : modélisation d'un business model viable et soutenance du pitch final devant un jury d'investisseurs sur le campus d'HEC Paris.",
    "education.hec.project": "Projet : Milo, un MVP e-santé augmenté par l'IA",
    "nav.home": "Accueil",
    "nav.back": "Retour à l'accueil",
    "nav.fullProfile": "Profil complet",
    "nav.allProjects": "Tous les projets",
    "projectsPage.title": "Projets",
    "projectsPage.year1": "1re année",
    "projectsPage.year2": "2e année",
    "projectsPage.year3": "3e année",
    "projectsPage.fullIndex.title": "Tous les projets EPITECH",
    "proj.meridian.shotAlt": "Page des conteneurs de Meridian : un tableau avec leur type, leur statut, leur navire et leur port",
    "contact.title": "Prochaine étape : votre équipe ?",
    "contact.email": "M'écrire",
    "experience.title.profile": "Stages",
    "profile.ctaProjects": "Voir mes projets",
    "experience.reactis.when": "Mars - août 2026",
    "experience.reactis.what": "Développeur logiciel",
    "experience.barjane.when": "Sept. 2025 - fév. 2026",
    "experience.barjane.what": "Référent IT interne",
    "experience.cpam.when": "Sept. - déc. 2024",
    "experience.cpam.what": "Développeur Java",
    "githubPage.error": "Impossible de charger les dépôts pour le moment.",
    "githubPage.all": "Voir tous les dépôts sur GitHub",
  },
};

// Look up a translation for the language currently applied to <html>.
function tr(key) {
  const text = (translations[document.documentElement.lang] || translations.en)[key] || key;
  // French keeps a non-breaking space before : ; ? and !
  return document.documentElement.lang === "fr" ? text.replace(/ ([:;?!])/g, "\u00a0$1") : text;
}

function applyTranslations(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (el.dataset.i18nAttr) {
      el.setAttribute(el.dataset.i18nAttr, tr(el.dataset.i18n));
    } else {
      el.textContent = tr(el.dataset.i18n);
    }
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = tr(el.dataset.i18nHtml);
  });
  // Screenshots that exist in both languages.
  document.querySelectorAll("img[data-src-fr]").forEach((img) => {
    const src = lang === "fr" ? img.dataset.srcFr : img.dataset.srcEn;
    if (img.getAttribute("src") !== src) img.src = src;
  });
  // Each language has its own CV.
  document.querySelectorAll("a[data-href-fr]").forEach((a) => { a.href = lang === "fr" ? a.dataset.hrefFr : a.dataset.hrefEn; });
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
}

let savedLang = null;
try {
  savedLang = localStorage.getItem(LANGUAGE_KEY);
} catch {}
if (savedLang !== "en" && savedLang !== "fr") {
  savedLang = navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}
applyTranslations(savedLang);

document.querySelectorAll("[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyTranslations(btn.dataset.lang);
    try {
      localStorage.setItem(LANGUAGE_KEY, btn.dataset.lang);
    } catch {}
  });
});

// Profile globe: the homepage's night globe, small and turning. Drag to spin it.
(function initGlobe() {
  const canvas = document.getElementById("earthGlobe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const RAD = Math.PI / 180;
  const vec = (lon, lat) => [
    Math.cos(lat * RAD) * Math.cos(lon * RAD),
    Math.cos(lat * RAD) * Math.sin(lon * RAD),
    Math.sin(lat * RAD),
  ];
  const STOPS = [
    ["singapore", vec(103.82, 1.35), 14],
    ["vietnam", vec(108.28, 14.06), -12],
    ["australia", vec(149.13, -35.28), 12],
    ["france", vec(5.37, 43.3), 12],
    ["montreal", vec(-73.57, 45.5), 12],
  ];
  const land = ((window.WORLD_GEOJSON || {}).features || []).flatMap(({ geometry }) =>
    (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates).map((rings) =>
      rings[0].map(([lon, lat]) => vec(lon, lat))
    )
  );
  // The route, as points along the great circles between the stops.
  const track = [];
  STOPS.slice(1).forEach(([, b], i) => {
    const a = STOPS[i][1];
    const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
    for (let k = 0; k <= 48; k += 1) {
      const wa = Math.sin((1 - k / 48) * angle) / Math.sin(angle);
      const wb = Math.sin((k / 48) * angle) / Math.sin(angle);
      track.push(a.map((v, j) => v * wa + b[j] * wb));
    }
  });

  let lon = 112;
  let lat = 12;
  let grab = null;

  function draw() {
    const size = canvas.clientWidth;
    if (!size) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(size * dpr)) {
      canvas.width = canvas.height = Math.round(size * dpr);
    }
    const c = size / 2;
    const R = size * 0.41;
    const [fx, fy, fz] = vec(lon, lat);
    const rx = -Math.sin(lon * RAD);
    const ry = Math.cos(lon * RAD);
    const ux = -Math.sin(lat * RAD) * Math.cos(lon * RAD);
    const uy = -Math.sin(lat * RAD) * Math.sin(lon * RAD);
    const uz = Math.cos(lat * RAD);
    const depth = (v) => v[0] * fx + v[1] * fy + v[2] * fz;
    const px = (v) => v[0] * rx + v[1] * ry;
    const py = (v) => v[0] * ux + v[1] * uy + v[2] * uz;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    const dawn = ctx.createRadialGradient(c, c, R * 0.98, c, c, c);
    dawn.addColorStop(0, "rgba(255,150,40,0.55)");
    dawn.addColorStop(0.35, "rgba(230,110,30,0.16)");
    dawn.addColorStop(1, "rgba(230,110,30,0)");
    ctx.fillStyle = dawn;
    ctx.fillRect(0, 0, size, size);
    ctx.beginPath();
    ctx.arc(c, c, R, 0, Math.PI * 2);
    ctx.fillStyle = "#100d08";
    ctx.fill();

    ctx.lineJoin = ctx.lineCap = "round";
    ctx.fillStyle = "rgba(255,178,36,0.17)";
    ctx.strokeStyle = "rgba(255,200,110,0.5)";
    ctx.lineWidth = 0.8;
    land.forEach((ring) => {
      let any = false;
      ctx.beginPath();
      ring.forEach((v) => {
        let x = px(v);
        let y = py(v);
        if (depth(v) > 0) {
          any = true;
        } else {
          // Past the horizon: slide the point onto the edge so shapes stay closed.
          const l = Math.hypot(x, y) || 1;
          x /= l;
          y /= l;
        }
        ctx.lineTo(c + R * x, c - R * y);
      });
      if (any) {
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    });

    ctx.beginPath();
    let open = false;
    track.forEach((v) => {
      const seen = depth(v) > 0;
      if (seen) ctx[open ? "lineTo" : "moveTo"](c + R * px(v), c - R * py(v));
      open = seen;
    });
    ctx.strokeStyle = "#ffb224";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = '600 15px "Space Grotesk", sans-serif';
    ctx.textBaseline = "middle";
    STOPS.forEach(([name, v, lift]) => {
      if (depth(v) < 0.08) return;
      const x = c + R * px(v);
      const y = c - R * py(v);
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffb224";
      ctx.fill();
      const left = x > size * 0.66;
      ctx.textAlign = left ? "right" : "left";
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#100d08";
      ctx.strokeText(tr("place." + name), x + (left ? -12 : 12), y + lift);
      ctx.fillStyle = "#f5efe4";
      ctx.fillText(tr("place." + name), x + (left ? -12 : 12), y + lift);
    });
  }

  let visible = false;
  let frame = 0;
  let last = 0;
  function tick(now) {
    frame = visible && !reduced.matches ? requestAnimationFrame(tick) : 0;
    if (now - last < 30) return; // about 30 frames a second is enough here
    if (!grab) lon += Math.min(now - last, 60) * 0.006;
    last = now;
    draw();
  }
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(tick);
  }).observe(canvas);

  canvas.addEventListener("pointerdown", (e) => {
    grab = [e.clientX, e.clientY];
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!grab) return;
    lon -= (e.clientX - grab[0]) * 0.3;
    lat = Math.max(-70, Math.min(70, lat + (e.clientY - grab[1]) * 0.2));
    grab = [e.clientX, e.clientY];
    if (reduced.matches) draw();
  });
  ["pointerup", "pointercancel"].forEach((type) => canvas.addEventListener(type, () => (grab = null)));
  addEventListener("resize", draw);
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["lang"] });
  document.fonts.ready.then(draw);
})();

// Live list of recent repositories (projects.html).
(function initRepos() {
  const list = document.getElementById("github-repos");
  if (!list) return;
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const link = (href, key) => {
    const a = make("a", tr(key));
    a.href = href;
    a.dataset.i18n = key;
    return a;
  };
  fetch("https://api.github.com/users/Arjouan/repos?sort=updated&per_page=6")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((repos) => {
      list.replaceChildren(
        ...repos.map((repo) => {
          const row = make("article", "", "row");
          const text = make("div");
          if (repo.description) text.append(make("p", repo.description));
          if (repo.language) text.append(make("p", repo.language, "tools"));
          row.append(make("h3", repo.name), text, link(repo.html_url, "common.repoLink"));
          return row;
        })
      );
    })
    .catch(() => {
      const note = make("p", tr("githubPage.error"));
      note.dataset.i18n = "githubPage.error";
      list.replaceChildren(note, link("https://github.com/Arjouan", "githubPage.all"));
    });
})();

// Offline cache (https or localhost only).
if ("serviceWorker" in navigator && isSecureContext) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
