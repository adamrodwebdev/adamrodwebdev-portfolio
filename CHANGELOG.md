# Historique des versions

Le projet suit le [versionnage sémantique](https://semver.org/lang/fr/) : MAJEUR.MINEUR.CORRECTIF.

## [1.24.11] - 2026-12-29

### Ajouté
- **`/lumirift/play`**, l'adresse courte du jeu : elle ouvre Lumirift sur Playgama (redirection de `netlify.toml`). Un test compare sa cible au lien du carrousel.
- **Formulaire de contact** : sous la case de consentement, un lien vers la section « Données personnelles » des mentions légales, dans les cinq langues, avec et sans JavaScript. Il s'ouvre dans un nouvel onglet, pour ne pas perdre un message commencé.

### Modifié
- **Les mots du formulaire de contact** disent ce qui se passe : « Envoi… » puis « Message envoyé », à la place de « Chiffrement… » et « Message chiffré ». La référence affichée après l'envoi est retirée : elle n'était transmise à personne.
- **La politique de confidentialité de l'application Lumirift** nomme toutes les autorisations que déclarent les bibliothèques de Google, dans ses quatre langues : le texte du dépôt du jeu, mot pour mot.

## [1.24.10] - 2026-12-29

### Modifié
- **La politique de confidentialité de l'application Lumirift** (`/lumirift/privacy/`), datée du 29 décembre 2026, dans ses quatre langues : le texte du dépôt du jeu, mot pour mot. La section « Âge et enfants » dit pourquoi le jeu demande l'année de naissance avant les premières pubs, où la réponse est gardée et quel type de pubs suit ; les autorisations que déclarent les bibliothèques de Google sont nommées ; ce que porte un message envoyé depuis le jeu est dit. Un test vérifie la date et l'année de naissance dans chaque langue.
- Tests : ceux de la bande-son cliquent le bouton d'une partie, trouvé par son rôle.

## [1.24.9] - 2026-12-29

### Modifié
- **Génération chez Netlify** : les paquets s'installent sans poser leurs raccourcis de commande, dont la génération ne se sert pas.

### Corrigé
- **`npm run assets` et `npm run serve` à travers un dossier lié** (jonction ou lien symbolique) : ils font leur travail, au lieu de finir en silence avec le code 0. Un test lance les deux par un tel dossier.
- **Essais de la bande-son** : ils cliquent le bouton de la partie, trouvé par son rôle, et non le libellé de la liste statique qui porte la même classe tant que le lecteur n'est pas monté. Rien ne change sur le site.

## [1.24.8] - 2026-12-28

### Modifié
- **Mentions légales** : elles nomment les deux choses que le site garde dans le navigateur, la préférence de thème (`arwd-theme`) et le repère des polices déjà chargées (`arwd-fonts`), qui manquait. Un test échoue si le code garde une clé que les mentions ne nomment pas.
- **Génération chez Netlify** : elle copie d'abord nos composants, puis génère le site ; les paquets s'installent sans jouer de script.

### Corrigé
- **Serveur d'aperçu** (`npm run serve`, jamais en ligne) : il n'écoute plus que ce PC (`127.0.0.1`), et une adresse mal formée (`/%zz`, `//`) reçoit un 400 au lieu de l'arrêter. Les tests Playwright passent par la même adresse.

## [1.24.7] - 2026-11-26

### Modifié
- **Clivage protégée sans rien payer** (décision de l'utilisateur du 26 novembre 2026 : la police reste sur le site). Le site passe à la découpe v3 de la fonderie (`clivage-v3-*.woff2`, mêmes mesures), qui le dit dans ses tables : copyright (`name` 0), licence (13), adresse de la licence (14, vers les mentions légales), `fsType` 2 (licence restreinte), et une marque de canal. Nouveau nom de fichier, car les polices sont en cache un an.
- **Mentions légales** : une section « Propriété intellectuelle » (en anglais « Intellectual property ») : Clivage et nos animations, images, sons et bande-son, tous droits réservés, sans licence d'extraction ni de réutilisation. La bande-son y porte enfin son nom, « Sfumato » (« Ascension » était resté d'une version passée).
- `npm run assets:lock` n'épingle plus que les fichiers privés que le `.gitignore` de la branche déclare : un module d'une autre branche, déjà dans le dépôt privé, n'arrive plus dans celle-ci (le code de l'emblème et de /learn/ y est, pour leurs PR).
- Tests : les deux essais des polices en retard n'attendent plus `load`, que WebKit retarde parfois tant que les polices sont retenues (18 chargements sur 100, sur la 1.24.6 comme ici) ; 60 passages sur 60 sous WebKit depuis. Une adresse inventée n'est plus écrite d'un bloc : le contrôle des secrets la signalait.

## [1.24.6] - 2026-12-23

