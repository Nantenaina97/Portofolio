/* ====== À MODIFIER : vos liens et informations ====== */
const CONFIG={
  github:"Nantenaina97", // ex. "mon-pseudo" (active les liens GitHub, les stats et le graphique)
  linkedin:"",          // ex. "https://www.linkedin.com/in/mon-profil"
  email:"mamynantenaina3397@gmail.com",
  phone:"+261330730033",
  formspree:""          // ex. "https://formspree.io/f/xxxxxxx" (sinon le formulaire ouvre votre messagerie)
};
/* Chaque projet : gh = lien du dépôt (ex. "https://github.com/pseudo/PharmaGest"), demo = lien de démo (facultatif) */
const PROJECTS=[
{id:1,cat:"mobile",title:"Agence de location — réservation en ligne",stack:["Node.js","React Native","MySQL"],gh:"",demo:"",
 fr:["Système de réservation en ligne et suivi des contrats clients.","Mise en place d'un système de réservation en ligne pour une agence de location, avec un suivi des contrats clients optimisé et une meilleure satisfaction client."],
 en:["Online booking system and customer contract tracking.","Online booking system for a rental agency, with optimised customer contract tracking and improved customer satisfaction."]},
{id:2,cat:"web",title:"Plateforme numérique agricole",stack:["Node.js","React Native","MySQL","Laravel","Django"],gh:"https://github.com/Nantenaina97/Tanimbary",demo:"",
 fr:["Plateforme numérique pour améliorer la productivité agricole.","Mise en œuvre d'une plateforme numérique pour l'exploitation agricole, puis refonte avec Laravel (contrôleur) et Django (modèle, base de données, Machine Learning)."],
 en:["Digital platform to improve farm productivity.","Digital platform for farm management, later rebuilt with Laravel (controller) and Django (model, database, Machine Learning)."]},
{id:3,cat:"web",title:"Plateforme de mise en relation",stack:["JSP","MySQL"],gh:"",demo:"",
 fr:["Site de rencontre : mise en relation en ligne.","Supervision d'une plateforme de mise en relation en ligne et pilotage des équipes techniques et marketing."],
 en:["Dating site: online matchmaking.","Supervision of an online matchmaking platform and coordination of the technical and marketing teams."]},
{id:4,cat:"web",title:"Plateforme de santé numérique",stack:[],gh:"",demo:"",
 fr:["Rendez-vous, dossier patient, pharmacie et suivi personnel.","Projet de plateforme de santé numérique présenté devant jury : prise de rendez-vous, dossier patient, pharmacie et suivi personnel."],
 en:["Appointments, patient records, pharmacy and personal follow-up.","Digital health platform presented to a jury: appointment booking, patient records, pharmacy and personal follow-up."]},
{id:5,cat:"web",title:"PharmaGest",stack:["Django","Python"],gh:"https://github.com/Nantenaina97/pharmaGest",demo:"",
 fr:["Application Django de gestion de pharmacie.","Application web Django pour la gestion d'une pharmacie."],
 en:["Django pharmacy management app.","Django web application for pharmacy management."]},
{id:6,cat:"web",title:"Gestion de tournois",stack:["Spring Boot","Angular"],gh:"https://github.com/Nantenaina97/Tournois",demo:"",
 fr:["Gestion de tournois : API Spring Boot et interface Angular.","Application de gestion de tournois : backend Spring Boot migré vers une interface Angular."],
 en:["Tournament management: Spring Boot API and Angular UI.","Tournament management application: Spring Boot backend with an Angular front end."]},
{id:7,cat:"acad",title:"Les policiers et le voleur",stack:["Python","PySide6","Minimax"],gh:"",demo:"",
 fr:["Jeu de bureau avec IA Minimax (3 policiers contre 1 voleur).","Jeu de bureau en Python/PySide6 : 3 policiers contre 1 voleur, 60 tours, avec une IA basée sur l'algorithme Minimax."],
 en:["Desktop game with a Minimax AI (3 cops vs 1 thief).","Python/PySide6 desktop game: 3 cops vs 1 thief, 60 turns, driven by a Minimax AI."]},
{id:8,cat:"data",title:"Analyse de sentiments de tweets",stack:["Python","Sentiment140","ACP","K-means","KNN"],gh:"",demo:"",
 fr:["Classification de sentiments sur le jeu Sentiment140.","Mini-projet Data Science : analyse et classification de sentiments dans les tweets (ACP, K-means, KNN / arbre de décision)."],
 en:["Sentiment classification on the Sentiment140 dataset.","Data Science mini-project: sentiment analysis and classification of tweets (PCA, K-means, KNN / decision tree)."]},
{id:9,cat:"web",title:"Projet SaaS",stack:["Laravel"],gh:"",demo:"",
 fr:["Application SaaS développée avec Laravel.","Application SaaS Laravel avec gestion de campagnes."],
 en:["SaaS application built with Laravel.","Laravel SaaS application with campaign management."]},
{id:10,cat:"web",title:"TravelO",stack:["Node.js","Express.js"],gh:"",demo:"",
 fr:["Projet logiciel avec API Node.js / Express.","TravelO : projet logiciel dont le backend repose sur Node.js et Express."],
 en:["Software project with a Node.js / Express API.","TravelO: software project with a Node.js and Express backend."]},
{id:11,cat:"acad",title:"SUB — trafic en temps réel",stack:["Design Thinking"],gh:"",demo:"",
 fr:["Infos trafic en temps réel pour les étudiants en bus.","Projet de Design Thinking : informations de trafic en temps réel pour les étudiants qui prennent le bus à Antananarivo."],
 en:["Real-time traffic info for students riding the bus.","Design Thinking project: real-time traffic information for students taking the bus in Antananarivo."]},
{id:12,cat:"acad",title:"TD Design Patterns",stack:["Java"],gh:"",demo:"",
 fr:["Patterns de création et de comportement en Java.","Travaux dirigés sur les design patterns de création et de comportement, appliqués à un labyrinthe en Java."],
 en:["Creational and behavioural patterns in Java.","Design pattern exercises (creational and behavioural) applied to a maze in Java."]},
{id:13,cat:"acad",title:"AES-128 programmé à la main",stack:["Python","Cryptographie"],gh:"",demo:"",
 fr:["Chiffrement AES-128 et modes de chiffrement (CFB).","Implémentation d'AES-128 en Python sans bibliothèque, avec les modes de chiffrement (IV, CFB)."],
 en:["AES-128 encryption and cipher modes (CFB).","AES-128 implemented in Python without libraries, including cipher modes (IV, CFB)."]},
{id:14,cat:"web",title:"Parking — plan, places et parking",stack:["Spring Boot"],gh:"https://github.com/Nantenaina97/Parking",demo:"",
 fr:["Application Spring Boot de gestion de parking.","Application Spring Boot de gestion de parking avec les pages Plan, Place et Parking."],
 en:["Spring Boot parking management app.","Spring Boot parking management application with Plan, Place and Parking pages."]},
{id:15,cat:"acad",title:"Projet transversal",stack:[],gh:"https://github.com/Nantenaina97/Projet_Transversale",demo:"",
 fr:["Projet transversal du parcours Génie logiciel.","Projet transversal réalisé dans le cadre du parcours Génie logiciel."],
 en:["Cross-disciplinary Software Engineering project.","Cross-disciplinary project carried out during the Software Engineering programme."]}
];
const SKILLS=[["Backend",["Spring Boot","Laravel","Node.js / Express.js","Django"]],["Mobile & Front",["React Native","Angular","HTML / CSS / JS"]],["Bases de données",["PostgreSQL","MySQL","SQLite"]],["Outils",["Docker","API REST","Git / GitHub","Maven"]],["Data / IA",["Python","Machine Learning","ACP · K-means · KNN"]]];
const PATH=[
{y:"2026 – …",fr:["L3 Génie logiciel","ESMIA"],en:["BSc year 3, Software Engineering","ESMIA"]},
{y:"2025 – 2026",fr:["L2 SIO (Services Informatiques aux Organisations)","ESMIA"],en:["BSc year 2, IT Services for Organisations","ESMIA"]},
{y:"2024 – 2025",fr:["L1 SIO (Services Informatiques aux Organisations)","ESMIA"],en:["BSc year 1, IT Services for Organisations","ESMIA"]},
{y:"2023 – 2024",fr:["Baccalauréat série S","Lycée Moderne Ampefiloha (LMA)"],en:["Baccalauréat, science stream","Lycée Moderne Ampefiloha (LMA)"]}];
const SERVICES=[
{fr:["Développement web","Sites et applications web avec Laravel, Django, Node.js ou Spring Boot."],en:["Web development","Websites and web apps with Laravel, Django, Node.js or Spring Boot."]},
{fr:["Application mobile","Applications mobiles avec React Native."],en:["Mobile apps","Mobile applications with React Native."]},
{fr:["API REST","Conception et développement d'API REST documentées."],en:["REST APIs","Design and development of documented REST APIs."]},
{fr:["Base de données","Modélisation et gestion avec MySQL, PostgreSQL, SQLite."],en:["Databases","Modelling and management with MySQL, PostgreSQL, SQLite."]},
{fr:["Analyse de données","Nettoyage, analyse et modèles de Machine Learning en Python."],en:["Data analysis","Cleaning, analysis and Machine Learning models in Python."]}];
const NOTES=[
{fr:["Erreur 403 avec Spring Security","Un 403 sur un POST vient souvent du jeton CSRF manquant ou d'une route absente de la configuration d'autorisation (permitAll). Vérifiez ces deux points en premier."],en:["403 error with Spring Security","A 403 on a POST is often a missing CSRF token or a route missing from the authorization config (permitAll). Check these two first."]},
{fr:["Erreur dotenv au lancement de Django","Si runserver échoue sur dotenv, installez python-dotenv dans l'environnement virtuel actif (pip install python-dotenv) puis relancez."],en:["dotenv error when starting Django","If runserver fails on dotenv, install python-dotenv in the active virtual environment (pip install python-dotenv) and run it again."]}];
const REVIEWS=[{n:"[Nom]",r:"[Enseignant / Camarade / Client]",fr:"[Ajoutez ici une recommandation.]",en:"[Add a recommendation here.]"}];
const PHRASES={fr:["Je conçois des applications fiables.","Je transforme des besoins en systèmes d'information.","J'optimise les processus des organisations."],en:["I build reliable applications.","I turn needs into information systems.","I optimise organisations' processes."]};
const T={fr:{n_about:"À propos",n_skills:"Compétences",n_projects:"Projets",n_path:"Parcours",n_services:"Services",n_contact:"Contact",n_notes:"Notes techniques",n_reviews:"Recommandations",role:"Étudiant en L3 Génie logiciel · ESMIA, Antananarivo",cta1:"Voir mes projets",cta2:"Télécharger mon CV",cta3:"Me contacter",
about:"Étudiant en Licence 3 SIO, spécialité Génie logiciel, je mets en pratique mes compétences en développement d'applications et en conception de systèmes d'information. Curieux et rigoureux, je contribue à la fiabilité des solutions logicielles et à l'optimisation des processus informatiques.",
st1:"projets",st2:"technologies",st3:"ans d'études",qt:"Qualités",ht:"Loisirs",q:["Intègre et dynamique","Aisance relationnelle","Écoute et analyse","Communication"],h:["Voyage et randonnée","Football","Musique"],
search:"Rechercher un projet…",none:"Aucun projet ne correspond.",all:"Tous",web:"Web",mobile:"Mobile",data:"Data / IA",acad:"Académique",code:"Code GitHub",demo:"Démo",noLink:"Lien à ajouter dans js/data.js",close:"Fermer",
cvopen:"Ouvrir dans un onglet",cvfail:"Aperçu indisponible : téléchargez le CV avec le bouton ci-dessus.",ctext:"Une question, un projet, un stage ? Écrivez-moi.",fname:"Nom",femail:"Email",fmsg:"Message",send:"Envoyer le message",sending:"Envoi en cours…",sent:"Message envoyé, merci !",ferr:"Complétez les trois champs avec un email valide.",fail:"Envoi impossible. Écrivez-moi directement par email.",top:"Retour en haut",
ghnone:"Ajoutez votre pseudo GitHub dans js/data.js (CONFIG.github) pour afficher vos statistiques.",repos:"dépôts",langs:"Langages principaux",latest:"Derniers dépôts",ghfail:"Impossible de charger GitHub pour le moment."},
en:{n_about:"About",n_skills:"Skills",n_projects:"Projects",n_path:"Path",n_services:"Services",n_contact:"Contact",n_notes:"Tech notes",n_reviews:"Recommendations",role:"Year-3 Software Engineering student · ESMIA, Antananarivo",cta1:"See my projects",cta2:"Download my CV",cta3:"Contact me",
about:"I'm a year-3 SIO student specialising in Software Engineering, putting my skills in application development and information-system design into practice. Curious and rigorous, I contribute to reliable software and to optimised IT processes.",
st1:"projects",st2:"technologies",st3:"years of study",qt:"Qualities",ht:"Hobbies",q:["Honest and dynamic","Interpersonal ease","Listening and analysis","Communication"],h:["Travel and hiking","Football","Music"],
search:"Search a project…",none:"No matching project.",all:"All",web:"Web",mobile:"Mobile",data:"Data / AI",acad:"Academic",code:"GitHub code",demo:"Demo",noLink:"Link to add in js/data.js",close:"Close",
cvopen:"Open in a new tab",cvfail:"Preview unavailable: download the CV with the button above.",ctext:"A question, a project, an internship? Write to me.",fname:"Name",femail:"Email",fmsg:"Message",send:"Send message",sending:"Sending…",sent:"Message sent, thank you!",ferr:"Fill in all three fields with a valid email.",fail:"Could not send. Please email me directly.",top:"Back to top",
ghnone:"Add your GitHub username in js/data.js (CONFIG.github) to show your stats.",repos:"repositories",langs:"Top languages",latest:"Latest repositories",ghfail:"Could not load GitHub right now."}};
