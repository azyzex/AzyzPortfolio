/**
 * French versions of the site's content. src/data/portfolio.ts stays the
 * source of truth (in English); this file only overrides the words.
 *
 * - Projects are keyed by `slug`, footnotes by `id`. Anything not listed here
 *   is shown in English, and `npm run dev` lists what is missing in the
 *   console (see useContent.ts).
 * - Proper names, product names and measured numbers are kept as they are.
 * - Recommendation quotes are not translated: they are the authors' own words.
 */

type ProjectText = {
  category: string;
  summary: string;
  details: string;
  role: string;
  lessons?: { title: string; text: string }[];
  codeNote?: string;
};

type FootnoteText = {
  title: string;
  context: string;
  note: string;
};

export const profileFr = {
  title: "Réseaux & sécurité des infrastructures",
  location: "Grombalia, Nabeul, Tunisie",
  bio: "Je suis en Mastère Professionnel Expert Réseau (sécurité des réseaux et des systèmes d'information) à l'ISIMa, diplômé en Génie Informatique avec un PFE soutenu avec mention Très Bien. Je conçois, automatise et sécurise des infrastructures, puis je les mets à l'épreuve en conditions réelles de panne et de charge pour prouver qu'elles tiennent : un stockage répliqué sur Kubernetes, un jumeau des opérations réseau, la détection de menaces à l'exécution, un cluster de stockage cassé exprès.",
  personalNote:
    "Je ne considère pas un projet comme terminé tant que je ne l'ai pas mesuré : un serveur coupé en plein test, un disque arraché, un test de charge qui tourne pendant ce temps. Je développe aussi des applications web et mobiles : des sites React et Next.js, des applications React Native et Flutter, des API et des tableaux de bord, d'un site e-commerce en production à un jeu multijoueur en temps réel. C'est par là que j'ai commencé, et je continue.",
  availability:
    "Ouvert aux offres d'emploi, stages, missions freelance, au télétravail, aux collaborations, aux opportunités académiques et au networking professionnel.",
};

export const courseFr = {
  summary:
    "Le cours né de mon projet de stage chez Sagemcom : mettre en place un serveur SFTP, s'authentifier en SSH et placer une interface web Flask devant, pour envoyer et transférer des fichiers en toute sécurité depuis un navigateur.",
};

/** Link labels that need translating; anything else (GitHub, LinkedIn…) is kept. */
export const linkLabelsFr: Record<string, string> = {
  Live: "En ligne",
  "Udemy Course": "Cours Udemy",
  "LinkedIn post": "Publication LinkedIn",
  "Report on LinkedIn": "Rapport sur LinkedIn",
};

/** Tags that are plain words rather than product names. */
export const tagsFr: Record<string, string> = {
  "QR join": "Accès par QR",
  "Chrome Extension": "Extension Chrome",
  "Local Detection": "Détection locale",
  "AI Safety": "Sécurité de l'IA",
  Camera: "Caméra",
  "Android UI": "Interface Android",
  "Embedded C/C++": "C/C++ embarqué",
  Sensors: "Capteurs",
  "Machine learning": "Apprentissage automatique",
  "Predictive maintenance": "Maintenance prédictive",
  "Hackathon prototype": "Prototype de hackathon",
  "Overlay networks": "Réseaux overlay",
  Enumeration: "Énumération",
  "SFTP server setup": "Mise en place d'un serveur SFTP",
  "SSH authentication": "Authentification SSH",
  "Flask upload interface": "Interface d'envoi Flask",
  "Secure file transfer": "Transfert de fichiers sécurisé",
};