### Sécurité
- **vue-i18n 11.4.16 → 11.4.29** (et @intlify 11.4.29) : trois avis signalés par Dependabot le 6 et le 22 décembre 2026, deux élevés et un modéré (GHSA-9qc3-h48f-7h96, GHSA-7356-3q55-jvxm, GHSA-786j-gfwp-vhm5 : contournements de `sanitizeTranslatedHtml` et d'`escapeParameter`), corrigés à partir de 11.4.22. Le site ne met aucune traduction en HTML, mais la bibliothèque est servie aux visiteurs : elle passe au dernier correctif de la même série, version figée. `npm audit` (dépendances de développement comprises) : 0 vulnérabilité. Le fichier servi porte sa version dans son nom (`/vendor/vue-i18n-11.4.29.js`), le cache des visiteurs se renouvelle seul.

## [1.24.5] - 2026-12-23

### Ajouté
- **`/app-ads.txt`**, à la racine du site, pour la sortie de Lumirift sur Google Play (accord de l'utilisateur du 23 décembre 2026, transmis par la session Lumirift) : une ligne qui déclare Google (AdMob) vendeur autorisé des publicités de Lumirift, avec l'identifiant d'éditeur du compte AdMob du jeu (`pub-9995748323320786`, celui de `android/admob-release.properties` dans le dépôt de Lumirift) et l'identifiant de certification de Google (`f08c47fec0942fa0`, le même pour tous les éditeurs). Servi en texte brut, sans redirection ; un test le vérifie.

## [1.24.3] - 2026-11-26

### Modifié
- **Chaque jeu mène à sa page Playgama** (demande de l’utilisateur du 26 novembre 2026) : Ballmania, publié sur Playgama, passe de « à venir » à « en ligne » avec son lien ; la fiche de Lumirift et sa ligne sans JavaScript mènent à Lumirift Blocks sur Playgama au lieu de la page /lumirift/ (qui reste en ligne, dans le plan du site). Catapulte Mania et Bastion y menaient déjà. Short Reel, absent de Playgama, garde son lien itch.io. Adresses lues dans le tableau de bord Playgama.

## [1.24.1] - 2026-11-26

### Modifié
- **Un seul dépôt privé pour tous les projets** (décision de l'utilisateur du 26 novembre 2026) : les fichiers de nos composants viennent maintenant du dossier `portfolio/` de `adamrodwebdev/private-assets`, lu par le jeton commun `PRIVATE_ASSETS_TOKEN` (Netlify). L'ancien nom `PORTFOLIO_ASSETS_TOKEN` est encore lu pendant cette version. Le verrou nomme le dossier (`"folder": "portfolio"`) ; chaque fichier garde son chemin. L'outil qui compile ces fichiers est dans `private-sources/portfolio/assets-build/`.
- **Les médias de la page de Lumirift quittent ce dépôt public** : le clip, ses affiches, les cartes, l'avatar et l'image de partage (1,6 Mo) viennent aussi du dépôt privé ; `.gitignore` les tient hors de Git, un `LICENCES.md` dit ce qu'ils sont. L'historique n'est pas réécrit.
- Tests : le verrou refuse un autre dossier ; les médias de Lumirift sont dans le verrou, hors de Git.

## [1.24.0] - 2026-11-26

### Modifié
- **Plus de changement de police visible au chargement de l'accueil.** Avant, le texte s'affichait d'abord dans ses polices de repli, puis passait à Clivage et à Barlow de 0,3 à 0,5 s plus tard (1,7 s en 4G lente), et certaines lignes du texte courant se recoupaient.
- **Clivage attend sa police** : le texte en Clivage (le nom du hero, le menu, les boutons, les étiquettes) reste caché tant que son bloc n'a pas sa police, puis paraît directement dans la bonne lettre, à sa place. Le texte courant, et le plus grand texte de l'écran (le paragraphe du hero), restent visibles dès le premier affichage. Si les polices tardent, le repli paraît au bout de 2,5 s.
- **Le texte courant garde ses lignes** : Barlow a maintenant des replis à sa chasse (Segoe UI sous Windows, Roboto sous Android, Arial ailleurs, mis à la taille de Barlow graisse par graisse) ; l'écart de largeur passe de 3 à 5 % à moins de 0,2 %.
- **Les polices arrivent plus tôt** : leurs fichiers partent avec la feuille qui les déclare au lieu d'après elle ; sur 4G rapide, de 440-520 ms à 250-380 ms après le premier affichage.
- **Visite suivante** : les polices sont en cache, le chargeur le sait (une seule valeur dans le stockage local) et les donne sans attendre le premier affichage : de 150 ms à presque rien.
- Tests : en attente, le texte en Clivage est sans encre et le paragraphe lisible, puis tout paraît ; repli au bout de 2,5 s si les polices ne viennent pas ; chasse des replis à 1 % près par graisse.
## [1.23.1] - 2026-11-26

### Sécurité
- **Nos propres composants quittent ce dépôt public** (règle de l'utilisateur du 26 novembre 2026) : Clivage, la silhouette de grains (`particle-silhouette.js`, `chladni.js`, `grain-file.js`, `shard-file.js`), ses fichiers de grains (`assets/grains/`) et Sfumato (`js/audio/score.js`, `arrangement.js`, `instruments.js`, `sfumato.js`). Leurs sources vont dans des dépôts privés (`type-foundry`, `particle-silhouette`, `sfumato`, ces deux derniers créés ce jour) ; leurs fichiers compilés dans le dépôt privé `adamrodwebdev-portfolio-assets`.
- `scripts/private-assets.mjs`, première étape de la génération et des tests unitaires : copie chaque fichier au commit épinglé par `private-assets.lock.json` (taille et SHA-256), depuis une copie locale du dépôt privé ou par l'API de GitHub avec un jeton en lecture seule (`PORTFOLIO_ASSETS_TOKEN` sur Netlify). Un fichier manquant ou altéré arrête la génération et est nommé. Mêmes chemins qu'avant : ni CSS, ni imports, ni CSP ne changent.
- Les scripts copiés sont compilés (esbuild, sans carte de source ni commentaire, une mention de droits en tête) : 40 à 60 % plus légers. Chaque fichier de grains porte une marque d'origine invisible. Un `LICENCES.md` à côté de chaque dossier.
- Le générateur des grains (`scripts/bake-grains.mjs`), la devise qu'il dessine (`scripts/taglines.mjs`) et les tests du format et des figures de Chladni (`tests/unit/sand.unit.mjs`) partent dans `particle-silhouette`. Ici restent les tests qui vérifient que les fichiers copiés vont avec le site, et `tests/unit/private.unit.mjs` : aucun fichier privé suivi par Git, chacun ignoré, chaque script compilé, le verrou refuse ce qui sort de ses règles.
- L'historique de Git garde les versions publiées jusqu'ici : l'utilisateur a choisi de ne pas le réécrire.

## [1.23.0] - 2026-11-25

### Ajouté
- **La devise en poussière d'or** : en tête des offres, « Le client à cœur » dessiné en grandes capitales Clivage par des milliers de grains d'or. Le curseur les écarte sur son passage, les entraîne un peu et les fait tourner de chaque côté ; derrière lui, un sillage s'efface en une demi-seconde et les grains reviennent à leur place. Sur téléphone, le doigt fait de même pendant que la page défile (`touch-action: pan-y`, écouteurs passifs). Rien ne s'y clique : le curseur reste la flèche.
- Une devise par langue, choisie avec l'utilisateur : « Le client à cœur », « Clients at heart », « El cliente, de corazón », « Il cliente nel cuore », « С заботой о клиенте ». Chaque page ne charge que la sienne. La phrase reste dans le texte (lue par les lecteurs d'écran) ; la toile est masquée à l'accessibilité.
- **Aucun coût au démarrage** : le module ne vient qu'après le chargement, sur un temps libre, quand la bande arrive à l'écran. Les grains sont précalculés (`npm run bake:grains`, `assets/grains/tagline-*.bin`, 80 Ko et 16 000 grains par langue ; un téléphone en dessine 7 000).
- Le champ du curseur vient du labo de Catapulte Mania (`pointerMove`, `pointerLeave`, `setPointer`) : appliqué dans le shader après la forme, toujours un seul envoi d'uniformes par image et rien d'alloué par image ; le repli Canvas 2D fait le même calcul. Mouvement réduit : les grains restent en place.
- Le format des grains passe à GRN2, qui garde les côtés d'une forme large (une échelle dans l'en-tête) ; le logo de la bande-son reste en GRN1, toujours lu. `grainSize` et `gain` grossissent et éclairent les grains d'une forme étalée : la devise en prend de plus gros (1,8 ×) et plus lumineux (2,4 ×), pour se lire d'un coup d'œil dans les deux thèmes.
- Tests : le format GRN2 et ses refus ; chaque langue a sa devise, en deux lignes, la même que le texte lu ; rien n'est demandé avant la bande, puis seule la langue de la page ; le curseur et le doigt remuent les grains ; mouvement réduit sans erreur.

## [1.22.0] - 2026-11-25

### Ajouté
- **Du sable sur un haut-parleur** : quand la bande-son joue, un son soutenu range les grains du logo en figure de Chladni (les lignes nodales d'une plaque qui vibre), tenue dans l'hexagone du logo ; la figure fond dans le logo quand la musique se calme. La basse fait sauter les grains ; une musique plus claire dessine une figure à plus de lignes, qui change sur un temps fort, au plus toutes les 2,8 s.
- **Les cassures de la marque** : chaque nouvelle partie ne souffle plus le logo. Des fissures de lumière partent du point d'impact le long de la fracture 3D de la scène de marque, un temps d'arrêt, puis les éclats partent en poussière sur leurs trajectoires et le logo se reforme. Hors de l'écran, la cassure est sautée.
- Mouvement réduit : le logo reste immobile, seule la lumière des fissures paraît. Sans WebGL2 (repli Canvas 2D), l'ancien souffle reste.
- Préparé par la session de la scène de marque, sur un prototype validé par l'utilisateur le 25 novembre 2026, et intégré ici. Un second analyseur (2 048 points) est branché sur celui du moteur, qui ne change pas ; les figures se calculent à la première écoute, une par tâche. Toujours un seul appel de dessin, rien d'alloué par image.
- `assets/grains/emblem-shards.bin` (28 Ko, 73 éclats) va grain pour grain avec `emblem.bin` : si les grains sont recalculés (`npm run bake:grains`), les éclats doivent l'être aussi (`brand-sting/site/bake_site_shards.py`, Blender) ; un test unitaire échoue tant qu'ils ne correspondent pas. Le fichier est lu avec vérification (taille, en-tête, nombre de grains, indices d'éclat).
- Tests : la lecture des éclats et ses refus, chaque figure tenue dans l'hexagone ; une nouvelle partie déclenche la cassure, qui se termine.

## [1.21.0] - 2026-11-25

### Ajouté
- **Le logo en grains de la bande-son** : en tête du lecteur de la section « Bande-son », l'hexagone et son A dessinés par des milliers de grains d'or, en ambiance « poussière ». Au repos, ils respirent ; quand la musique joue, le niveau des graves et des médiums de l'analyseur les gonfle et les fait scintiller ; chaque nouvelle partie du morceau les souffle, puis le logo se reforme. Or du thème sombre, or foncé imprimé sur le papier du thème clair. Il remplace le petit spectre à côté du titre.
- L'effet vient du labo de Catapulte Mania (le nôtre, sans dépendance, WebGL2 avec un repli Canvas 2D) : copié dans `js/fx/particle-silhouette.js`, réduit à ce que le site emploie, avec `setEnergy()` pour la musique et des grains précalculés.
- **Aucun coût au chargement** : le module ne se charge qu'à l'approche de la section, et les grains du logo sont précalculés par `npm run bake:grains` (`assets/grains/emblem.bin`, 70 Ko, 14 000 grains ; un téléphone en dessine 6 000). Le fichier est vérifié à la lecture : taille avant tout, en-tête, nombre de grains, valeurs.
- Mouvement réduit : le logo reste immobile, doucement éclairé. Décoratif : masqué aux lecteurs d'écran, le nom du morceau reste dans le texte.
- Tests : le format du fichier (aller-retour, refus d'un fichier tronqué, trop grand ou menteur) ; rien n'est demandé au chargement, puis la scène s'allume à l'approche, sans erreur, avec et sans mouvement réduit.

## [1.18.4] - 2026-11-24

### Ajouté
- **Le fichier de validation de Google Search Console**, `/googled16b9e042ea88c46.html`, à la racine du site, servi octet pour octet (une ligne, sans gabarit ni redirection) : il prouve que adamrodwebdev.com appartient à l'utilisateur, pour la fiche Google Play de Lumirift et, plus tard, AdMob. Ce n'est qu'un jeton public, sans secret. Il reste en place tant que la propriété est validée par ce fichier ; un test vérifie qu'il est servi tel quel.

## [1.18.3] - 2026-11-24

### Modifié
- **La politique de confidentialité de l'application Lumirift dit où va la sauvegarde** (« Where your progress is kept », dans les quatre langues) : l'utilisateur a activé la sauvegarde Android des parties le 24 novembre 2026. Si la sauvegarde du téléphone est activée, Android copie la sauvegarde du jeu, et elle seule, dans le compte Google du joueur (chiffrée avec le verrouillage de l'écran depuis Android 9) ; nous ne la voyons jamais, et la page dit comment la couper. Texte repris mot pour mot du dépôt du jeu (adamrodwebdev/lumirift#75, `docs/privacy/index.html`, commit 7e9c50c), qui reste la source. La date de la page ne change pas (même jour).

## [1.18.2] - 2026-11-24

### Ajouté
- **La politique de confidentialité de l'application Android de Lumirift**, `/lumirift/privacy/`, en anglais, français, indonésien et russe : ce qui reste sur le téléphone, ce que traitent Google AdMob (publicités, formulaire de consentement) et Google Play (l'achat « sans pub »), les autorisations, le contact (`contact@adamrodwebdev.com`). Google Play exige cette adresse avant le test fermé ; elle ne bouge plus. La page du jeu y mène depuis son pied de page.

## [1.18.1] - 2026-11-23

### Corrigé
- **L'accueil ne bloque plus le téléphone pendant son chargement.** Sur mobile, Lighthouse le notait de 96 à 99 par le seul temps de blocage. Trois causes, mesurées par des traces de Chrome au ralenti 4 ×, variante par variante :
  - **L'arrivée des polices remettait toute la page en page d'un coup** (300 à 400 ms au ralenti). Chrome mesure chaque lettre de chaque taille d'une police web à sa première mise en page (0,3 ms par lettre et par taille pour Barlow, 0,6 pour Clivage, sur un téléphone simulé), et l'accueil emploie Clivage à 19 tailles et Barlow à 14 avant ses îlots. Ce n'est ni l'axe variable ni le dessin de Clivage : une copie fixe de la police, ou Barlow sous son nom, coûtent autant. Les polices sont maintenant chargées, puis données aux morceaux de la page un par un, ceux de l'écran d'abord, chacun dans sa tâche (`scripts/after-first-paint.mjs`, règle « Polices bloc par bloc » de `css/style.css`). Le titre du hero attend la sienne pour se briser. Sans JavaScript, rien ne change.
  - **Le carrousel des réalisations se montait au démarrage**, quatre à sept écrans sous l'arrivée, et mettait ses diapositives en page dans la même tâche (180 ms au ralenti) : il se monte maintenant à l'approche de sa section, comme celui des créations.
  - **Le lecteur de la bande-son lisait la taille de son canevas pendant son montage**, ce qui forçait la mise en page : son premier tracé attend l'image suivante.

### Modifié
- **Une taille par rôle** (validé le 23 novembre 2026 sur captures avant / après) : 35 tailles fixes voisines de quelques dixièmes de pixel (0,85, 0,92, 0,95 rem…) passent par six jetons nommés (`--size-tag`, `--size-label`, `--size-note`, `--size-text`, `--size-ui`, `--size-name`). Le téléphone mesure 26 combinaisons de police et de taille à l'arrivée des polices au lieu de 34 (30 au lieu de 38 sur ordinateur). Les écarts restent d'un pas de 0,05 à 0,1 rem : boutons et menus à 1 rem au lieu de 1,05, libellés en capitales à 0,9 rem ; le titre « Maintenance et hébergement » prend la taille des noms de formule voisins (1,25 rem au lieu de 1,15). L'échelle fluide (titres, texte courant, hero), les prix et le logo ne changent pas.
- Mesures, sur le serveur local qui applique les en-têtes de Netlify, en passages alternés avec la 1.18.0, cinq passages Lighthouse mobile de chaque côté :
  - machine au repos, avant la taille par rôle : temps de blocage médian au ralenti 4 × de 631 à 649 ms → 49 ms ; Lighthouse de 96 à 99 (blocage simulé médian 164 ms) → 99 à 100 (74 ms) ;
  - avec la taille par rôle, machine au repos (24 novembre) : pire de trois passages mobiles à 100 dans les quatre catégories sur `/`, `/it/` et `/ru/`, et 99 en performance sur `/en/` et `/es/` (100 ailleurs) ; ordinateur à 100 partout, aucune erreur dans la console. Sur `/en/`, en passages alternés avec la 1.18.0 : 100 à chacun des cinq passages (blocage simulé médian 54 ms), contre 96 à 100 (91 ms).
  - Ce qui reste vient de la première mise en page de la page, avant le premier affichage, que la simulation de Lighthouse place parfois juste après ; la taille par rôle la raccourcit.

## [1.18.0] - 2026-11-18

### Ajouté
- **La licence des polices Ressac** (CLUF, version 1.0, en vigueur depuis le 18 novembre 2026, une fois la convention avec le médiateur CM2C signée), vers laquelle renvoie la case « Conditions » du paiement Gumroad : `/ressac/licence/` en français, qui prévaut, et `/en/ressac/licence/` en anglais. Chaque page le dit et mène à l'autre. Pour les autres langues du site, il n'existe pas de licence traduite : les moteurs de recherche reçoivent l'anglaise.
- **Le texte de la fonderie, mot pour mot** : des copies exactes des fichiers du dépôt `type-foundry`, au commit noté dans le code, vérifiées à chaque génération par leur identifiant Git. Un test compare le texte de la page à celui du fichier, mot à mot et dans l'ordre. Sur la page française, la typographie française s'applique au rendu sans changer un mot : espaces insécables avant ; : ! ? » et après «, dans les nombres (10 000), entre un nombre et son unité (25 $) et dans les numéros de téléphone. Aucune ligne ne commence plus par un point-virgule, aucun « 10 000 » ne se coupe.
- **Une page faite pour lire un contrat** : un sommaire des 18 articles, de l'annexe des prix et de l'historique, qui suit la lecture sur grand écran. Chaque article a son ancre stable (`#article-14`, `#section-14`, `#article-10-4`), et le saut vers une ancre est immédiat, depuis le sommaire comme depuis un autre site. Le texte se sélectionne, titres compris. Sur téléphone, un tableau trop large défile dans son cadre, avec une ombre au bord ; celui des prix, à trois colonnes, se replie. À l'impression, la page sort en noir sur blanc, sans menu.

- **La médiation de la consommation dans les mentions légales** (`#mediation`) : la convention avec CM2C est signée le 18 novembre 2026, valable trois ans. La clause est celle que CM2C fournit à ses adhérents, en français, avec la typographie française (espaces insécables) et des liens vers le téléphone, la page de saisine et le courriel. Elle est traduite en anglais, et dans la page anglaise, où mènent le russe, l'italien et l'espagnol, en russe, en italien et en espagnol ; chaque version précise que la médiation se fait en français.

### Performance
- **Le texte du contrat se lit dans les polices du système**, comme le texte courant des pages russes ; les titres gardent la signature. Avec Barlow, le texte visible sur ordinateur se recomposait à l'arrivée de la police (décalage de mise en page de 0,12, performance à 96) et l'article visé par une ancre glissait de 300 px. Même un repli calé sur la chasse de Barlow laissait un mot changer de ligne (0,03 à 0,10). Sans police de texte à attendre, rien ne bouge, et la page télécharge 45 Ko de moins.
- **Pas de défilement doux sur ces pages** : il mettait plus d'une seconde à traverser le contrat jusqu'à un article.
- **Les mentions légales se lisent aussi dans les polices du système**, titres en signature : avec Barlow, la page anglaise se recomposait à l'arrivée de la police (décalage de 0,02 sur ordinateur).

### Corrigé
- **`/es/` revient à 100 sur ordinateur** : le titre du hero est 4 % plus petit. Depuis « WebTech » (1.17.0), il dépassait d'un cheveu le paragraphe espagnol, le plus court des cinq ; or il entre en se dévoilant, et Chrome ne le compte qu'à la fin de cette entrée. Lighthouse retenait donc le titre comme plus grand élément vers 0,9 s, au lieu du paragraphe affiché dès le premier rendu (0,37 s). Les autres langues, dont l'italien, étaient au bord du même basculement.

### Modifié
- Le remplissage des gabarits et l'écriture des pages sortent de `scripts/build-pages.mjs` pour un module partagé, `scripts/template.mjs`. Les autres pages générées restent identiques, octet pour octet.

### Qualité
- `npm test` : 17 tests unitaires et 124 tests Playwright passés, 2 sautés (Chromium, téléphone et ordinateur). Nouveaux : les copies identiques à la source, le texte rendu mot pour mot, les ancres, le Markdown refusé (titre ###, lien, citation, HTML, italique, tableau ou liste mal formés), le texte échappé et la typographie française ; dans le navigateur, le sommaire complet, l'autre langue et les liens alternatifs, la sélection, le texte en polices du système sans Barlow demandée, l'ancre juste après l'arrivée des polices, aucun défilement horizontal de 320 à 2560 px, le bouton de thème ; la médiation dans les mentions légales (coordonnées et liens de CM2C, typographie française, versions russe, italienne et espagnole, aucun débordement à 320 px).
- Lighthouse, sur le serveur local qui applique les en-têtes de Netlify, préchauffage puis pire de trois passages mobiles, et sur ordinateur : 100 dans les quatre catégories pour les deux pages de licence et les deux pages de mentions légales, sans aucun décalage, et 100 sur ordinateur pour toutes les pages, `/es/` compris. Sur mobile, les accueils et `/lumirift/`, que cette version ne touche pas sinon par la taille du titre, varient avec la charge de la machine par le seul temps de blocage (de 88 à 100 le 18 novembre, avec un navigateur et l'antivirus actifs ; le plus grand élément ne bouge pas) : mesurée en alternance dans les mêmes conditions, la 1.15.0 publiée fait de même, et la page de Lumirift ne diffère d'elle que par le nom de la marque.
- Autres navigateurs : la suite tourne aussi sous WebKit (ordinateur et téléphone) une fois les noms de police comparés sans guillemets et `user-select` lu sous `-webkit-` ; il y reste trois écarts propres à WebKit sous Windows, sans défaut du site (une violation de CSP signalée pour tout `<select>`, même nu ; l'audio qui ne démarre pas sans écran ; le repli de la signature qui ne trouve pas Arial Bold). Firefox ne se lance pas sur cette machine.

## [1.17.0] - 2026-11-17

### Ajouté
- **L'offre commerciale en tête de l'accueil**, juste après le titre : trois formules (vitrine essentiel dès 1 200 €, vitrine complet dès 2 200 €, recommandée, application web sur devis), la maintenance et l'hébergement (Veille 49 €, Suivi 79 €, Partenaire 99 € par mois) et un pré-audit d'accessibilité WCAG 2.2 à 390 €. Prix nets, TVA non applicable, « à partir de » et ouverts à la discussion ; devis gratuit. Chaque langue écrit les prix à sa façon (« 1 200 € », « €1,200 », « 1200 € »). Tout est rendu à la génération (`scripts/offers.mjs`, prix dans `js/data/offers.js`) : la section se lit sans JavaScript.
- **Le pré-audit cite l'Acte européen sur l'accessibilité pour ceux qu'il concerne seulement** : les sites marchands des entreprises de 10 salariés ou plus (les micro-entreprises en sont exemptées pour les services).
- **Les boutons des offres choisissent le type de projet du formulaire** (lu dans une liste fermée, jamais pris tel quel dans la page).
- **Formulaire** : les types « Maintenance mensuelle » et « Pré-audit d'accessibilité », les budgets « Moins de 1 000 € » et « 1 000 à 2 000 € ».
- **Témoignages** : une place prête (`js/data/testimonials.js`), absente du site tant qu'aucun vrai avis n'existe. Rien n'est inventé.
- **Appel vidéo et profil Malt** : `bookingUrl` (Cal.com) et `maltUrl` dans `js/config.js`. Tant qu'ils sont vides, ni bouton ni ligne ne sont générés ; une fois renseignés, ce sont de simples liens vers un nouvel onglet, aucun widget. Seules les adresses https de `cal.com` et `malt.fr` sont admises, sinon la génération échoue.
- **Les offres dans les données structurées** (`makesOffer` du `ProfessionalService`).
- **Tests unitaires** (`npm run test:unit`, node:test) : prix dans chaque langue, liens sortants et leur table d'entrées hostiles (http, autre domaine, identifiants dans l'adresse, `javascript:`, valeurs qui ne sont pas des chaînes), témoignages échappés, données structurées. `npm test` les lance avant Playwright.

### Modifié
- **L'accueil réordonné pour un artisan ou un commerçant** : Offres, Services, Réalisations, Méthode, Créations, Bande-son, Contact (panneaux 01 à 07). Le carrousel est coupé en deux : les sites et applications (Skull Darts 71, Plumb, Aplomb Cordeau, Cocorico), puis les jeux dans « Créations ». Le menu : Offres, Services, Réalisations, Créations, Contact ; la méthode et la bande-son restent dans la page et le pied de page.
- **Le nom commercial partout : AdamRodWebTech** (logo, titre, titres de pages, données structurées, manifeste, pages 404 et de remerciement, mentions légales, crédits). Le domaine, l'e-mail et les comptes restent en « adamrodwebdev ». L'image de partage est refaite au nouveau nom, dans la police signature (156 Ko au lieu de 256).
- **Le titre d'accueil parle aux entreprises** (« Des sites rapides, clairs et bien référencés pour les artisans, commerçants et indépendants… »), son premier bouton mène aux offres ; localisation « Saône-et-Loire, partout à distance ». Titres et descriptions des pages citent les sites vitrines et leurs prix d'appel.
- La carte Performance des services annonce « Lighthouse 100 dans les quatre catégories » (au lieu de « Objectif 95 et plus »).

### Performance
- **Les cartes invisibles des carrousels ne sont plus peintes** (`visibility: hidden` au-delà de deux cartes de distance), et l'illustration active d'un carrousel hors de l'écran ne s'anime plus. La 1.16.0, en passant de 8 à 11 cartes, avait alourdi le chargement sans que ce soit mesuré (sa mesure Lighthouse avait été remise à plus tard, machine trop chaude).
- **Le carrousel des créations se monte à l'approche de sa section** (une fois et demie la hauteur de la fenêtre avant), hors de la vue : il ne pèse plus sur le démarrage.
- Les cartes des offres apparaissent sans le flou d'entrée, qui alourdissait la mise en page à l'arrivée des polices.
- Les prix utilisent une espace insécable que la police signature dessine (elle n'a pas l'espace fine du français : « 1200 € » s'affichait collé).

### Qualité
- `npm test` : 9 tests unitaires et 98 tests Playwright passés, 2 sautés (Chromium, téléphone et ordinateur), dont les offres dans les cinq langues, les boutons d'offre, l'ordre de l'accueil et ses deux carrousels, les blocs absents tant que leur donnée manque, la marque sur chaque page et les offres sans JavaScript.
- Lighthouse : accessibilité, bonnes pratiques et SEO à 100 sur `/`, `/en/` et `/ru/`, sur mobile comme sur ordinateur ; performance à 100 sur ordinateur. **Performance mobile pas encore confirmée à 100** : sur une machine occupée par d'autres programmes, le pire de trois passages a varié de 98 à 100 pour un même code. En passages alternés sous la même charge, la 1.17.0 fait jeu égal avec la 1.15.0 publiée sur l'accueil (blocage médian 111 et 110 ms) et reste un peu plus lourde sur `/ru/` (92 contre 65 ms). À mesurer de nouveau machine au repos avant la publication.
- Captures de l'accueil et du contact en clair et en sombre, sur téléphone (390 px) et sur ordinateur (1280 px) ; aucun défilement horizontal, aucune erreur dans la console.
- Un plantage de Chromium sans écran, sur ordinateur, quand une vraie souris bouge pendant un défilement en douceur, existe déjà dans la 1.15.0 publiée (2 passages sur 10) : le test des boutons d'offre clique sans souris, et le plantage est suivi à part.

## [1.16.0] - 2026-11-17

### Ajouté
- **Trois projets dans le carrousel**, avec leurs textes dans les cinq langues et leur ligne dans la liste sans JavaScript :
  - **Aplomb Cordeau**, après Plumb : la GT fictive en 3D temps réel et son configurateur dans la scène, avec son lien GitHub Pages. Son illustration montre la voiture de profil sur une route mouillée : les roues tournent, le marquage défile, le bandeau lumineux pulse et un reflet traverse la carrosserie, découpé par sa silhouette.
  - **Short Reel**, après Lumirift : le jeu d'action fait en quatre jours pour l'Epic AI MegaJam 2026 (Unreal Engine 5), avec son lien itch.io. Son illustration est une bande de film : les ciseaux coupent une image, qui sort de la bande, glisse et se recolle deux images plus loin, puis la bande se rembobine.
  - **Cocorico**, « En développement », sans lien : le carnet de basse-cour qui tourne sur le PC de la maison (dépôt privé, aucun serveur). Son illustration : un coq qui chante, une poule et un poussin qui picorent, un œuf, et la jauge de l'accueil de l'application (« 9 semaines sur 12 »).
- Au repos, et donc en mouvement réduit, chaque illustration reste lisible : la voiture à l'arrêt et le reflet hors du cadre, l'image à sa place dans la bande, les volailles debout.

### Qualité
- `npm test` (Chromium, téléphone et ordinateur) : 85 tests passés, 2 sautés, 1 échec isolé. Sur ce passage, le formulaire de contact n'avait pas démarré au bout de 30 secondes (aucun îlot Vue n'avait démarré), pendant que la carte graphique tournait à 98 % pour un autre programme ; relancés trois fois, les deux tests du formulaire passent 12 fois sur 12, en 6 secondes. Le démarrage différé n'est pas touché par cette version.
- Les trois fiches vues au téléphone (390 px) en thème clair et sombre, et à l'ordinateur (1280 px) : aucun défilement horizontal, aucune erreur dans la console.
- Lighthouse pas encore mesuré : à faire avant la publication, machine au repos.

## [1.15.0] - 2026-11-16

### Ajouté
- **La signature parle russe** (Clivage 1.100) : les 33 lettres de l'alphabet russe, capitales et minuscules, Ё et Й compris. Les lettres que le russe partage avec le latin (А, В, Е, К, М, Н, О, Р, С, Т, Х, et а, е, о, р, с, у, х) reprennent les dessins de la signature ; les autres (Б, Г, Д, Ж, З, И, Л, П, У, Ф, Ц, Ч, Ш, Щ, Ъ, Ы, Ь, Э, Ю, Я…) sont taillées dans le même cristal, facettes de 30° et pointes, et se brisent sur le même axe. Les pages russes parlent enfin avec la même voix que les autres : menus, titres, boutons, étiquettes.

### Modifié
- **La signature tient en deux fichiers, un par alphabet**, déclarés avec leur `unicode-range` : latin (30,1 Ko) et cyrillique (20,2 Ko). Une page française, anglaise, italienne ou espagnole ne télécharge que le premier, un peu plus léger que l'unique fichier de la 1.14 (30,6 Ko) ; une page russe télécharge les deux, pour ses chiffres, sa ponctuation et le logo. Les fichiers changent de nom (`clivage-v2-latin.woff2`, `clivage-v2-cyrillic.woff2`), puisqu'ils restent un an en cache.
- **En russe, seul le texte courant garde les polices du système** (Barlow n'a pas de cyrillique) ; la règle de la 1.14 qui y renvoyait aussi les titres disparaît.
- **Le repli calé a son pendant cyrillique** : Arial Bold à 77,95 % pour les lettres russes (76,7 % pour le latin), mesuré sur les titres, menus et boutons russes du site. Aucune ligne ne bouge à l'arrivée de la signature, en russe comme en français.

### Performance
- **Fermé, le menu des langues n'est plus mis en page.** Le Chrome sans écran de Lighthouse met en page le contenu d'un `<details>` fermé : sur chaque page latine, il téléchargeait le fichier cyrillique pour le seul « Русский » du menu, et toute la page se recomposait à son arrivée (un passage mobile de l'accueil était tombé à 99). Le cyrillique ne vient plus qu'à l'ouverture du menu.

### Qualité
- `npm test` : 86 tests passés et 2 sautés, dont le russe entièrement en Clivage avec ses deux fichiers, une page latine qui ne charge que le fichier latin (le cyrillique seulement à l'ouverture du menu des langues) et aucun décalage à l'arrivée de la signature, en français comme en russe.
- Lighthouse, sur le serveur local qui applique les en-têtes de Netlify : 100 dans les quatre catégories sur chacun des trois passages mobiles de l'accueil, de `/en/`, de `/ru/` et de `/lumirift/`, et sur ordinateur ; décalage de mise en page (CLS) à 0. Une page latine pèse 237 Ko, sans le fichier cyrillique (259 Ko quand le menu le faisait venir).

## [1.14.1] - 2026-11-16

### Corrigé
- **Une sélection ne couvre plus le site de pavés dorés.** Les titres et l'interface (hero, logo, menus, boutons, étiquettes, panneau HUD, numéros, lecteur de la bande-son, « 404 ») ne se sélectionnent plus, et l'appui long d'un téléphone n'y ouvre plus de menu. Les textes, l'adresse e-mail, les coordonnées et les mentions légales restent sélectionnables, pour copier, traduire ou faire lire la sélection à voix haute ; leur sélection est un voile doré qui garde la couleur du texte.

### Qualité
- `npm test` : 84 tests passés et 2 sautés, dont la sélection (styles calculés, et un vrai glisser de souris : rien sur le titre du hero, le texte du paragraphe).

## [1.14.0] - 2026-11-15

### Ajouté
- **Clivage, la police signature du site**, inventée et dessinée pour AdamRodWebDev : **exclusive, jamais vendue, tous droits réservés** (`fonts/LICENCES.md`, et les mentions du fichier lui-même). Au repos, la grandeur de la technologie : des capitales et des minuscules taillées comme du cristal, arrondis hexagonaux aux facettes de 30° (l'angle de l'hexagone du logo), bols en flèche, diagonales en pointe. Le long de son axe animé, `FRAC`, la rupture d'une humanité divisée autour d'elle : le verre se fend en éclats, le signal se perd en lignes de balayage, le mot se déchire en deux. Son nom tient les deux : le clivage d'un cristal et celui qui divise une société.
- Une police variable WOFF2 de 30,6 Ko, quand Rajdhani pesait 46,5 Ko en trois fichiers : latin du français, de l'anglais, de l'espagnol et de l'italien, crénage, et des chiffres tabulaires qui font enfin agir `font-variant-numeric: tabular-nums` (l'horloge du hero et les compteurs ne tremblent plus).

### Modifié
- **Tout l'affichage passe à la signature** : logo, hero, titres, menus, boutons, étiquettes, grands chiffres. Barlow garde le texte courant. Rajdhani est retirée.
- **Les titres arrivent brisés et se réparent** en apparaissant, à la place des lettres tirées au hasard : l'animation joue sur l'axe de la police, le texte du DOM ne change plus (les lecteurs d'écran lisent le vrai titre) et la chasse reste la même (aucune mise en page recalculée). Le hero se brise puis se répare dès que la police est arrivée ; le logo et les titres se fissurent au survol (souris) ; les « 404 » perdent leur signal et restent brisées. Avec « réduire les animations », rien ne bouge.
- « WebDev », les numéros de section, le titre du lecteur et les « 404 » passent du contour au remplissage doré : un contour CSS tracerait les lignes de cassure de la signature. Les numéros de section restent fêlés, immobiles.
- Russe : la signature n'a pas de cyrillique ; les titres gardent les polices système, comme avec Rajdhani, mais le logo, le titre du hero et les numéros, en latin, restent en signature.

### Performance
- **Les animations de la signature jouent par paliers** (une quinzaine d'états au lieu d'une image par trame) : chaque état recalcule la mise en forme des grandes lettres variables. Le travail de style et de mise en page au chargement retombe d'environ 3,5 s à 1 s (temps simulé par Lighthouse), moins qu'avant le changement de police, et la note ne flanche plus quand la machine est occupée. Par paliers, le signal saute puis se rétablit.
- **Rien ne bouge quand la signature arrive** : elle reprend la hauteur de capitale, la boîte de ligne et les chasses de Rajdhani, et son repli calé (Arial Bold à 76,7 %, déclaré dans la feuille copiée dans chaque page) sert dès le premier affichage.

### Qualité
- `npm test` : 82 tests passés et 2 sautés, mobile et bureau sur Chromium, dont la signature chargée sans gras simulé et sans Rajdhani, les titres qui se réparent, le mouvement réduit, l'absence de contour, le russe, aucun décalage à l'arrivée de la police (mêmes hauteurs qu'avec son repli) et le hero, les titres et le logo qui tiennent dans l'écran de 320 à 2560 px.
- Lighthouse, sur le serveur local qui applique les en-têtes de Netlify : 100 dans les quatre catégories sur chacun des trois passages mobiles de l'accueil, de `/en/` et de `/lumirift/`, et sur ordinateur. Le décalage de mise en page (CLS) tombe à 0 (il était de 0,022 sur l'accueil et de 0,026 sur Lumirift, à l'arrivée de Rajdhani).

## [1.13.1] - 2026-11-09

### Sécurité
- **Données vérifiées à la porte** (règle du 9 novembre 2026) : le formulaire envoie des textes nettoyés (caractères invisibles et de contrôle, inversions bidirectionnelles et espaces de largeur nulle retirés, Unicode composé, espaces resserrés), chacun borné dans le code (nom 80, adresse 180, entreprise 120, message 1 500 caractères) ; le type et le budget viennent de leurs listes, même si la page a été modifiée. Le formulaire sans JavaScript porte les mêmes longueurs maximales (`js/input.js`, portage du nettoyage partagé).
- La glissière de la bande-son, l'ancre gardée au changement de langue et l'instant de départ des clips de Lumirift sont lus strictement (un nombre fini, une ancre de section, des chiffres).

### Modifié
- **Le curseur dit ce qui se clique** : la flèche sur tout le contenu, la main sur les seuls liens, boutons et contrôles, la barre de texte dans les champs.

### Qualité
- `npm test` : 69 tests passés et 1 sauté, mobile et bureau sur Chromium, dont un formulaire rempli de caractères piégés, les longueurs maximales avec et sans JavaScript, et le curseur.

## [1.13.0] - 2026-11-09

### Ajouté
- **Plumb dans les projets**, après Skull Darts 71 : la page produit immersive en 3D d’une fléchette fictive, publiée sur GitHub Pages (https://adamrodwebdev.github.io/plumb-darts/). Elle a sa propre illustration animée, une vue éclatée dont la pointe, le fût, la tige et l’ailette se rassemblent puis s’écartent ; au repos, et pour qui réduit les animations, la vue reste éclatée.
- Textes dans les cinq langues ; la liste lisible sans JavaScript la cite aussi.

### Qualité
- `npm test` : 63 tests passés, sur Chromium (téléphone et bureau). Carte vérifiée à 1280 × 800 et à 375 × 812 : aucun défilement horizontal.

## [1.12.2] - 2026-11-09

### Corrigé
- **Mentions légales (FR et EN) : l'immatriculation au RCS.** L'entreprise est inscrite au Registre du commerce et des sociétés, pas seulement au RNE : les pages indiquent désormais « 840 846 927 RCS Chalon-sur-Saône », comme l'exige l'article R123-237 du Code de commerce (mention RCS suivie de la ville du greffe), en plus du SIRET.

## [1.12.1] - 2026-11-06

### Modifié
- **« Sfumato » orchestré, plus vocal et plus dramatique**, sur la même ossature (grille, mélodie, pulsation, basse, batterie, structure) :
  - **orchestre** : violons et altos entrent par pupitres, violoncelles et contrebasses portent la basse, spiccato en croches puis en doubles croches, cors tenus et en crescendo vers chaque phrase, trombones sur les temps forts de l'apogée, timbales accordées sur la fondamentale ;
  - **voix** : chœur à quatre voix dont la voyelle glisse (« ou », « o », « a ») selon la partie, voix soliste plus présente, liée d'une note à l'autre par un port de voix, seconde voix à l'apogée puis doublure à l'octave ;
  - **dramaturgie** : roulements de timbale et cymbales à l'envers avant chaque partie, rupture à la fin de la montée (la batterie se tait, le roulement enfle) puis l'apogée frappée par tout l'orchestre, coup final sur la dominante avant le retour, dernier accord à vide sur un roulement qui s'éteint.
- Le moteur se sépare en trois : pupitres (`instruments.js`), arrangement (`arrangement.js`), mixage et lecture (`sfumato.js`). Les deux premiers ne se chargent qu'à la première écoute, comme lui.
- Sur un appareil de 4 cœurs ou moins, les ensembles jouent deux voix par note au lieu de trois.

### Corrigé
- Les glissements de hauteur et de filtre partent de l'instant de leur note (ils partaient du début du morceau).

### Qualité
- Rendu hors ligne et analysé : niveau de -30 dB (éveil) à -15 dB (apogée), brillance de l'apogée à 1 800 Hz, aucun écrêtage (crête à 0,82).
- Temps réel vérifié : l'apogée jouée 12 s dans Chrome à 48 kHz, horloge audio au pas de l'horloge réelle (rapport 0,999), avec trois comme avec deux voix par note.
- `npm test` : 63 tests passés et 1 sauté, sur Chromium seulement. La page ne précharge toujours que la partition et la bande-son ; l'orchestre se charge au premier clic.



### Ajouté
- **Nouveau thème, « Sfumato »** : composition originale de 3 min 23 en cinq parties (Éveil, Signal, Montée, Apogée, Retour), mi mineur, 116 BPM joués en demi-temps. Pulsation à délai pointé, nappes, chœur et voix sans paroles (formants), basse en sidechain, cloche FM, percussions de film en demi-temps, cordes à l'apogée. Toujours synthétisé en direct, sans fichier audio, chargé au premier clic.
- **Interrupteur du son dans l'en-tête**, à côté du thème : un bouton bascule (`aria-pressed`), ondes quand la musique joue, croix quand elle est coupée.
- **Section « Bande-son »**, cinquième lien du menu : le lecteur (lecture et pause, position, volume, spectre en hexagone) et les cinq parties du morceau, chacune jouable depuis son début, la partie en cours allumée (`aria-current`). Sans JavaScript, les parties restent lisibles. Touches multimédia et écran verrouillé (Media Session).
- Textes dans les cinq langues.

### Modifié
- **L'ancien lecteur flottant disparaît** (bas de l'écran, réglages cachés) : peu accessible, et il masquait le contenu. « Ascension » est remplacé par « Sfumato ».
- En-tête : sous 440 px, le logo seul porte la marque (le titre du hero la répète dessous) ; sous 1120 px, les cinq liens passent dans le menu. Le logo ne se laisse plus écraser entre 861 et 1023 px (c'était déjà le cas avec quatre liens), ni en russe, la langue la plus large.
- Contact devient le panneau 05.

### Qualité
- Le thème rendu hors ligne et analysé : mi mineur, 115 à 116 BPM, aucun écrêtage (crête à 0,79), niveau qui monte d'environ 13 dB de l'éveil à l'apogée et brillance de 840 Hz à 2 200 Hz.
- `npm test` : 63 tests passés et 1 sauté, sur Chromium seulement. Nouveaux tests : la partition (chaque note dans sa mesure, chaque accord défini), l'interrupteur de l'en-tête lance et coupe le thème et le lecteur suit, une partie se joue depuis son début et s'allume, la section sans JavaScript. Le test de l'en-tête couvre 10 largeurs, dont 440, 861 et 1120 px.
- Aucun défilement horizontal de 320 à 2560 px, en français et en russe.
- Lighthouse 13.6 : 100 dans les quatre catégories sur `/`, `/en/`, `/ru/` et `/it/`, sur mobile (pire de trois passages) comme sur ordinateur.



### Ajouté
- **Profondeur** : Services, Projets, Méthode et Contact deviennent des panneaux qui glissent sur la section d'avant, bord haut en marche biaise liseré d'or. Ils recouvrent la marge de la section précédente, jamais son contenu ; le hero passe sous le premier panneau quand on défile, et le bord du suivant se voit dès le premier écran.
- **Plaques** : les cartes des services, les étapes de la méthode et le formulaire reposent sur une plaque d'or décalée ; une carte s'en détache au survol. Les étapes de la méthode deviennent des cartes, l'hexagone à cheval sur leur bord, posé sur la ligne qui les relie.
- **Trois plans en défilant** : un grand numéro au fond de chaque panneau (01 à 04) va moins vite que la page, deux éclats d'or devant vont plus vite, les plaques traînent légèrement. Animations liées au défilement, `transform` seulement ; immobiles avec les animations réduites et dans les navigateurs qui ne les connaissent pas.

### Qualité
- Aucun défilement horizontal de 320 à 2560 px (10 largeurs, page parcourue de haut en bas, garde-fou du `body` retiré pour la mesure), en français et en russe.
- `npm test` : 55 tests passés et 1 sauté, sur Chromium seulement.
- Lighthouse 13.6 : 100 dans les quatre catégories sur `/`, `/en/` et `/ru/`, sur mobile (pire de trois passages) comme sur ordinateur.



### Corrigé
- **Effet de survol des titres** : la souris immobile sur un titre relançait l'effet en boucle (14 fois en 3 secondes). L'animation découpe et décale le titre : il sortait de sous la souris, et chaque retour comptait comme un nouveau survol. L'effet joue maintenant une fois, et se réarme seulement quand la souris quitte l'en-tête de la section ; il ne joue plus sur un écran tactile.

### Qualité
- `npm test` : 55 tests passés et 1 sauté (le survol, sans objet sur mobile), sur Chromium seulement. Nouveau test : la souris reste sur un titre, l'effet joue une seule fois, puis une seconde fois après un aller-retour ; il échoue sur l'ancien code (5 lancements en 1,5 seconde).

## [1.10.0] - 2026-11-06

### Ajouté
- **Le site en russe, en italien et en espagnol** (`/ru/`, `/it/`, `/es/`), en plus du français et de l'anglais : accueil, page 404 et page de confirmation du formulaire dans chaque langue. Russe en *вы*, italien en *tu*, espagnol d'Espagne en *tú*. Les mentions légales restent en français et en anglais ; les autres langues mènent à l'anglaise, et le lien le dit.
- **Menu des langues** dans l'en-tête à la place du bouton FR / EN : le bouton montre la langue courante, la liste donne les cinq langues chacune dans sa propre langue, la langue courante marquée. Un `<details>` qui marche sans JavaScript ; avec Vue, il se ferme d'un clic ailleurs ou avec Échap, et garde la section affichée (`#contact`…). Le pied de page liste les autres langues.
- Pour les moteurs de recherche : liens `hreflang` vers les cinq langues et `x-default` sur chaque accueil, `og:locale:alternate` pour chaque autre langue, `inLanguage` des données structurées et plan du site à jour.

### Modifié
- **Un fichier de textes par langue** (`js/i18n/locales/`), et la liste des langues dans `js/i18n/languages.js` : chaque page ne télécharge que sa langue, préchargée avec les îlots Vue, au lieu d'un fichier commun à toutes.
- L'heure du bandeau s'affiche dans la langue de la page.
- Page russe : polices système avec cyrillique (Rajdhani et Barlow n'en ont pas).

### Corrigé
- **En-tête sur petit téléphone** : à 320 px, le bouton du menu dépassait déjà du bord (la ligne demandait 313 px pour 288), et le logo se faisait écraser jusqu'à 390 px. Le logo garde sa taille, les écarts se resserrent sur téléphone, le nom se réduit à 380 px et seul le logo reste à 340 px.
- Le serveur local (`npm run serve`) sert la page 404 de la langue de l'adresse, comme Netlify (`/ru/…` → `ru/404.html`) ; il ne connaissait que le français et l'anglais.

### Qualité
- `npm test` : 54 tests passés, sur Chromium seulement (mobile et ordinateur, la configuration du projet ne lance pas Firefox ni WebKit). Nouveaux tests : mêmes clés, listes et paramètres dans les cinq langues, sans caractère spécial de vue-i18n ; chaque accueil annonce les cinq langues et ne charge que la sienne ; le menu des langues, avec et sans JavaScript ; l'en-tête tient de 320 à 1280 px sans écraser le logo. Les contrôles de CSP, de domaines et d'erreurs couvrent les neuf nouvelles pages.
- Lighthouse 13.6 sur `npm run serve` : 100 dans les quatre catégories sur `/`, `/en/`, `/ru/`, `/it/`, `/es/` et `/lumirift/`, sur mobile (pire de trois passages après un préchauffage) comme sur ordinateur, sans erreur de console.

## [1.9.3] - 2026-11-06

### Modifié
- **Développeur web full-stack** au lieu de « front-end » partout où le site se présente : titre de la page et des résultats de recherche, titre et description de partage, données structurées (`knowsAbout` : TypeScript, PHP, Symfony, API REST en plus), pied du menu mobile, manifeste, en français et en anglais. Le texte d'accueil, l'encart « Spécialité » (Vue.js, Symfony, performance) et la carte « Applications web » (Vue 3, Symfony, API REST) le disent aussi.
- **Carte de partage** (`assets/og-image.png`) redessinée : même composition et même logo hexagonal, sous-titre « Développeur web full-stack · Vue.js et Symfony », dans les polices du site (Rajdhani, Barlow).
- **Le bloc « Made in public » de `/lumirift/` porte le logo AdamRodWebDev** (hexagone doré dans une tuile chanfreinée) à la place de l'avatar du jeu : il présente le studio, pas le jeu ; sa phrase dit « a full-stack web developer in France ».

### Qualité
- `npm test` : 26 tests passés, sur Chromium seulement (mobile et ordinateur, la configuration du projet ne lance pas Firefox ni WebKit). Lighthouse 13.6 sur `npm run serve` : 100 dans les quatre catégories sur `/`, `/en/` et `/lumirift/`, sur mobile (pire de trois passages après un préchauffage) comme sur ordinateur, sans erreur de console.

## [1.9.2] - 2026-11-02

### Corrigé
- **La CSP bloquait des scripts et des styles en ligne du site** dans les générations faites sous Windows : le script du thème sur chaque page, le style et le script propres à `/lumirift/`, le style des mentions légales (18 tests de CSP en échec, Bonnes pratiques à 88 sur `/lumirift/`). Git (`core.autocrlf`) avait réécrit les gabarits et les pages en CRLF ; la génération hachait les octets du fichier, CR compris, alors que le navigateur hache le texte que l'analyseur HTML en lit, où chaque CRLF est devenu LF. Les empreintes sont désormais calculées sur ce texte (`scripts/page-audit.mjs`), et un `.gitattributes` garde les fins de ligne en LF dans le dépôt. Sur Netlify, qui génère sous Linux, le site n'était pas touché.

### Qualité
- `npm test` : 26 tests passés. Lighthouse 13.5 sur `npm run serve` : 100 dans les quatre catégories sur `/`, `/en/` et `/lumirift/`, sur mobile (pire de trois passages après un préchauffage) comme sur ordinateur, sans erreur de console.

## [1.9.1] - 2026-11-01

### Modifié
- **Le clip de la page Lumirift montre le jeu d'aujourd'hui** : il est recoupé du clip du lundi 2 novembre, re-rendu sur la 1.45 du jeu (le puits de 10 × 18, les pièces d'un seul cristal, la constellation d'atterrissage, la faille au-dessus du puits) à la place de celui de la 1.40 : 7 s qui bouclent sans couture, 720 × 1280, sans son, 1,05 Mo. Son affiche, l'image à 0,47 s, est refaite du même clip, et la date du clip suit (`uploadDate`).
- L'affiche du clip n'existe plus qu'en JPEG et en WebP : aucun encodeur AVIF sur le poste, et une version AVIF restée ancienne aurait montré l'ancien puits.

## [1.9.0] - 2026-10-29

### Sécurité
- **Plus aucune requête vers un autre domaine** : Vue (3.5.44) et vue-i18n (11.4.16) sont servis par le site, à des versions figées par `package-lock.json` (plus de jsDelivr ni de version flottante) ; Rajdhani, Barlow et Unbounded sont hébergées dans `fonts/` (WOFF2, sous-ensemble latin, `font-display: swap`), plus de Google Fonts. La génération refuse toute ressource d'un autre domaine, et un test le vérifie dans un navigateur.
- **CSP stricte** sur tout le site : `default-src 'none'`, puis `'self'` seulement ; ni `unsafe-inline` ni `unsafe-eval`, chaque script et style en ligne autorisé par son empreinte SHA-256, calculée à chaque génération ; `form-action 'self'`, `base-uri 'none'`, `object-src 'none'`, `frame-ancestors 'none'`. Les en-têtes passent de `netlify.toml` à `dist/_headers`, écrit par la génération (`scripts/headers.mjs`).
- **Gabarits Vue précompilés** à la génération (`scripts/vue-templates.mjs`) : le navigateur reçoit la version d'exécution seule de Vue (113 Ko au lieu de 175) et ne compile plus rien avec `new Function`.
- **Fichiers internes jamais servis** : Netlify publie `dist/`, où ne sont copiés que les fichiers du site ; `/README.md`, `/CHANGELOG.md`, `/package.json` et les autres répondent 404.

### Modifié
- Le site est généré dans `dist/` par `npm run build` (après `npm ci`) ; `npm run serve` le sert en local avec les en-têtes de Netlify, CSP comprise. `index.html`, `en/index.html` et `lumirift/index.html` ne sont plus commités.
- Les fiches de Catapulte Mania et de Bastion mènent à leur page Playgama (« Jouer sur Playgama ») ; une fiche peut citer plusieurs plateformes (`play` dans `js/data/projects.js`, noms dans `js/data/platforms.js`). Ballmania est « À venir » en attendant sa page Playgama.
- Les apparitions en cascade (`--i`) et les décalages des illustrations sont réglés en CSS : la CSP bloque les attributs `style` du HTML et du balisage inséré par `v-html`. La fléchette de l'illustration de Skull Darts 71 est placée par un groupe SVG.
- Mentions légales et confidentialité (FR / EN) : responsable du traitement, données, base légale (mesures précontractuelles, article 6.1.b du RGPD), conservation (12 mois, 10 ans pour les pièces comptables d'un contrat), sous-traitants (Netlify et son filtre anti-spam Akismet, Zoho Mail dans l'Union européenne), transfert vers les États-Unis (Data Privacy Framework, clauses contractuelles types), droits et CNIL. Google Fonts et jsDelivr ne sont plus utilisés.

### Corrigé
- Le formulaire envoyé par Vue transmet la case de consentement (`rgpd=oui`), comme le formulaire sans JavaScript ; le pot de miel reste.

### Retiré
- Les démos hébergées (`/demos/catapulte-mania/`, `/demos/ballmania/` en 1.4.2, `/demos/lumirift/` en 1.5.0) : leurs adresses redirigent vers Playgama, l'accueil ou `/lumirift/`.

### Qualité
- Lighthouse 13.5 : 100 dans les quatre catégories sur mobile (trois passages après un passage de préchauffage, pire passage retenu) et sur ordinateur, sur `npm run serve` (en-têtes de Netlify, CSP comprise, compression Brotli) : accueil (pire passage : FCP 0,99 s, LCP 1,17 s, TBT 27 ms, CLS 0,022, SI 1,06 s), `/en/` (FCP 0,97 s, LCP 1,16 s, TBT 14 ms, CLS 0,002, SI 0,98 s), `/lumirift/` (FCP 0,82 s, LCP 1,44 s, TBT 0 ms, CLS 0,026, SI 0,82 s).
- Tests Playwright (`npm test`, Chromium, téléphone et ordinateur, un seul processus) : les neuf pages sans requête vers un autre domaine, sans violation de CSP ni erreur ; en-têtes de sécurité ; fichiers internes en 404 ; formulaire avec et sans JavaScript (26 tests).
- Note A+ des en-têtes (securityheaders.com, Mozilla Observatory) : à vérifier une fois en ligne.

## [1.8.1] - 2026-10-29

### Modifié
- **Plus rien ne retient le premier affichage** : la feuille `css/style.css` est copiée, minifiée, dans chaque page générée (`scripts/css.mjs`) ; la page de Lumirift n'en garde que les règles que son HTML applique (6 Ko au lieu de 41), et son document tient dans le premier aller-retour réseau.
- Les polices (Google Fonts) et, sur l'accueil, Vue, vue-i18n et les îlots ne sont demandés qu'une fois le premier affichage signalé (`scripts/after-first-paint.mjs`) : ils ne lui font plus concurrence. Les modules de l'accueil restent préchargés d'un coup ; leur liste est lue dans le code au lieu d'être tenue à la main.
- Accueil : le statut, le paragraphe et les boutons du hero sont là dès la première image (ils apparaissaient en fondu entre 0,1 et 1,6 s) ; le titre se découpe et l'emblème se dessine toujours. Le paragraphe est le plus grand élément du premier écran : en fondu, Chrome le comptait parfois tard, une fois polices et Vue arrivées (une fois sur deux à quatre selon les essais, LCP simulé de 1,1 à 2,4 s).
- Accueil : les îlots Vue (en-tête, lecteur, carrousel, formulaire) se montent chacun dans sa propre tâche, après les effets ; le carrousel et l'en-tête lisent leurs mesures après la mise en page du navigateur, plus pendant le montage.

### Corrigé
- Si le CDN de Vue ne répondait pas (réseau filtré, bloqueur), les sections de l'accueil restaient invisibles : les effets ne dépendent plus de Vue (`js/main.js` lance les effets, `js/islands.js` monte les îlots).
- Données structurées du clip de `/lumirift/` : `uploadDate` donne l'heure et le fuseau (`2026-10-29T10:08:00+01:00`), comme le demande le test des résultats enrichis de Google.

### Qualité
- Lighthouse 100 dans les quatre catégories sur mobile, trois passages après un passage de préchauffage, sur un serveur local qui compresse comme Netlify : accueil (pire passage : FCP 0,9 s, LCP 1,1 s, TBT 24 ms, CLS 0,023, SI 1,0 s), `/lumirift/` (FCP 0,7 s, LCP 1,4 s, TBT 44 ms, CLS 0,020, SI 0,8 s), `/en/` en deux passages ; 100 sur ordinateur. Avant, sur le même serveur : accueil 96 (FCP 2,1 s, TBT 120 ms), `/lumirift/` 99 (FCP 1,6 s), comme en ligne.
- Mêmes styles calculés avant et après la copie de la feuille, sur chaque élément des trois pages (clair et sombre, 360 et 1280 px) ; aucun défilement horizontal de 320 à 2560 px ; aucune erreur dans la console.

## [1.8.0] - 2026-10-28

### Ajouté
- **La page du jeu Lumirift, `/lumirift/`** (en anglais), l'adresse que donnent les réseaux sociaux : le titre du jeu dans sa police, la promesse, le bouton doré « Play free, on Playgama » (même onglet), le clip de 7 s filmé par la fabrique de clips du jeu, trois cartes (le sable qui réagit, les quatre Gardiens, quatorze façons de jouer), puis « Made in public » : trois preuves, les liens (YouTube, GitHub, TikTok, Instagram, contact) et la ligne de crédits. En-tête et pied de page du site ; la scène reste violette dans les deux thèmes.
- Le clip ne se charge qu'après la page et un moment de calme, jamais avec le mouvement réduit ni l'économie de données (l'affiche reste, avec un bouton pour le lancer) ; un bouton le met en pause. Son affiche (AVIF et WebP) est le plus grand élément affiché.
- Référencement : titre et description propres, carte de partage du jeu (1200 × 630), données structurées `VideoGame` avec son clip, page ajoutée au plan du site.
- Données structurées de l'accueil : les profils TikTok, YouTube, Instagram et GitHub (`sameAs`).

### Modifié
- La fiche Lumirift du carrousel mène à la page du jeu, plus à la démo : textes à jour (quatorze modes, campagne de 69 niveaux, quatre Gardiens, quatre langues), « 14 MODES » sur l'illustration.
- Le script de génération remplit aussi `lumirift/index.html` (un seul gabarit par page, textes dans `js/i18n/messages.js`).

### Qualité
- Lighthouse 100 dans les quatre catégories, sur mobile (trois passages après un passage de préchauffage) et sur ordinateur ; aucun défilement horizontal de 320 à 2560 px, réorganisation à 320 × 256, cibles de 44 px, aucun script de mesure ni bandeau de cookies.

## [1.7.1] - 2026-10-26

### Corrigé
- Mentions légales complétées (FR / EN) selon les obligations d'un micro-entrepreneur : éditeur Kevin Rousselet, entrepreneur individuel (EI), nom commercial AdamRodWebTech, adresse, téléphone, SIREN et SIRET (RNE), TVA non applicable (article 293 B du CGI), directeur de la publication.
- Hébergeur : coordonnées officielles de Netlify, Inc. (101 2nd Street, San Francisco), l'ancienne adresse n'étant plus valable.

## [1.7.0] - 2026-10-26

### Ajouté
- Adresse e-mail professionnelle **contact@adamrodwebdev.com** affichée dans la section contact, en français et en anglais, avec un lien `mailto:`.
- Cette adresse figure aussi dans les mentions légales (FR / EN), comme l'exige la loi pour l'éditeur d'un site.

### Modifié
- Le script de génération des pages lit l'adresse dans `js/config.js` : une seule source pour le site et le formulaire.

## [1.6.2] - 2026-10-15

### Corrigé
- Carrousel de projets sur téléphone : les flèches et le compteur sortaient de l'écran (sept puces trop larges) ; ils sont remplacés sous 768 px par des segments de progression qui montrent aussi la lecture automatique.
- Les illustrations n'étaient plus écrasées par les longues descriptions (16 px de haut pour Lumirift sur téléphone) : le carrousel prend la hauteur de sa plus haute carte et, jusqu'à 860 px, chaque illustration s'affiche entière.
- Glisser au doigt : la carte suit le doigt au pixel près, le geste n'est plus annulé dès le premier mouvement, un défilement vertical ne change plus de projet par erreur.

### Modifié
- Sur téléphone, piste plate : les cartes voisines dépassent sur les bords et un toucher les amène au centre ; plus de rotation 3D ni de filtres coûteux pendant le glisser.
- Jusqu'à 860 px, descriptions repliées à cinq lignes avec « Lire la suite » et lien d'action aligné en bas de carte.
- La lecture automatique s'arrête dès que le visiteur glisse, touche ou utilise les commandes.

## [1.6.1] - 2026-10-15

### Modifié
- Démo de Ballmania en version 1.4.2 : bouton de coupure du son sur l'écran titre et en jeu, écran titre sans défilement sur les petits téléphones en portrait.

## [1.6.0] - 2026-10-14

### Modifié
- Stackrift s'appelle désormais **Lumirift** : fiche du carrousel, textes FR / EN et contenu statique renommés, démo mise à jour (version 1.5.0 du jeu : identité « Rift », première partie guidée, musique générative) sur `/demos/lumirift/`.
- Les anciens liens `/demos/stackrift/…` redirigent (301) vers `/demos/lumirift/…`.

## [1.5.0] - 2026-10-13

### Ajouté
- Projet **Stackrift** dans le carrousel, en français et en anglais : démo jouable (cinq modes sur treize et le premier chapitre de la campagne) hébergée sur `/demos/stackrift/`, ouverte dans un nouvel onglet et non indexée, comme les autres démos.
- Nouvelle illustration animée `stackrift` : une barre tombe dans un puits presque plein et fait éclater quatre lignes.

## [1.4.2] - 2026-10-14

### Modifié
- Démo de Ballmania en version 1.3.0 : bombe offerte au premier tir et geste d'apprentissage au niveau 1-1.

## [1.4.1] - 2026-10-14

### Modifié
- Démo de Ballmania mise à jour en version 1.2.1 : nouvel écran titre, univers spatial, musique générée par monde, effets renforcés.

## [1.4.0] - 2026-10-13

### Ajouté
- Projet **Ballmania** dans le carrousel, en français et en anglais : démo jouable (deux mondes sur six, 24 niveaux) hébergée sur `/demos/ballmania/`, ouverte dans un nouvel onglet et non indexée, comme celle de Catapulte Mania.
- Nouvelle illustration animée `marbles` : chaîne de billes en spirale vers le trou, un tir fait éclater un groupe de trois.

## [1.3.0] - 2026-10-10

### Corrigé
- Cache navigateur : le JavaScript et le CSS restaient 7 jours en cache, les visiteurs déjà venus ne voyaient pas les mises à jour. Ils sont maintenant revérifiés à chaque visite.

### Ajouté
- Projet **Skull Darts 71** dans le carrousel (plateforme web du club de fléchettes, https://skulldarts71.fr), en français et en anglais.
- Nouvelle illustration animée `darts` : cible de fléchettes et fléchette qui se plante dans le triple 20.

## [1.2.1] - 2026-10-06

### Corrigé
- Le template `templates/index.html` et le dossier `scripts/` étaient accessibles en ligne : ils renvoient désormais une erreur 404.

## [1.2.0] - 2026-10-06

### Ajouté
- Version anglaise du site sur `/en/`, avec sélecteur de langue (FR / EN) dans l'en-tête et le pied de page ; la section affichée est conservée au changement de langue.
- vue-i18n (dernière version 11.x) : tous les composants Vue (menu, carrousel, formulaire, lecteur audio, illustrations) sont traduits.
- `js/i18n/messages.js` : source unique des textes français et anglais.
- `templates/index.html` et `scripts/build-pages.mjs` : génèrent les pages statiques `index.html` et `en/index.html` (référencement), exécutés automatiquement par Netlify.
- Pages anglaises : mentions légales, remerciement et 404.
- Balises `hreflang`, sitemap bilingue, `og:locale:alternate`.

### Modifié
- Adresse canonique : `https://adamrodwebdev.com` (sans www), le domaine principal sur Netlify.
- Les textes des projets sont déplacés de `js/data/projects.js` vers les traductions.

## [1.1.0] - 2026-10-05

### Ajouté
- Démo jouable de Catapulte Mania (8 niveaux) hébergée sur `/demos/catapulte-mania/`, ouverte dans un nouvel onglet depuis le carrousel.
- Option `newTab` pour les liens des projets.

### Corrigé
- Le bouton de Catapulte Mania menait vers la version complète protégée par un verrou d'accès.
- Démo : remplacement du texte `__VITE_PRELOAD__` laissé par Vite, qui bloquait le chargement.

## [1.0.0] - 2026-10-05

Première mise en ligne sur https://adamrodwebdev.com.

### Ajouté
- Site vitrine en HTML, CSS et JavaScript avec îlots Vue 3 (menu, carrousel, formulaire, lecteur audio).
- Thème noir, or et blanc, mode clair et mode sombre avec transition circulaire (View Transitions API).
- Hero animé : éclats dorés sur canvas, emblème hexagonal tracé au chargement, panneau d'interface avec l'heure de Paris.
- Carrousel 3D des projets : Catapulte Mania, Bastion, projet en développement et carte « Votre projet ».
- Formulaire de contact avec validation en direct et animation de confirmation, relié à Netlify Forms.
- Bande-son originale « Ascension » synthétisée en direct (Web Audio API).
- SEO : métadonnées, Open Graph, données structurées JSON-LD, sitemap, robots.txt, manifeste.
- Pages 404, remerciement et mentions légales.
- Configuration Netlify : en-têtes de sécurité et de cache.