export const projectsFr: Record<string, ProjectText> = {
  "ha-storage-platform": {
    category: "Infrastructure · DevSecOps",
    summary:
      "Une plateforme de fichiers qui garde 3 copies de chaque fichier et continue de les servir quand un serveur tombe, chaque panne étant testée à chaque push.",
    details:
      "GlusterFS garde chaque fichier sur trois nœuds (replica 3, déployé avec Ansible) ; une application FastAPI et React tourne sur Kubernetes (k3s) avec PostgreSQL pour les métadonnées, derrière Traefik, avec des NetworkPolicies, des conteneurs non-root en lecture seule et des secrets générés au déploiement. Prometheus, Grafana et Loki montrent la santé et la latence du stockage, avec des alertes routées par Alertmanager ; un petit détecteur Isolation Forest apprend le comportement normal du stockage et explique quel signal a bougé. Argo CD déploie le cluster depuis Git, Falco surveille les conteneurs à l'exécution, Trivy et gitleaks contrôlent chaque changement, et restic sauvegarde le volume et la base de données vers un stockage compatible S3. Mesuré par des tests automatisés sur un runner cloud : avec un nœud de stockage arrêté, le fichier est toujours servi en 0,06-0,12 s avec la même somme de contrôle ; l'alerte de nœud hors service se déclenche en 36-48 s ; un nœud ralenti de 40 ms est repéré par le détecteur en 45 s environ, alors que l'alerte fixe à 500 ms reste muette ; 40 utilisateurs pendant 2,5 minutes avec un nœud tué en cours de route ont donné 11 482 requêtes, 0,01 % d'échecs, et l'API est passée de 2 à 6 pods ; un fichier supprimé des trois copies est restauré en 6 s ; les modifications manuelles du cluster sont annulées par Argo CD en 2-4 s ; un shell ouvert dans un conteneur est détecté par Falco. Le point d'entrée HTTPS utilise un échange de clés post-quantique hybride (X25519MLKEM768, TLS 1.3) avec repli sur les courbes classiques pour les anciens clients ; un test en CI le vérifie à chaque push et une sonde alerte si un changement de configuration le retire (alerte en 44-61 s). Mesuré : le ClientHello post-quantique fait 1 533 octets au lieu de 299, coûte environ 0,13 ms de CPU par poignée de main et rien de visible sur un réseau à 50 ms, alors qu'un client qui envoie la mauvaise part de clé paie un aller-retour complet de plus (103 ms au lieu de 53 ms).",
    role: "Conçu et réalisé seul, uniquement avec des outils gratuits, et testé sur GitHub Actions et GitHub Codespaces : la couche de stockage et son playbook Ansible, l'application, les manifestes Kubernetes, la stack d'observabilité avec un exporteur GlusterFS sur mesure, le détecteur d'anomalies, les sauvegardes et un exercice de restauration, le GitOps et la sécurité à l'exécution, ainsi que les tests de chaos et de charge. Les tests ont révélé de vrais bugs que j'ai corrigés, comme un nœud redémarré dont le processus de stockage ne revenait jamais (un fichier PID obsolète), ce qui laissait le volume sur 2 copies alors qu'il paraissait sain. Ajouter le TLS post-quantique a demandé une mise à jour de Kubernetes, et les tests ont alors repéré Falco tué par manque de mémoire et une nouvelle version de bibliothèque qui faisait échouer chaque requête de l'API le jour de sa sortie. C'est un lab sur une seule machine, pas un système de production multi-serveurs.",
    lessons: [
      {
        title: "Le nœud qui avait l'air sain mais ne l'était pas",
        text: "Après le redémarrage d'un nœud sous charge, son conteneur et son démon d'auto-réparation tournaient, mais pas son processus de stockage : plus de 2 000 fichiers ne pouvaient pas être réparés et le volume était tombé à 2 copies sans le dire. Cause : le fichier PID du processus survivait au redémarrage, les PID repartent de petits nombres dans un nouveau conteneur, et l'ancien PID correspondait à un autre processus vivant, donc GlusterFS croyait que tout tournait. Correctif : effacer les fichiers PID obsolètes au démarrage et forcer le lancement d'une brique encore hors ligne après 25 s. Je ne l'ai vu que parce que le test attend que la file de réparation soit vide, pas seulement que le conteneur soit démarré.",
      },
      {
        title: "Un tableau de bord qui affichait 3 sur 3 avec un nœud à terre",
        text: "Quand un pair se déconnecte, la sortie d'état de GlusterFS omet sa brique au lieu de la marquer hors ligne. Mon exporteur ne mettait à jour que les briques qu'il voyait, donc la brique morte gardait sa dernière valeur : en ligne. Correctif : prendre la liste des briques dans la configuration du volume et marquer hors ligne toute brique non signalée en ligne. Une métrique jamais mise à jour n'est pas « bonne », elle est périmée ; le test échoue désormais si l'alerte de brique ne se déclenche pas.",
      },
      {
        title: "Une mise à jour de Kubernetes, deux pannes le même jour",
        text: "Le TLS post-quantique demandait un Traefik plus récent, j'ai donc passé k3s de 1.31 à 1.36. Les tests ont alors montré Falco tué par manque de mémoire une seconde après son démarrage (ses tampons eBPF comptent maintenant dans la mémoire du pod : des tampons plus petits et une limite à 1 Gi ont réglé le problème), et chaque requête de l'API en erreur 500, parce qu'une version d'OpenTelemetry publiée l'après-midi même cassait la télémétrie de FastAPI (épinglée à la version précédente).",
      },
    ],
  },
  "glusterfs-recovery": {
    category: "Infrastructure · Stockage",
    summary:
      "Un cluster de stockage que j'ai cassé exprès : disques arrachés, serveur éteint, disque supprimé. Après 293 650 lectures vérifiées, aucune n'a renvoyé de données fausses.",
    details:
      "Quatre serveurs Debian et un client, tous des machines virtuelles, font tourner un volume GlusterFS qui garde chaque fichier en trois exemplaires et que j'ai agrandi à chaud de 1 x 3 à 2 x 3 briques. Ansible installe tout ; chaque brique repose sur un pool LVM thin avec XFS, sur un disque virtuel qu'on peut débrancher pendant que le serveur tourne. Pendant l'extension et les pannes de disque et de courant, un client Python continuait à lire et à écrire en vérifiant chaque lecture avec SHA-256, puis les copies étaient comparées directement sur les briques, en dehors de GlusterFS. Mesuré : un disque arraché d'un serveur en marche a coûté 11,5 s de pause et aucune opération en échec, et sa brique est passée sur un serveur de secours ; un serveur éteint dont le disque a été détruit a figé le client 69,3 s, puis la copie a été reconstruite en 232 s avec 2 465 fichiers corrects sur 2 465 ; baisser un seul délai de 42 s à 10 s a ramené ce gel à 15,7 s ; après un rm -rf et 25 fichiers corrompus, un snapshot a été restauré en 10 s et les 2 000 fichiers sont revenus.",
    role: "Réalisé seul comme projet de cours (Administration des serveurs d'entreprise) : le lab, les rôles Ansible, le générateur de charge, les tests de panne et un tableau de bord en direct. Les tests ont aussi montré ce que la documentation ne dit pas : ma propre supervision ralentissait la réparation, des commandes d'administration échouaient en silence quand le cluster était occupé, et après la restauration d'un snapshot le service GlusterFS ne pouvait plus démarrer au redémarrage. Chaque problème est corrigé et documenté. C'est un lab sur un seul ordinateur portable, pas un système de production.",
    lessons: [
      {
        title: "Ma propre supervision ralentissait la réparation",
        text: "Chaque commande d'administration GlusterFS prend un verrou sur tout le cluster. Mon enregistreur interrogeait le cluster toutes les 2 secondes, donc les commandes du test entraient en collision avec lui et échouaient avec « Another transaction is in progress ». Mes scripts ne vérifiaient pas les réponses et continuaient, laissant le cluster dégradé. Correctif : chaque commande critique est relancée tant que le verrou est pris, et le test s'arrête si elle ne confirme pas sa réussite.",
      },
      {
        title: "Le service qui ne démarrait plus après un redémarrage",
        text: "Après la restauration d'un snapshot, les briques vivent sous /run, vidé à chaque démarrage : après un redémarrage, glusterd essayait de remonter les briques de la restauration précédente et refusait de démarrer. Mon contrôle ne l'a pas vu au début, parce que les chemins longs passaient sur deux lignes dans la sortie d'état. Correctif : un petit script lancé par systemd avant glusterd monte chaque volume de snapshot là où glusterd l'attend, déployé avec Ansible et vérifié par un nouveau redémarrage.",
      },
      {
        title: "Un gel de 69 secondes, expliqué",
        text: "Un serveur qui perd le courant n'envoie pas de reset TCP, donc les clients attendent le délai de 42 s de GlusterFS avant de passer à autre chose : le client s'est figé 69,3 s. Avec ce délai ramené à 10 s, la même coupure de courant a coûté 15,7 s et 0 opération échouée sur 20 987.",
      },
    ],
  },
  "fibertwin-ops": {
    category: "Réseaux · NetDevOps",
    summary:
      "Un jumeau numérique d'exploitation réseau qui repère une fibre en train de lâcher avant que les clients ne perdent un seul paquet, puis la corrige via une pull request validée par un humain.",
    details:
      "Un réseau d'opérateur inspiré du FTTx qui tourne sur un seul ordinateur portable : de vrais routeurs FRR (OSPF, BFD, BGP) dans containerlab, un arbre d'accès GPON, et la puissance optique et l'OSNR modélisés avec les formules du cours puis appliqués aux vrais liens. Tout le réseau tient dans une seule source de vérité en YAML, rendue par Nornir et Jinja2 ; chaque changement est une pull request que la CI teste sur un jumeau temporaire, et un déployeur en mode pull applique les changements fusionnés sans couper de session et corrige les dérives. Prometheus et Grafana surveillent chaque lien. Quand la marge d'une fibre se rapproche de la falaise FEC, un playbook n8n appelle une API d'analyse en Python qui désigne la fibre partagée en cause (SRLG), vérifie par simulation que le reste de l'anneau peut absorber le trafic, et ouvre la pull request de délestage qu'un humain doit approuver. Mesuré sur la même panne jouée deux fois : 1 567 paquets perdus sans l'outil, 0 avec, la fibre délestée près de trois minutes avant la falaise. Le même pipeline gère les coupures franches (reroutage BFD en 0,8 s, puis un ordre de travaux), les raccordements clients défaillants (un ordre de travaux deux minutes avant que la ligne ne s'éteigne), les attaques (règles Suricata et Sigma, l'attaquant bloqué 65 s après la fusion) et les mauvais changements (15 sur 15 interceptés en CI), avec NetBox tenu à jour et un portail React qui rejoue chaque incident.",
    role: "Conçu et réalisé seul, sur un ordinateur portable de 7,4 Go avec uniquement des outils gratuits : la source de vérité et le générateur de configuration, les modèles optiques, le jumeau de CI et le déployeur GitOps, la stack de supervision, l'API d'analyse et les playbooks n8n, le pipeline de sécurité, la synchronisation NetBox et le portail, couverts par 115 tests unitaires et 14 tests en conditions réelles. Chaque chiffre ci-dessus a été mesuré sur le lab en fonctionnement.",
  },
  "tunisia-data": {
    category: "Outils IA · Connecteur MCP",
    summary:
      "Un connecteur MCP gratuit qui permet à Claude de répondre avec les statistiques officielles et les données ouvertes de la Tunisie — avec la source et l'année à chaque fois.",
    details:
      "Posez à Claude une question sur la population, les prix, l'emploi ou la santé dans n'importe lequel des 24 gouvernorats, et il répond avec les chiffres publiés par l'Institut National de la Statistique (~7 000 indicateurs, 78 jeux de données dont le recensement de 2014 et les projections de population) et les ~2 900 jeux de données de data.gov.tn. Onze outils en lecture seule cherchent des indicateurs en français ou en anglais, renvoient des séries temporelles en laissant les trous visibles, classent les gouvernorats, dressent des profils de gouvernorat avec des ratios par habitant et prévisualisent les fichiers de données ouvertes. Les régions se reconnaissent par leur nom en français, en anglais ou en arabe. Chaque réponse indique sa période et sa source, les données anciennes et les projections sont signalées, et les erreurs connues des métadonnées officielles sont corrigées et indiquées. Il tourne sur l'offre gratuite de Cloudflare Workers, en lecture seule, sans compte, et sa page d'accueil affiche une carte en direct du nombre de médecins par habitant et par gouvernorat.",
    role: "Conçu et réalisé seul : rétro-ingénierie de l'API XML non documentée de l'INS à partir de son client web, exploration des 7 034 indicateurs pour savoir lesquels publient réellement des données et à quel niveau, chaque requête maintenue sous le budget CPU de 10 ms de l'offre gratuite grâce à un analyseur XML en une seule passe (de 53 ms à 9 ms), un cache KV avec repli sur des données périmées face à une source peu fiable, et le tout livré avec 62 tests, un test de bout en bout du serveur MCP, une CI et une mise à jour hebdomadaire des données.",
  },
  rehearsal: {
    category: "Outils pour développeurs · Extension VS Code",
    summary:
      "Une extension VS Code qui exécute une migration de base de données sur vos vraies données dans une transaction annulée, puis vous dit ce qu'elle aurait fait — en chiffres, pas en suppositions.",
    details:
      "Les outils de migration vous disent quelles instructions vont s'exécuter ; aucun ne vous dit ce qu'elles vont faire aux données qui sont dans la table en ce moment. Rehearsal, si. Ouvrez un fichier .sql et chaque instruction devient un verdict chiffré : 40 072 lignes perdent une valeur, 12 lignes n'ont pas d'e-mail et feront échouer un NOT NULL à mi-chemin, la création de cet index bloque les écritures pendant environ une seconde. Il fonctionne avec Postgres, MySQL, MongoDB et SQLite, et les différences entre eux sont gérées dans le code — MySQL valide les changements de schéma en silence, donc l'adaptateur refuse de les exécuter et compte à la place ; MongoDB a besoin d'un replica set pour annuler quoi que ce soit, donc il refuse de prévisualiser sans. Autour de ça : un explorateur de schéma modifiable, des réécritures plus sûres proposées en correctifs rapides, des migrations inverses réellement exécutées et vérifiées, un fichier de secours avec les lignes qu'un changement détruirait, et une CLI qui fait échouer une pull request contenant une migration destructrice.",
    role: "Conçu et réalisé seul : les quatre adaptateurs de base de données, le classificateur d'instructions et le moteur d'analyse, les panneaux webview et l'explorateur de schéma, la CLI et la GitHub Action, et une suite de 1 235 tests qui tourne sur de vraies instances Postgres, MySQL, MongoDB et SQLite plutôt que sur des mocks.",
  },
  faultix: {
    category: "Outils pour développeurs · Extension VS Code",
    summary:
      "Une extension VS Code locale qui garde en mémoire chaque échec d'un projet et ce qui l'a corrigé — et laisse votre agent de code le lui demander.",
    details:
      "Quand un build, un test ou un script échoue, Faultix nettoie le bruit du terminal, masque les secrets, trouve la cause racine, récupère le code autour et rédige un résumé à donner directement à un agent. Il enregistre aussi les exécutions qui réussissent, ce qui lui permet de vous dire que cet échec s'est produit trois fois, que vous l'avez corrigé la dernière fois en modifiant un seul fichier, et qu'un test a réussi puis échoué sur le même commit — instable, pas cassé. Un agent démarre chaque session sans mémoire, alors Faultix expose cet historique via le Model Context Protocol et l'agent pose la question. L'extraction de la cause racine est vérifiée sur 18 chaînes d'outils, de TypeScript et pytest à Rust, Go et MSBuild. Tout tourne en local : aucun appel réseau, aucune télémétrie.",
    role: "Conçu et réalisé seul : le pipeline de capture (nettoyage, masquage, classification, extraction, classement, empreinte), le registre des exécutions et la corrélation des correctifs, la détection des tests instables, le serveur MCP en lecture seule et l'intégration à VS Code.",
  },
  earshot: {
    category: "Outils pour développeurs · Multiplateforme",
    summary:
      "Un système d'alertes multiplateforme qui vous prévient quand votre assistant de code IA a besoin de vous — dans le terminal, le navigateur et sur votre téléphone.",
    details:
      "Earshot règle un petit problème qui coûte du vrai temps : vous confiez une longue tâche à un assistant IA, vous passez à autre chose, et vous perdez dix minutes parce que rien ne vous a dit qu'il avait fini, qu'il s'était arrêté pour poser une question ou qu'il n'avait plus de quota. Il couvre trois surfaces depuis un seul système — le terminal Claude Code, le navigateur et votre téléphone — avec une seule configuration, un seul bouton silence, une seule plage de calme et un seul journal. L'extension de navigateur ne demande que quatre permissions limitées et une permission d'hôte, et la CI fait échouer le build si un accès large apparaît un jour, pour que cette limite ne s'érode pas en douce. Le pont local passe par le native messaging plutôt que par un serveur local, donc aucun port n'est ouvert et rien ne reste à l'écoute.",
    role: "Conçu et réalisé l'ensemble du système : les hooks du cycle de vie de Claude Code, une application de bureau Tauri en Rust, une extension Chrome, un pont native messaging en Python, le pipeline de génération des sons, et 9 jobs de CI qui lancent 319 tests sur Ubuntu, Windows et macOS à chaque push. Contributeur : Mohamed Amine Guitouni.",
  },
  "the-roof": {
    category: "Jeu multijoueur en temps réel",
    summary:
      "Un jeu d'ambiance où l'on devine des images, pour une table de deux à six joueurs, dans le format de The Floor — chaque joueur a son propre chrono et répond à voix haute pendant que l'animateur juge.",
    details:
      "The Roof fait tourner quatre écrans synchronisés, volontairement inégaux : l'écran de contrôle de l'animateur voit la réponse et toutes les commandes, le plateau posé sur la table montre l'image et tous les chronos mais jamais la réponse, le téléphone de chaque joueur est un simple écran d'état sans aucun bouton, et une vue en lecture seule peut être diffusée sur une télé. Comme le téléphone d'un joueur n'est pas un buzzer, un joueur qui se déconnecte n'arrête pas la partie — alors que si l'animateur ou le plateau se déconnecte, si. On rejoint une salle avec un code de quatre lettres ou un QR code.",
    role: "Construit l'architecture temps réel de bout en bout : le contrat d'événements Socket.IO entre serveur et client, les quatre écrans selon le rôle, les chronos par joueur, le cycle de vie des salles et la gestion des reconnexions.",
    codeNote: "Le code n'est pas public ; la publication LinkedIn montre le jeu en action.",
  },


  printedfeeling: {
    category: "Web full-stack · produit en ligne",
    summary:
      "Une plateforme d'impression photo trilingue en production, où les clients commandent des tirages et des cadres en MDF ; chaque commande arrive directement dans Google Drive avec un message WhatsApp pré-rempli. Déployée sur Cloudflare Workers à printedfeeling.com.",
    details:
      "Printed Feeling est le site en production d'une entreprise tunisienne d'impression photo. Les clients partagent un lien cloud ou envoient leurs photos directement, choisissent les formats et les quantités avec des prix par paliers calculés en direct, puis valident ; chaque commande est enregistrée dans un dossier Google Drive dédié et transmise à l'entreprise via WhatsApp. Le tout tourne dans un seul Cloudflare Worker rendu côté serveur, avec une protection anti-abus et une prise en charge complète de l'anglais, du français et de l'arabe (RTL).",
    role: "Conçu, développé et déployé le produit complet de bout en bout : le frontend SSR, le pipeline d'envoi vers Google Drive, un moteur de prix par paliers, l'internationalisation en trois langues, le durcissement de la sécurité, et le déploiement Cloudflare avec domaines personnalisés et CI.",
  },
  promptprotect: {
    category: "Sécurité IA / extension de navigateur",
    summary:
      "Une extension Chrome qui vous empêche de coller une clé d'API, une clé privée ou des données personnelles dans ChatGPT, Claude ou Gemini, et propose une version masquée à la place.",
    details:
      "PromptProtect surveille la zone de saisie de ChatGPT, Claude et Gemini. Il vérifie le texte au moment du collage puis à l'envoi, et analyse les pièces jointes texte courantes : clés d'API (type OpenAI, AWS, jetons GitHub), JWT et clés privées PEM, affectations de secrets, jetons bearer et chaînes de connexion aux bases de données, e-mails, numéros de téléphone, et vos propres règles regex. Quand quelque chose est détecté, une étape de vérification surligne chaque correspondance et propose trois corrections : une réécriture sûre (la clé devient <OPENAI_API_KEY>), un masquage ou une suppression complète, ou bien « Ignorer une fois et envoyer ». La détection est 100 % locale, l'extension ne tourne que sur une liste de sites autorisés, et ses journaux ne gardent que des compteurs et des noms de règles, jamais le texte sensible.",
    role: "Conçu et réalisé seul : le moteur de détection et les fonctions de masquage, la détection de la zone de saisie sur chaque site, l'analyse des collages et des pièces jointes, la fenêtre de vérification, le popup avec profils par site, listes d'autorisation, packs de règles et un labo de test de prompts, le panneau latéral et la page de présentation.",
  },
  qnow: {
    category: "Full-stack / mobile / temps réel",
    summary:
      "Une plateforme de gestion de files d'attente en temps réel, avec applications mobiles, tableau de bord d'administration, API backend et intégration d'une console matérielle.",
    details:
      "Qnow aide les usagers et les agences à gérer les files d'attente grâce à la réservation à distance, au suivi de la file, à la gestion des services, à l'authentification, aux cartes, au multilingue, aux thèmes et à la synchronisation en temps réel. C'est un produit interne et privé, réalisé pour Digika.Tn : le code source et l'application ne sont donc pas publics.",
    role: "Travaillé sur le web, le mobile, le backend, la communication temps réel, l'authentification et la logique d'intégration, pendant mon stage et mon projet de fin d'études chez Digika.Tn.",
  },
  tuniai: {
    category: "IA / application web full-stack",
    summary:
      "Un assistant IA de discussion et de documents pensé d'abord pour la darija, pour rendre l'IA plus proche et plus accessible aux utilisateurs tunisiens.",
    details:
      "TunIA prend en charge le chat IA, l'envoi de fichiers et d'images, les réponses contextuelles, la génération de quiz, les exports, le rendu Markdown et mathématique, et une interface adaptée au bureau comme au mobile.",
    role: "Construit l'application entière : le frontend React, les Cloudflare Pages Functions pour le chat, l'authentification et les conversations, une authentification JWT auto-hébergée, le schéma Neon Postgres, les prompts Gemini avec repli sur plusieurs clés, le moteur de quiz interactif et des exports compatibles avec l'arabe.",
  },
  megatel: {
    category: "Mobile / application d'enquête",
    summary:
      "Une application mobile multiplateforme pour les enquêtes de satisfaction d'un centre d'appels, avec gestion des campagnes, multilingue et connexion sécurisée.",
    details:
      "L'application a donné aux équipes du service client de MegaTel une interface mobile structurée pour l'authentification, la gestion des questionnaires, le déroulé des campagnes et le traitement des données d'enquête.",
    role: "Contribué en tant que développeur mobile et membre de l'équipe : développement de l'application, intégration de l'interface, parcours d'authentification et travail en méthode agile.",
  },
  ttvc: {
    category: "Accessibilité / application de bureau",
    summary:
      "Une application Windows qui prononce ce que vous tapez dans Discord, Teams ou n'importe quel chat vocal, via un micro virtuel — avec une voix neuronale naturelle qui fonctionne entièrement hors ligne.",
    details:
      "Créée pour un ami dont le micro était cassé. La version 2 est une refonte complète : la voix est générée en local par le moteur TTS neuronal Piper (sans compte, sans clé d'API, sans réseau), envoyée par un micro virtuel VB-CABLE fourni avec l'application, et peut être mélangée à votre vrai micro pour que les applications vocales n'aient besoin que d'une seule entrée. Un raccourci global l'ouvre même en pleine partie, d'autres voix dans de nombreuses langues se téléchargent depuis les Paramètres, et si le moteur neuronal ne peut pas démarrer, l'application bascule sur la voix de Windows et explique pourquoi.",
    role: "Conçu et réalisé seul : l'interface CustomTkinter, les moteurs vocaux Piper et SAPI, le routage audio et le renvoi du micro via PortAudio, le raccourci global, les tests unitaires et d'interface, et un installateur Inno Setup en un clic qui configure le câble virtuel.",
  },
  "secure-file-transfer": {
    category: "Sécurité / application web",
    summary:
      "Une interface web en Flask pour envoyer et transférer des fichiers via SFTP avec une authentification SSH.",
    details:
      "Réalisée pendant mon stage chez Sagemcom pour améliorer le transfert sécurisé de fichiers, avec la validation des envois, la gestion d'un serveur local et l'intégration entre frontend et backend.",
    role: "Développé l'interface, la validation, la mise en place du serveur local, le backend Flask, le frontend Bootstrap et la logique de transfert SFTP sécurisé.",
  },
  "rfid-smart-lock": {
    category: "IoT / contrôle d'accès",
    summary:
      "Un système de contrôle d'accès RFID avec administration web, journal des accès et intégration matérielle.",
    details:
      "Le système combine la lecture de badges RFID, des microcontrôleurs, un retour d'accès, des journaux, la gestion des utilisateurs et l'administration à distance via un tableau de bord web.",
    role: "Conçu et développé l'intégration matériel/logiciel, la logique d'authentification RFID, le comportement du tableau de bord, les journaux et les fonctions d'administration.",
  },
  "ai-gatekeeper": {
    category: "IA / vision par ordinateur",
    summary:
      "Un système de contrôle d'accès et de surveillance assisté par l'IA, avec détection ou reconnaissance faciale en temps réel.",
    details:
      "AI Gatekeeper utilise un Raspberry Pi et une caméra pour détecter ou reconnaître des visages, donner un retour et suivre les accès, pour des usages d'IA embarquée.",
    role: "Développé le traitement de vision par ordinateur, la logique de détection et de reconnaissance, le retour utilisateur et le suivi des accès.",
  },
  peakphysique: {
    category: "Android / calculateur santé",
    summary:
      "Une application Android de calcul santé pour l'IMC, le métabolisme de base, le poids idéal et d'autres indicateurs.",
    details:
      "PeakPhysique gère la saisie et la validation des données, la logique de calcul, et propose une interface Android épurée réalisée avec les outils natifs d'Android.",
    role: "Développé l'application mobile, les écrans, la saisie des données, les calculs de santé et la mise en page Android.",
  },
  "lora-monitoring": {
    category: "IoT / surveillance environnementale",
    summary:
      "Un système IoT basse consommation qui surveille la température et l'humidité à longue distance grâce à LoRa.",
    details:
      "Le projet mesure la température et l'humidité avec des capteurs, transmet les relevés à longue distance, et vise l'agriculture connectée, la surveillance de l'environnement et les sites industriels isolés.",
    role: "Réalisé l'intégration des capteurs, la logique de mesure, la communication LoRa et le fonctionnement de la surveillance embarquée.",
  },
};

export const footnotesFr: Record<string, FootnoteText> = {
  "gdg-techfest": {
    title: "Le site de la TechFest 2026 du GDG Monastir",
    context: "Google Developer Group Monastir · projet d'équipe",
    note: "Le site de la TechFest 2026 du GDG Monastir : page d'accueil, programme de l'événement, présentation et partenaires, en application monopage React reliée à Firebase. J'ai travaillé sur la structure des pages, les styles, le routage et l'intégration de Firebase. Réalisé pour le club, il n'a donc pas de dépôt public.",
  },
  pitchup: {
    title: "PitchUp",
    context: "Plateforme web · jamais lancée",
    note: "Un site en français pour un programme de coaching en prise de parole et en pitch : programme, coaching, partenaires et actualités, des pages d'événement sur des routes dynamiques, et un formulaire de contact qui envoie de vrais e-mails via une route API Express et Nodemailer. Le programme n'a jamais été lancé, il n'y a donc pas de version en ligne.",
  },
  "wdm-qos": {
    title: "Des règles de priorité pour un réseau optique plein",
    context: "Cours Réseaux optiques et QoS · avec Salsabil Haj Rejeb",
    note: "Une simulation Python de NSFNET (14 villes, 16 longueurs d'onde par fibre) qui compare trois façons de décider qui est refusé quand le réseau est plein. À 120 Erlangs et sans règle, chaque classe perdait environ 19,5 % de ses demandes. La préemption ramenait la haute priorité à 0 % pendant que la basse priorité perdait 40,1 % ; des convertisseurs de longueur d'onde dans trois nœuds la ramenaient à 8,6 % sans couper personne. Le simulateur a d'abord été validé avec la formule d'Erlang B.",
  },
  "swarm-failover": {
    title: "Couper le courant d'un cluster Swarm",
    context: "Lab personnel",
    note: "Un Docker Swarm de 3 nœuds derrière deux répartiteurs de charge Nginx partageant une IP flottante Keepalived, monté avec Ansible. J'ai coupé le courant du nœud principal sous une charge k6 de 100 req/s : au premier essai, 31,6 % des requêtes ont échoué alors que le cluster affichait toujours 6/6 réplicas en bonne santé. Après deux correctifs, le service revenait en 5,8 s avec 99,6 % des requêtes servies.",
  },
  "robot-wear": {
    title: "Détecter l'usure d'un robot avant la panne",
    context: "Cours Advanced AI Concepts · avec Salsabil Haj Rejeb",
    note: "Des données réelles d'un bras robotique UR3 combinées aux courbes d'usure jusqu'à la rupture de roulements de la NASA, pour créer 12 robots simulés allant de neuf à hors service. Le meilleur modèle prévenait environ 110 cycles avant qu'une réparation soit nécessaire, sur des robots qu'il n'avait jamais vus.",
  },
  sanad: {
    title: "SANAD",
    context: "Hack4Justice · hackathon de 24 heures · 2e place",
    note: "Un prototype qui tient en ordre la version d'une petite entreprise dès la signature d'un accord, pour que si un client cesse de payer, le dossier de preuves soit déjà complet. Réalisé en 24 heures avec Anis Dakhlaoui, Bedis Bensaid et Ahmed S.",
  },
  "swarm-orchestration": {
    title: "Orchestration avec Docker Swarm",
    context: "Mini-projet de master",
    note: "Un cluster Swarm avec un réseau overlay faisant tourner une application multi-services passée à 5 réplicas, avec la configuration déplacée dans les Docker Secrets.",
  },
  pentesting: {
    title: "Pentest de base",
    context: "Mini-projet de master · CTF TryHackMe",
    note: "Reconnaissance et énumération du point de vue de l'attaquant : scans Nmap, fichiers partagés et Gobuster pour les chemins cachés, jusqu'à ce que les indices mènent à des identifiants valides.",
  },
  "diffserv-qos": {
    title: "QoS DiffServ en situation de congestion",
    context: "Mini-projet de master",
    note: "Un petit réseau virtuel où la voix et la vidéo étaient marquées en DSCP et prioritaires sur les données en masse, puis mesurées sous une congestion provoquée.",
  },
  "ldap-file-server": {
    title: "Serveur de fichiers centralisé avec LDAP",
    context: "Mini-projet de master · avec Salsabil Haj Rejeb",
    note: "LDAP, Samba et DNS réunis pour centraliser la gestion des utilisateurs et le partage de fichiers, avec un accès web en HTTPS, des sauvegardes automatiques et de la supervision.",
  },
  "iis-https": {
    title: "Sécuriser un serveur web IIS",
    context: "Mini-projet de master",
    note: "Un site de démonstration déployé sur Windows Server avec IIS, puis passé en HTTPS avec un certificat auto-signé. Simple, mais très parlant sur l'intérêt des vraies autorités de certification.",
  },
};
