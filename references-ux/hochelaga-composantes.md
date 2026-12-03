# Hochelaga — Référence des composantes

Synthèse condensée des pages « Composantes » du système de design **Hochelaga** de la Ville de Montréal (documentation Zeroheight, `https://zeroheight.com/575tugn0n/p/<uid>`). Ne contient que ce que la documentation affirme ; les valeurs exactes (px, ms, nombres) sont reprises telles quelles. Les attributs ARIA cités proviennent des exemples de code de la boîte à outils HTML/CSS.

Notions transversales utilisées partout dans Hochelaga :
- **Interface « éditoriale »** : pages de contenu (articles, pages d'accueil, nouvelles, montreal.ca).
- **Interface « utilitaire »** : outils pour réaliser des tâches plus complexes (calcul, gestion de projet), surtout les outils internes destinés aux employés de la Ville.
- Plusieurs composantes existent en version « éditoriale » (coins arrondis, plus proche de la marque) et « utilitaire » (coins plus carrés, plus compacte).
- La doc parle tantôt de « Barre de navigation **système** », tantôt de « Barre de navigation **interne** » : il s'agit de la même composante (pages internes).
- L'implémentation Angular est indiquée « à faire » pour la majorité des composantes.

---

## Choisir la bonne composante

### Rétroaction et messages

| Besoin | Composante | Critère tiré de la doc |
|---|---|---|
| Information nouvelle/mise à jour qui touche **une majorité** du site ou des services | **Message global** | Affiché sous la barre de navigation principale, sur la page d'accueil (et sections clés). Types : informatif / alerte / alerte majeure. |
| Information liée au **contenu d'une page ou d'une section** ; erreur suite à une action | **Message ciblé** | Si le message concerne le site entier → Message global. Types : informatif, alerte, négatif/erreur, urgence, succès (rare). |
| Confirmer **de manière permanente** le succès d'une action importante (permis, paiement, soumission de formulaire) ; état vide ; « aucun résultat » | **Message important** | Si erreur → Message ciblé « erreur ». Si action courante et facilement modifiable en contexte utilitaire → Toast. |
| Confirmation **légère** d'une action courante dans une interface utilitaire (renommer, supprimer, envoyer) | **Toast** | Disparaît après 5000 ms. Pas pour les infos critiques ni pour l'aboutissement d'un parcours → Message important. |
| Statut positif d'une **requête citoyenne** traitée par la Ville (après un certain délai) | **Message ciblé « succès »** | Pas pour une confirmation directe d'action (→ Message important) ni pour des actions non définitives en utilitaire (→ Toast). |
| Explication courte (texte **non formaté**) d'un bouton ou d'un libellé, au survol | **Info-bulle** | Si contenu plus riche que du texte brut → Message flottant. Jamais pour une info essentielle. |
| Détails plus riches qu'un texte brut sur un élément, au survol **ou au clic** | **Message flottant** | Info utile mais non essentielle ; sinon la mettre dans la page. |
| Information ou tâche **cruciale** qui doit interrompre l'utilisateur | **Modale** | Ne pas surutiliser. Info peu importante non permanente → Message flottant ; info qui ne doit pas interrompre → Message ciblé. |

### Sélection et contrôles

| Besoin | Composante | Critère tiré de la doc |
|---|---|---|
| Activer/désactiver **une fonctionnalité** (ou un filtre à une seule option) | **Interrupteur** | Pas pour sélectionner une option de formulaire (→ Case à cocher). Plus de deux états → Boutons radio. |
| Sélectionner **une ou plusieurs** options (formulaire, items d'une liste, options de filtre) | **Case à cocher** | Choix unique → Bouton radio ; paramètre on/off → Interrupteur. |
| **Un seul** choix parmi des options toutes visibles, dans un formulaire | **Bouton radio** | ≥ 2 options ; > 5 options → Sélecteur. |
| Un choix parmi une **longue liste** dans un formulaire | **Sélecteur** (natif navigateur) | Peu d'options et besoin de tout voir → Boutons radio. Sur sites publics, chercher d'abord à réduire les options. |
| Choix mutuellement exclusifs sur un même sujet, surtout dans des panneaux de filtres utilitaires | **Bouton segmenté** | > 6 options → Sélecteur ; dans un formulaire de saisie → Boutons radio / Sélecteur ; options sans lien entre elles → Boutons. |
| Révéler une liste d'**actions** (secondaires), un menu de navigation compact ou les options d'un filtre | **Menu déroulant** | Pas pour choisir une option dans un formulaire (→ Sélecteur). Action principale/cruciale → Bouton visible. |
| Réduire un grand ensemble de données selon des attributs | **Filtre** | Pour décrire les caractéristiques d'un élément (statut) → Étiquette. |
| Valeur entière à incrémenter (quantité) | **Escaladeur** | Grand nombre sans lien avec une quantité (n° de billet, montant) → Champ de texte. |

### Navigation et vues

| Besoin | Composante | Critère tiré de la doc |
|---|---|---|
| Basculer entre **vues d'un même objet/contexte** (mêmes contenus filtrés autrement, ou sous-navigation d'un objet d'outil interne) | **Onglet** | Alternatives pour des contenus différents d'un même objet : Accordéon ou Barre de navigation latérale. |
| Choisir une **option** (valeur) parmi 2 à 5-6, typiquement un filtre | **Bouton segmenté** | C'est une sélection, pas une navigation entre vues. |
| En-tête + navigation d'une **application autonome** (outil interne, ou appli hors montreal.ca/Mon compte) | **Barre de navigation interne** (« système ») | Site éditorial → Barre principale ; service grand public → Barre service numérique. |
| En-tête d'un **service numérique citoyen** (permis, requêtes 311, cartes) | **Barre de navigation service numérique** | Appli interne → Barre interne/système. |
| En-tête des pages principales de **montreal.ca** et du compte citoyen/organisation | **Barre de navigation principale** | Uniquement dans ce contexte. |
| Navigation permanente entre plusieurs niveaux, espace disponible (outils internes) | **Barre de navigation latérale** | Navigation non permanente / espace restreint → menu déroulant des barres système/principale. |
| Action (soumettre, télécharger, éditer) vs navigation | **Bouton** vs **Hyperlien** | Bouton = action ; lien = navigation. Bouton tertiaire = proche visuellement d'un lien, pour actions mineures. |

### Listes, contenu et structure

| Besoin | Composante | Critère tiré de la doc |
|---|---|---|
| Liste **courte (≤ 6) et déterminée** de contenus cliquables avec image/infos/icône | **Tuile** | Un seul lien global par tuile. Pas d'info associée → Liste de liens / Liste de contenu ; > 6 ou indéterminé → Liste d'objets utilitaires. |
| Liste de liens de **navigation** dans une page éditoriale | **Liste de liens** | Liens intégrés à du texte ou mélange liens + texte → Liste de contenu. |
| Contenu bref présenté en liste (attributs d'un objet, liste de dates…) | **Liste de contenu** | Fonction surtout de navigation → Liste de liens. |
| Liste d'objets complexes avec actions, en utilitaire | **Liste d'objets utilitaires** | Seulement titre/lien + description → Liste de contenu ; > 5 attributs ou besoin de comparer → Tableau ; ≤ 6 items déterminés → Tuile. |
| Comparer / analyser des données en grille | **Tableau** | Obligatoire si > 5 attributs par item. Jamais pour faire de la mise en page (→ Grilles). |
| **Un seul** objet complexe modifiable (adresse, profil) dans un formulaire/une page de configuration | **Résumé d'objet** | Plusieurs objets du même type → Liste d'objets utilitaires ; un simple paramètre → champ de formulaire (ou lecture seule). |
| Information succincte groupée sous un titre, en marge ou mise en valeur | **Encadré** | Si tout l'encadré est cliquable dans une liste → Tuile. |
| Rubriques masquables (divulgation progressive) | **Accordéon** | Pas pour du contenu important ni si l'utilisateur lira la majorité du contenu. |
| En-tête de page **informationnelle/éditoriale** | **En-tête informationnelle** | Page à vocation utilitaire → En-tête de système. |
| En-tête d'objet ou de liste d'objets dans une **appli interne** | **En-tête de système** | Appli grand public → En-tête informationnelle. |

### Étiquette vs Badge vs Filtre

| Besoin | Composante |
|---|---|
| Catégoriser ou indiquer un **statut** (texte court : « en cours », « terminé ») | **Étiquette** |
| **Compter** (valeur numérique uniquement) ou signaler une nouveauté (point) | **Badge** |
| Étiquette **interactive** pour filtrer | **Filtre** (état « appliqué ») |

### Progression

| Besoin | Composante |
|---|---|
| Tâche en ≥ 3 grandes étapes sur des pages indépendantes | **Étapes** |
| Progression exprimable en % (tâche utilisateur, système, ou projet de la Ville) | **Indicateur de progrès** (barre ou cercle) |
| Traitement sans % ni étapes | **Chargement** |

---

## Table des matières

- **Navigation** : [Fil d'Ariane](#fil-dariane) · [Pagination](#pagination) · [Onglet](#onglet) · [Barre de navigation interne](#barre-de-navigation-interne) · [Étapes](#étapes) · [Barre de navigation service numérique](#barre-de-navigation-service-numérique) · [Pied de page](#pied-de-page) · [Barre de navigation latérale](#barre-de-navigation-latérale) · [Liste de liens](#liste-de-liens) · [Barre de navigation principale](#barre-de-navigation-principale) · [Hyperlien](#hyperlien)
- **Actions** : [Interrupteur](#interrupteur) · [Bouton segmenté](#bouton-segmenté) · [Menu déroulant](#menu-déroulant) · [Filtre](#filtre) · [Bouton](#bouton)
- **Rétroaction** : [Message important](#message-important) · [Message global](#message-global) · [Chargement](#chargement) · [Étiquette](#étiquette) · [Badge](#badge) · [Toast](#toast) · [Message ciblé](#message-ciblé) · [Indicateur de progrès](#indicateur-de-progrès)
- **Structure / contenu** : [Résumé d'objet](#résumé-dobjet) · [Tuile](#tuile) · [Listes d'objets utilitaires](#listes-dobjets-utilitaires) · [Liste de contenu](#liste-de-contenu) · [En-tête de système](#en-tête-de-système) · [Tableau](#tableau) · [Encadré](#encadré) · [En-tête informationnelle](#en-tête-informationnelle) · [Accordéon](#accordéon) · [Avatar](#avatar)
- **Média** : [Image](#image) · [Vidéo](#vidéo)
- **Entrée de données** : [Zone de texte](#zone-de-texte) · [Champ de texte](#champ-de-texte) · [Case à cocher](#case-à-cocher) · [Bouton radio](#bouton-radio) · [Sélecteur](#sélecteur) · [Fichier](#fichier) · [Champ de recherche](#champ-de-recherche) · [Escaladeur](#escaladeur)
- **Superposition** : [Message flottant](#message-flottant) · [Modale](#modale) · [Info-bulle](#info-bulle)
- **Icônes** : [Icônes utilitaires](#icônes-utilitaires) · [Icônes illustratives](#icônes-illustratives)

---

# Navigation

## Fil d'Ariane

Aide à la navigation et à la localisation ; permet de remonter vers les niveaux parents.

**Quand l'utiliser**
- Sites informationnels (beaucoup de contenu) : **toujours** utiliser un fil d'Ariane.

**Quand ne pas l'utiliser**
- Navigation secondaire : ne remplace jamais la barre de navigation principale ni la latérale.
- Inutile pour un site à un seul niveau de navigation.

**États** : défaut, survol.

**Règles**
- Afficher au minimum à partir des pages de niveau 1 sous l'accueil (« deuxième niveau ») : Accueil = non nécessaire ; niveau 1 → « Accueil » ; niveau 2 → « Accueil > Fruits et légumes » ; etc. La page courante figure en dernier.
- Cohérence : si une page de 2e niveau en a un, **toutes** les pages de ce niveau et des niveaux inférieurs doivent en avoir un.
- Mise en page : à **64px** du haut de page et **32px** de l'élément suivant, aligné sur le bord gauche de la grille.

**Accessibilité** : `<nav aria-label="Fil d'ariane">` contenant une liste ordonnée `<ol>` ; l'élément courant porte `aria-current="page"` (classes `breadcrumb`, `breadcrumb-item`).

Source : https://zeroheight.com/575tugn0n/p/180577

## Pagination

Permet de naviguer dans une longue liste d'items (liste ou tableau).

**Quand l'utiliser** : liste de **plus de 10 items**, ou nombre d'items non fixe (connecté à une base de données).

**Quand ne pas l'utiliser** : liste fixe de moins de 10 items.

**Structure**
- Texte « X résultats affichés sur le total ».
- Sélecteur du nombre de résultats par page (**10 par défaut**).
- Numéros de page cliquables ; la page affichée a un fond coloré.
- Flèches précédent/suivant, désactivées respectivement à la première/dernière page.
- Ellipse « ... » quand toutes les pages ne peuvent être affichées (avant, après ou les deux).

**Règles**
- Liste dynamique : la pagination doit être implémentée mais **cachée** quand le nombre de résultats est ≤ 10 (ex. après filtrage).
- Placée **au bas** de la liste qu'elle concerne.

**Accessibilité** : `aria-label="Pagination"` sur le conteneur ; boutons fléchés avec `aria-label="Précédent"` / `"Suivant"` et `aria-disabled="true"` lorsque désactivés.

Source : https://zeroheight.com/575tugn0n/p/65fd94

## Onglet

Navigation rapide entre différentes vues d'un même objet ou contexte.

**Quand l'utiliser**
- Même type de contenu avec différents filtres/critères.
- Sous-navigation : contenus différents associés à un même objet d'un outil interne.

**Quand ne pas l'utiliser** : pour des contenus différents d'un même objet, envisager aussi l'Accordéon ou la Barre de navigation latérale.

**États** : défaut (inactif), actif (contenu affiché), survol, désactivé. **Tailles** : grand, moyen, petit.

**Règles**
- Bureau : la barre d'onglets occupe toute la largeur de la zone de contenu ; **le premier onglet est actif par défaut** ; séparée du contenu par un espacement « Extra large ».
- Mobile : pleine largeur ; reste **fixée en haut** de l'écran au défilement, avec une ombre signalant la superposition.

**Microcopie** : intitulés clairs, descriptifs, courts (**généralement un seul mot**), liés au contenu ciblé.

**Accessibilité** : `role="tablist"` / `role="tab"` dans les exemples de code.

Source : https://zeroheight.com/575tugn0n/p/86c083

## Barre de navigation interne

En-tête et navigation des applications autonomes (ex. outils internes pour employés). Aussi appelée « Barre de navigation système » ailleurs dans la doc.

**Quand l'utiliser**
- Applications pour les équipes internes de la Ville.
- Applications pour citoyens/membres d'organisations **en dehors** de montreal.ca ou Mon compte.

**Quand ne pas l'utiliser** : site éditorial ou outil grand public → Barre principale ; service grand public → Barre service numérique.

**Sous-composantes**
- Menu (items de navigation de l'appli).
- Recherche (optionnelle) : clic sur la loupe → barre en superposition sur la navigation, **focus placé dans le champ**, validation par Entrée ; fermeture par le bouton « retour » (flèche gauche).
- Notification (optionnelle) : Badge de type « point ».
- Profil : identifie l'utilisateur ; au clic, menu déroulant (dont déconnexion).

**Règles**
- Position **fixe en haut** par défaut ; on peut la désactiver mais ce n'est pas recommandé.
- S'adapte aux tailles d'écran selon les règles des gabarits.

Source : https://zeroheight.com/575tugn0n/p/218c5c

## Étapes

Indique la progression dans une tâche divisée en grandes étapes.

**Quand l'utiliser** : tâche nécessitant **au moins trois** grandes étapes sur des pages indépendantes (gère les attentes, augmente le taux de succès).

**Quand ne pas l'utiliser** : une ou deux étapes et tâche rapide → une seule page ; la progression peut alors utiliser un Indicateur de progrès.

**États** : inactif (seulement si en cours avec sous-étapes), actif (en cours, fond vert), complété (cercle plein avec crochet), désactivé (futur, cercle numéroté).

**Variantes** : sous-étapes possibles. Tablette/mobile : étapes cachées, remplacées par un bouton qui les ouvre dans une modale (plein écran sur mobile, côté gauche sur tablette).

**Règles**
- Une étape doit être complétée avant de passer à la suivante ; une étape terminée reste accessible pour modification.
- Étapes de longueur uniforme, ni trop courtes ni trop longues ; chaque étape a un titre explicite.
- Boutons **alignés à gauche**, dans l'ordre « Précédent » puis « Suivant ». À la dernière étape, « Soumettre » **remplace « Suivant »** (la page Étapes écrit « remplace Précédent », mais la page Formulaires dit « Suivant », ce qui est cohérent avec la possibilité de revenir en arrière : règle retenue).

**Accessibilité** : l'exemple de code ajoute un texte pour lecteur d'écran du type « Étape 1 complétée ».

Source : https://zeroheight.com/575tugn0n/p/11614f

## Barre de navigation service numérique

En-tête des services numériques destinés aux citoyens. (Le sous-titre de la page est copié de la barre interne.)

**Quand l'utiliser** : demandes de permis (rénovation, piscine…), requêtes 311, applications cartographiques citoyennes.

**Quand ne pas l'utiliser** : site éditorial/outil grand public → Barre principale ; appli interne → Barre système/interne.

**Structure**
- Logo de la Ville (indique l'appartenance du service).
- Titre (nom du service).
- Description : info supplémentaire, p. ex. **dernière sauvegarde** pour les services avec brouillons.
- Bouton pour **quitter** le service ; libellé adaptable si brouillons ; pertinent pour un parcours avec mode brouillon ou affiché dans une modale.

**Règles** : position fixe en haut par défaut (annulable, non recommandé) ; adaptative.

Source : https://zeroheight.com/575tugn0n/p/97aa45

## Pied de page

Informations et liens utiles en bas de page.

**Quand l'utiliser**
- Sur toutes les pages de montreal.ca, comme dernier élément de contenu ; adaptable aux autres sites liés à montreal.ca.
- Outils internes et services numériques : en ne gardant que la dernière section.

**Structure** (4 parties)
1. Lien ancre « Haut de page » (optionnel).
2. Section principale de liens catégorisés par thèmes (chaque section : un titre + liens).
3. Section « Arrondissements » (montreal.ca seulement).
4. Liens secondaires : logo, liens légaux (« Politique de confidentialité », « Mentions légales »), changement de langue. **Partie minimale, toujours affichée** ; les autres sont optionnelles.

**Types de liens** : navigation simple, site externe, lien avec icône (réseaux sociaux), changement de langue.

**Mise en page** : trois formats selon la taille d'écran.

Source : https://zeroheight.com/575tugn0n/p/155be7

## Barre de navigation latérale

Navigation entre les pages principales d'une application Web.

**Quand l'utiliser** : plusieurs niveaux de navigation et espace disponible pour une navigation permanente ; particulièrement utile pour les outils internes (surtout consultés sur bureau, écrans larges).

**Quand ne pas l'utiliser** : navigation non nécessaire en permanence ou espace restreint → menu déroulant des barres système ou principale.

**Variantes**
- Types : libellés seuls ; libellés + icônes ; icônes seules (version « minimisée » — icônes à signification claire obligatoire).
- Redimensionnement (optionnel) : poignée au milieu de la bordure, cliquer-glisser.
- Maximiser/minimiser : bouton en bas (double flèche gauche/droite) ; seulement pour le type libellés + icônes ; **incompatible** avec le redimensionnement manuel.

**États des liens** : défaut, survol, actif (page/section courante).

**Règles** : principalement à **gauche** ; à droite possible si elle fait partie d'un panneau latéral (ex. vue de l'agent du service à la clientèle).

Source : https://zeroheight.com/575tugn0n/p/65f858

## Liste de liens

Propose un ensemble de ressources à consulter.

**Quand l'utiliser** : pages éditoriales, pour naviguer vers d'autres pages/ressources.

**Quand ne pas l'utiliser**
- Liens incorporés à un texte ou mélange liens + texte → Liste de contenu.
- Menu latéral persistant → Barre de navigation latérale.

**Variantes** : formats moyen, grand, très grand. Moyen et grand : avec ou sans icônes **utilitaires**. Très grand : uniquement avec icônes **illustratives**.

**Règles**
- Ordre généralement **alphabétique** ; un ordre logique (popularité) peut être plus pertinent.
- Positions possibles : centre de page (élément principal), fin de page (ressources liées), marge de droite.
- Les liens ont un espacement interne permettant un fond coloré au survol.

Source : https://zeroheight.com/575tugn0n/p/32fcec

## Barre de navigation principale

En-tête et navigation des grandes sections d'un site informationnel.

**Quand l'utiliser** : **uniquement** sur les pages principales de montreal.ca et du compte citoyen/organisation.

**Quand ne pas l'utiliser** : service grand public → Barre service numérique ; appli interne → Barre système.

**Sous-composantes**
- Logo (règles de la section Logo) ; sur mobile, seul l'insigne est affiché.
- Tiroir de menu principal (panneau avec les options de navigation).
- Bouton d'alerte : lié au protocole « Mesures d'urgence », **contrôlé par le service des mesures d'urgence** ; état « primaire » si mesure récente, « secondaire » si moins récente mais active.
- Recherche : bouton → barre en superposition, focus dans le champ, validation via « Rechercher » ; fermeture par bouton « fermer » (croix).
- « Mon compte » : non connecté → bouton « Mon compte » menant à la connexion ; connecté → Avatar ouvrant un menu déroulant.
- Barre de langue : au-dessus de la barre, états actif/inactif.

**Règles** : position fixe en haut ; trois formats selon l'écran.

Source : https://zeroheight.com/575tugn0n/p/634e69

## Hyperlien

Navigation entre pages d'un produit numérique.

**Quand l'utiliser** : offrir la navigation vers un autre contenu.

**Quand ne pas l'utiliser** : action liée à une tâche (soumettre, télécharger) → Bouton ; le bouton tertiaire, proche visuellement d'un lien, sert aux actions mineures.

**Variantes**
- Simple : dans ou juste après une phrase ; taille du texte environnant ; couleur « action », **souligné, graisse augmentée** ; au survol, la **couleur de fond** change.
- Couleur significative (couleurs d'alerte) : ⚠️ **uniquement dans les messages ciblés**.
- Externe : icône conventionnelle placée **après** le libellé.
- Dans une liste : **non souligné** (voir Liste de contenu / Liste de liens). Tailles medium (défaut), small, extra-small ; icône à gauche ou à droite.

**Microcopie**
- Le libellé reflète précisément la destination.
- Interdits : « cliquez ici », URL brute.
- Assez court pour ne pas s'étaler sur plusieurs lignes.
- Même destination = même libellé ; destinations différentes = libellés différents.

**Accessibilité** : atteignable avec Tab / Maj+Tab, activé avec Entrée.

Source : https://zeroheight.com/575tugn0n/p/09cec1

---

# Actions

## Interrupteur

Active ou désactive rapidement une fonctionnalité.

**Quand l'utiliser** : **uniquement** pour activer/désactiver une fonctionnalité, ou un filtre à une seule option on/off.

**Quand ne pas l'utiliser** : sélectionner une option dans un formulaire → Case à cocher ; plus de deux états → Boutons radio.

**États** : activé, désactivé, fonctionnalité désactivée (disabled).

**Microcopie** : libellé court et clair ; de préférence des **noms** identifiant l'option/la fonctionnalité.

Source : https://zeroheight.com/575tugn0n/p/63ca9f

## Bouton segmenté

Choix entre options mutuellement exclusives se rapportant à un même sujet.

**Quand l'utiliser** : options exclusives sur un même thème ; fréquent dans les panneaux de filtres d'interfaces utilitaires.

**Quand ne pas l'utiliser**
- Trop d'options (**plus de 6**) → Sélecteur.
- Dans un formulaire de saisie → Boutons radio ou Sélecteur.
- Options sans lien entre elles → Boutons standards.

**Variantes** : états sélectionné/non sélectionné ; icônes seules possibles (site public : seulement si icônes facilement identifiables).

**Règles**
- **Premier segment sélectionné par défaut** ; un seul sélectionné à la fois.
- Nombre max : la page dit à la fois « pas plus de **5** boutons » et « pas plus de **six** segments » (incohérence de la doc ; viser ≤ 5).
- Segments de largeur sensiblement égale ; mêmes règles de mise en page que Bouton.

**Microcopie** : libellés courts, idéalement un seul mot.

Source : https://zeroheight.com/575tugn0n/p/55708c

## Menu déroulant

Révèle une liste d'actions.

**Quand l'utiliser**
- Menu de navigation : économiser l'espace.
- Menu d'actions d'un objet : regrouper les actions **secondaires** (renommer, paramètres, supprimer).
- Afficher les options d'un filtre.

**Quand ne pas l'utiliser**
- Choisir une option dans un formulaire → Sélecteur.
- Action cruciale ou principale → Bouton visible (une action « cachée » dans un menu est moins découvrable).

**Déclencheurs** : bouton libellé + chevron bas à droite ; bouton icône seule (« plus » horizontal ou vertical) ; Filtre.

**Variantes / états**
- Items : défaut, sélectionné (optionnel, pour indiquer la section courante en menu de navigation), survol, désactivé.
- Barre de défilement si trop d'items.
- Sous-groupes : chaque groupe a un **titre**, séparateur entre groupes.
- Objets intégrables : icône, image de profil, case à cocher, bouton radio, interrupteur.
- Variante avec description : garder un libellé court et ajouter description/statut.

**Do / Don't**
- Séparer les listes de types différents ; ne pas les mélanger.
- Séparer et catégoriser les types d'actions ; ne pas les mélanger.
- **Un seul type de sélection** par liste.

**Règles** : **minimum 3, maximum 10 actions** ; placé à **4px** (espacement #2) du bord haut ou bas du déclencheur.

**Accessibilité** : navigation au clavier avec Tab / Maj+Tab.

Source : https://zeroheight.com/575tugn0n/p/3423b2

## Filtre

Réduit le nombre d'éléments affichés d'un large ensemble de données via des attributs prédéfinis.

**Quand l'utiliser** : liste ou tableau avec de nombreux items dont l'utilisateur veut un sous-ensemble selon des critères.

**Quand ne pas l'utiliser** : pour identifier les caractéristiques d'un élément (statut) → Étiquette.

**États**
- Défaut : déclencheur sans option appliquée.
- Sélectionné : au moins une option appliquée ; **nombre d'options entre parenthèses**.
- Appliqué : pastille représentant une option, supprimable via « x », généralement en taille Small ; sur une ligne sans tronquer, sinon sur plusieurs lignes espacées de **16px** ; troncature seulement si plus large que le parent.

**Affichage des options** : dans un Menu déroulant, ou dans une Modale (plus d'options, catégorisables). Deux tailles. Mobile : filtres côte à côte avec défilement horizontal ; **tous les filtres dans une modale**.

**Règles**
- Mettre en avant les filtres les plus utiles/populaires ; reléguer les autres dans une modale (charge cognitive).
- Types supportés : sélection simple (boutons radio) ou multiple (cases à cocher) ; un champ texte de recherche peut être sur la même ligne.

**Microcopie** : nombre d'options appliquées après le libellé ; libellés courts ; options comparables et sur un même thème ; **éviter les verbes** dans les options.

Source : https://zeroheight.com/575tugn0n/p/82f95c

## Bouton

Communique une action.

**Quand l'utiliser** : réaliser une action (soumettre, télécharger, éditer, supprimer, renommer, répondre).

**Quand ne pas l'utiliser** : **jamais pour la navigation** → liens ou autre composante de navigation.

**Types**
- **Éditorial** : uniquement dans les pages éditoriales (articles, accueil, nouvelles) ; bordures arrondies ; tailles grand, moyen, petit.
- **Utilitaire** : outils internes et interfaces complexes des sites publics ; bordures plus carrées ; tailles moyen, petit.
- Chaque bouton a une variante **inversée** pour fonds foncés.

**Hiérarchie**
- Primaire : action principale recommandée. **Un seul par page** (zone de contenu centrale, hors en-tête/barres d'outils) ; les boîtes de dialogue (messages ou modales) peuvent aussi en contenir un.
- Secondaire : actions moins importantes ; ne devrait pas être seul sur une page, sauf si aucune action n'est prioritaire (ex. deux secondaires « Imprimer » et « Exporter », sans primaire).
- Tertiaire : actions de moindre importance et navigation liée à une tâche (« Retour », « Annuler », « Quitter », « Voir plus ») ; 3e niveau de hiérarchie ; barres d'outils, listes, tableaux de bord en utilitaire.
- États : défaut, survol, désactivé, focus.

**Icônes (boutons utilitaires)**
- Icône avant le libellé : se rapporte au sens du libellé.
- Icône après : nature de l'interaction (chevron bas = menu déroulant, croix = fermer).
- Icône seule : seulement si le sens est clairement connu (ex. Imprimer).
- Indicateur de chargement : remplace l'icône existante, ou se place à gauche du libellé.

**Alignement**
- Pages éditoriales / riches en contenu, et formulaires insérés dans ces pages : **à gauche**.
- Assistants par étapes, fenêtres de dialogue/modales, interfaces utilitaires avec actions globales : **à droite**, action principale **la plus à droite**.
- ⚠️ Contradiction dans la doc : les pages **Étapes** et **Formulaires** alignent les boutons des formulaires à étapes **à gauche**. Règle retenue : formulaire à étapes de type citoyen (composante Étapes, demandes de permis) → **à gauche** ; modales et interfaces utilitaires → **à droite**. Voir `hochelaga.md` § 9.
- Don't : primaire placé après le tertiaire ; boutons à gauche dans une modale ou une interface utilitaire.

**Largeur** : s'adapte au libellé par défaut ; pleine largeur possible, surtout sur mobile.

**Groupe de boutons** : un seul primaire par groupe ; combiné à des secondaires/tertiaires ; préférer le tertiaire aux secondaires multiples ; limiter le nombre ; si beaucoup d'actions → Menu déroulant.

**Microcopie**
- ✅ Verbes d'action (Créer, Voir, Ajouter) ; ajouter un nom si le contexte n'est pas clair (« Créer un projet ») ; exploiter le contexte pour éviter la redondance (« Mes projets [Créer] » plutôt que « [Créer un projet] »).
- ⛔ Libellés longs (« Créer un nouveau projet ») ; noms au lieu de verbes (« Permis », « Service »).

Source : https://zeroheight.com/575tugn0n/p/466f23

---

# Rétroaction

## Message important

Confirme le résultat d'une action ou communique un état de l'interface.

**Quand l'utiliser**
- Confirmation **permanente** du succès d'une action que l'utilisateur vient de réaliser.
- État vide d'une interface : expliquer comment réaliser les tâches clés.
- « Aucun résultat » d'une requête : le signaler et proposer éventuellement alternatives/aide.

**Quand ne pas l'utiliser**
- Erreur → Message ciblé « erreur ».
- Message de la Ville après traitement d'une demande ayant pris du temps → Message ciblé « succès ».
- Action courante et facilement modifiable en utilitaire → Toast.

**Structure** : icône (« succès » ou « vide »), titre, description (optionnelle), boutons (optionnels).

Source : https://zeroheight.com/575tugn0n/p/00e34d

## Message global

Met en avant une information touchant une majorité de l'application ou des services.

**Quand l'utiliser** : information nouvelle ou mise à jour qui concerne une majorité de services/sujets (tout le site ou une partie). Affiché sur la **première page** du site, éventuellement dans des sections clés.

**Quand ne pas l'utiliser** : message concernant une seule page → Message ciblé.

**Types**
- Informatif : nouvelle sans impact négatif possible (ex. diffusion en direct du conseil municipal).
- Alerte (jaune) : changement important pouvant avoir un impact négatif (ex. alerte COVID jaune/orange).
- Alerte majeure : impacts majeurs (inondation, alerte rouge COVID).

**Structure** : icône du type, titre, description, lien vers plus d'informations, croix de fermeture (optionnelle).

**Mise en page** : sous la barre de navigation principale.

**Microcopie** : titre **très court** ; description courte pour **tenir sur une ligne** dans une fenêtre standard ; lien court qui indique clairement qu'il mène à plus d'informations.

**Accessibilité** : bouton de fermeture avec `aria-label="Fermer le message"` ; icônes décoratives `aria-hidden="true"`.

Source : https://zeroheight.com/575tugn0n/p/288fdf

## Chargement

Indique qu'une action est en cours de traitement.

**Quand l'utiliser** : chargement d'une interface ou d'une composante.

**Quand ne pas l'utiliser** : si un pourcentage peut être indiqué ou si le traitement a plusieurs étapes → barre de progrès (Indicateur de progrès).

**Variantes** : superposition sur toute la page (cache transparent rendant le reste inaccessible) ou sur une partie de l'interface.

**Structure** : animation (arc de cercle en rotation) + texte optionnel.

**Règles** : centré dans la section qui charge ; peut remplacer l'icône d'un Bouton.

**Accessibilité** : exemple de code avec `role="status"` et `aria-busy="true"`.

Source : https://zeroheight.com/575tugn0n/p/40746b

## Étiquette

Catégorise, identifie et organise le contenu.

**Quand l'utiliser** : catégoriser une liste d'objets ou signaler un statut particulier (ex. projets « en cours », « terminé », « archivé »).

**Quand ne pas l'utiliser** : étiquettes interactives pour filtrer → Filtre ; avec compteur → Badge.

**Variantes**
- Type « léger » = **par défaut**.
- Neutre (fond gris) : catégories sans notion d'état (ex. sujets).
- Bleu, vert, jaune, rouge : communiquent aussi un état/statut (codes des types d'alerte).
- Avec icône : icône **utilitaire**, placée avant le libellé.

**Règles** : souvent utilisées dans les Listes d'objets utilitaires.

**Microcopie** : libellé court (uniformité visuelle, lisibilité).

Source : https://zeroheight.com/575tugn0n/p/8594a9

## Badge

Dénombre des données et notifie d'une mise à jour.

**Quand l'utiliser** : alerter de nouveaux événements/mises à jour (ex. 5 nouveaux projets depuis la dernière connexion) ; sur des éléments de navigation, puis disparaît quand l'utilisateur atteint la section.

**Quand ne pas l'utiliser** : contenu non numérique → Étiquette.

**Variantes**
- Compteur : nombre d'items ; **jamais avec une icône** ; couleur rouge « négatif » en principe, autre couleur de message possible.
- Point : nouveauté/mise à jour ; avec icône ou texte. En mode inversé, couleur « Action-Lighter ».

**Règles**
- Avec libellé : toujours **après** le libellé (sauf dans les menus), à **8px**, centré verticalement. Compteur uniquement avec du texte Large (**16px**).
- Do : badge dans la boîte du libellé, poussant le contenu suivant. Don't : coincé entre deux éléments sans ajuster l'espacement.
- Do : badge point sur les icônes. Don't : badge numéroté sur les icônes.

**Accessibilité** : **texte caché obligatoire**. Compteur : préciser l'objet (« 9 {messages non lus} »). Point : expliquer pourquoi il est affiché (« {vous avez de nouveaux messages} »).

Source : https://zeroheight.com/575tugn0n/p/19f88b

## Toast

Confirmation « légère » suite à une action de l'utilisateur.

**Quand l'utiliser** : rétroaction non perturbante dans les interfaces **utilitaires**, pour des actions courantes (envoyer un message, éditer/renommer/supprimer un projet). Surtout dans les applications pour employés.

**Quand ne pas l'utiliser** : aboutissement de plusieurs tâches ou action importante nécessitant confirmation (permis, paiement, soumission de formulaire) → Message important.

**Types**
- Informatif : message qui n'est pas une confirmation (ex. temps restant pour une tâche).
- Succès : confirmation ; peut offrir un bouton **Annuler** l'action. Si action importante, ponctuelle ou peu modifiable → Message important.
- Erreur : erreur globale (système) ; peut offrir **Réessayer** ; généralement **permanent**, donc avec bouton de fermeture. Erreur difficile à identifier/corriger → Message ciblé « erreur ».

**Structure** : icône du type, texte, bouton avec libellé (optionnel), bouton icône de fermeture (optionnel).

**Mise en page** : bureau — largeur selon le texte, **en bas à gauche par défaut** (centré ou bas droite possible) ; mobile — pleine largeur.

**Comportement**
- Apparaît sur la page de destination de l'action.
- Entrée : « move-in » vers le haut, opacité 0→100, **250 ms**.
- Visible **5000 ms**, sauf si un bouton de fermeture est présent : il reste alors jusqu'à sa fermeture.
- Sortie : fondu en **200 ms**.

**Accessibilité**
- Le lecteur d'écran doit annoncer le texte (exemple : `role="alert"`, `aria-live="assertive"`, `aria-atomic="true"` ; fermer avec `aria-label="Fermer"`).
- Éviter pour les infos critiques nécessitant une action immédiate : disparaît automatiquement, difficile d'accès au clavier, peut apparaître loin du point d'attention.

Source : https://zeroheight.com/575tugn0n/p/29e96e

## Message ciblé

Met en avant une information spécifique à une page ou une section.

**Quand l'utiliser**
- Alerte / informatif : information nouvelle ou importante liée au contenu de la page.
- Erreur : erreur lors de la réalisation d'une action.
- Succès (plus rare) : statut d'une requête d'un citoyen à l'administration.

**Quand ne pas l'utiliser** : message concernant tout le site → Message global ; ne pas confondre le « succès » avec Message important ou Toast.

**Types**
- Alerte : changement important lié à la page/section ; sinon → informatif.
- Informatif : changement mineur (ajout d'un service, précision, légère modification d'horaires, prochaines étapes).
- Négatif / erreur : échec d'une action ; indique la raison et l'action corrective.
- Urgence : situation urgente, impacts majeurs pour les citoyens ; l'icône et un **descriptif hors écran** le distinguent du « Négatif ».
- Succès : statut positif suite à une requête. Pas pour une confirmation directe (→ Message important) ni pour actions non définitives en utilitaire (→ Toast).

**Structure** : icône du type, titre (optionnel), description (HTML riche permis : liens, listes à puces), boutons (optionnels, règles de Bouton), croix de fermeture (optionnelle).

**Mise en page** : concerne la page → en haut, sous le titre de page ; concerne une section → en haut de la section après son titre. Largeur = largeur du contenu de la section.

**Microcopie** : titre court ; description facile à comprendre. Erreur : préciser la nature de l'erreur et l'action pour la corriger.

**Accessibilité** : exemples avec `role="alert"` ; icône `aria-hidden="true"`.

Source : https://zeroheight.com/575tugn0n/p/929c63

## Indicateur de progrès

Indique visuellement la progression d'une tâche (barre ou cercle, même fonction).

**Quand l'utiliser**
- Tâche utilisateur : force d'un mot de passe, complétion d'une demande de permis.
- Tâche système : génération de document, traitement long.
- Statut d'un projet de la Ville : état du déneigement par arrondissement, complétion d'un projet AGIR.

**Quand ne pas l'utiliser** : plusieurs étapes sur des pages navigables → Étapes ; tâche système non exprimable en % ni en étapes → Chargement.

**Barre de progrès** : barre + libellé (optionnel) + valeur numérique (optionnelle) ; couleurs de message possibles (ex. jaune = alerte) ; tailles grande, moyenne, petite.

**Cercle de progrès** : mêmes éléments, aspect circulaire.

**Accessibilité** : exemples avec `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`.

Source : https://zeroheight.com/575tugn0n/p/8310f8

---

# Structure / contenu

## Résumé d'objet

Affiche le résumé d'un objet modifiable (adresse, profil).

**Quand l'utiliser** : formulaires ou pages de configuration ; objet **unique et complexe** qui demanderait plusieurs champs pour être modifié.

**Quand ne pas l'utiliser** : plusieurs objets du même type → Liste d'objets utilitaires ; un seul paramètre → champ de formulaire (ou lecture seule).

**Structure** : libellé, titre, description (le résumé), bouton. Supporte texte d'assistance, texte d'erreur et icône d'info avec info-bulle, comme un champ.

**Variantes** : mode « adaptatif » (compact sur mobile) ; mode « compact » quel que soit l'écran (pour affichage multicolonne).

**Règles**
- Seuls le libellé et la description sont obligatoires.
- Lecture seule : cacher le bouton « Modifier ».
- « Modifier » ouvre l'édition dans une **modale ou une nouvelle page**.
- Titres et libellés courts.

Source : https://zeroheight.com/575tugn0n/p/627489

## Tuile

Met en avant une liste de contenus du site, cliquables.

**Quand l'utiliser** : liste de contenus menant à une autre section, avec infos reliées (image, texte) ou icône — ce qu'un simple lien ne permet pas.

**Quand ne pas l'utiliser** : pas d'info reliée ni d'image → Liste de liens ou Liste de contenu ; **plus de 6 items** ou nombre indéterminé → Liste d'objets utilitaires.

**Variantes**
- Tuile info (verticale ou horizontale) : titre + au moins une autre info (image, type, étiquette d'état, date, info complémentaire). Survol : ombre + titre en couleur d'action.
- Tuile icône : titre + icône **illustrative** ; description optionnelle.

**Règles**
- **Une seule action** : un lien global ; aucun autre élément d'action ou de navigation dans la tuile.
- Contenus sur un même sujet, rapides à lire (aperçu).
- Tuiles juxtaposées : **même structure** (toutes avec image ou aucune) ; images de styles compatibles.

Source : https://zeroheight.com/575tugn0n/p/41a425

## Listes d'objets utilitaires

Liste d'objets complexes pour une application/un outil.

**Quand l'utiliser** : objets avec plusieurs types d'infos et/ou actions, dans les applications utilitaires (souvent internes).

**Quand ne pas l'utiliser**
- Items = titre ou lien + description seulement → Liste de contenu.
- **Plus de cinq attributs** (titre, infos, étiquette inclus) ou besoin de comparer → Tableau.
- Peu d'items (**max 6**) et nombre déterminé → Tuile.

**Structure** : icône utilitaire ou case à cocher, titre, informations supplémentaires, étiquette, actions.

**États / responsive** : titre cliquable devient vert au survol. Mobile : étiquette sous la description, bouton d'action toujours à droite.

**Règles**
- Structure cohérente entre items (si l'un a une étiquette, tous en ont une ; même alignement des infos).
- Ordre logique (alphabétique, alphanumérique, popularité).
- Plus de deux infos supplémentaires → les aligner **verticalement**.

Source : https://zeroheight.com/575tugn0n/p/658ba3

## Liste de contenu

Affiche différentes informations brèves dans un format uniforme.

**Quand l'utiliser** : contenu bref présenté en liste plutôt qu'en texte : attributs d'un même objet (détails d'un événement) ou objets d'une même famille (liste de dates).

**Quand ne pas l'utiliser** : fonction principalement de navigation → Liste de liens.

**Variantes d'items** : titre simple ; titre + description ; lien ; lien + description ; icône utilitaire avant le titre/lien ; hyperlien après la description. Mélange de variantes permis dans une même liste.

**Règles**
- Items reliés entre eux ou à un objet commun.
- Taille de texte unique pour tous les items.
- L'icône ne peut jamais être seule dans un item.
- Formulation similaire entre items (verbe ou non) ; titres courts.

Source : https://zeroheight.com/575tugn0n/p/2752eb

## En-tête de système

Infos et actions principales d'un objet ou d'une liste d'objets, dans les applis utilitaires internes.

**Quand l'utiliser** : application interne (en-tête de liste ou détail d'objet).

**Quand ne pas l'utiliser** : application grand public → En-tête informationnelle.

**Éléments** : bouton retour (optionnel), étiquette, information additionnelle (description, date), fil d'Ariane, bouton primaire, bouton secondaire, bouton « autres actions » (menu déroulant).

**Règles**
- **Jamais** bouton retour et fil d'Ariane ensemble : retour = 2 niveaux de hiérarchie ; fil d'Ariane = plus de 2 niveaux. Sur tablette/mobile, le fil d'Ariane devient un bouton retour.
- Un seul bouton primaire ; éviter plus d'un secondaire ; plus de deux actions → bouton « autres actions ».

**Accessibilité** : boutons icônes avec libellé pour accessibilité (`aria-label`) ; menu « autres actions » avec `aria-haspopup` / `aria-expanded`.

Source : https://zeroheight.com/575tugn0n/p/461f9f

## Tableau

Consulter et comparer un ensemble de données en rangées et colonnes.

**Quand l'utiliser** : analyser, rechercher, comparer ; **obligatoire** si les items ont plus de cinq attributs (au lieu d'une liste d'objets utilitaires).

**Quand ne pas l'utiliser** : pas besoin de colonnes → Listes d'objets utilitaires ; **jamais pour la mise en page** (→ Grilles).

**Variantes**
- Colonnes en pourcentage (largeur fixée en %) ou flexibles (selon le contenu le plus large).
- En-tête de colonne triable : tri **ascendant** au premier clic, descendant au second.
- Tailles de cellules : grand (défaut), moyen.

**Règles**
- Chaque rangée ou colonne a un titre.
- Ne pas mélanger les tailles de cellules ; uniformiser la largeur des colonnes.
- Alignement à gauche = standard ; à droite = standard pour les **colonnes de nombres**, utile aussi pour la dernière colonne.

Source : https://zeroheight.com/575tugn0n/p/35adf6

## Encadré

Groupe des informations succinctes sous un titre.

**Quand l'utiliser** : informations à l'écart du contenu principal ou mises en valeur dans celui-ci ; peut contenir navigation ou appels à l'action.

**Quand ne pas l'utiliser** : encadré en liste entièrement cliquable → Tuile.

**Structure** : titre (**obligatoire**), description, liste de contenu, boutons (en dernière position), fond.

**Règles**
- Obligatoire : titre + (paragraphe **ou** liste de contenu).
- Section actions optionnelle : **deux boutons** ou **un hyperlien**.
- Généralement dans la marge (droite habituellement, gauche possible) ; aussi dans le contenu principal.
- En liste : contrairement à la tuile, l'encadré n'est pas cliquable, seuls certains éléments internes le sont.

Source : https://zeroheight.com/575tugn0n/p/65cfb7

## En-tête informationnelle

Titre d'une page/section informationnelle et, optionnellement, outils de navigation.

**Quand l'utiliser** : toute page informationnelle ou éditoriale (accueil de section comme page de détails).

**Quand ne pas l'utiliser** : page à vocation utilitaire → En-tête de système.

**Sous-composantes**
- Sur-titre (optionnel) : contexte, ou fil d'Ariane.
- Titre (**obligatoire**) : toujours codé en **`h1`**.
- Sous-titre (optionnel) : description de la page.
- Outils (optionnel) : navigation ou catégorisation.
- Séparateur (optionnel), notamment pour accueils de section.
- Texture de fond (optionnelle) : illustration abstraite assez claire pour garder un contraste suffisant ; variantes illustration à droite ou photo en fond.
- Entaille (optionnelle) : effet stylistique gauche/droite/centre.

**Règles** : toujours un titre ; **une seule en-tête informationnelle par page** ; adaptative.

Source : https://zeroheight.com/575tugn0n/p/72c668

## Accordéon

Affiche ou cache des rubriques de contenu (divulgation progressive). Version en développement, remplacera les variantes « Encadré » et « Liste ».

**Quand l'utiliser** : page avec beaucoup de sujets, pour aider à trouver ceux qui intéressent ; l'utilisateur choisit quoi afficher.

**Quand ne pas l'utiliser**
- Contenus importants qui ne doivent pas être manqués.
- Si l'utilisateur lira probablement une bonne partie du contenu (plus d'effort que défiler).

**États** : défaut, survol, focus, désactivé (seulement si fermé).

**Structure** : titre, description (optionnelle), icône, contenu. Groupe : titre du groupe, description (optionnelle), bouton « Tout ouvrir / Tout fermer », accordéons collés et séparés par un filet.

**Règles**
- **Tous fermés par défaut** ; dans une série, le premier peut être ouvert.
- Plusieurs accordéons peuvent être ouverts simultanément.
- Titre court et descriptif.
- Hiérarchie par défaut : section en **H2**, titre d'accordéon en **H3** (adaptable au contexte).

**Accessibilité** : exemples avec `aria-expanded`, `aria-controls`, `aria-labelledby` sur les panneaux, `aria-multiselectable="true"` sur le groupe.

Source : https://zeroheight.com/575tugn0n/p/857fb8

## Avatar

Représentation du profil d'un utilisateur ou d'une organisation.

**Variantes** : par défaut (initiales si connues, sinon avatar générique ; couleurs variables) ; image fournie par l'utilisateur ; image d'organisation/personne morale.

**Règles**
- L'avatar seul (surtout avec initiales) ne suffit pas à identifier le profil : **ajouter le prénom et/ou le nom**.
- Initiales : **maximum deux lettres**.

Source : https://zeroheight.com/575tugn0n/p/34e9ae

---

# Média

## Image

Insère une image ou une galerie dans une page.

**Quand ne pas l'utiliser** : d'autres composantes intègrent déjà des images (Tuile, En-tête informationnelle) — vérifier la bonne composante.

**Variantes**
- Image seule : légende (optionnelle) + symbole © cliquable (optionnel) qui affiche le détenteur des droits ; mode plein écran possible (curseur loupe).
- Galerie : étiquette du nombre d'images en haut à droite ; clic n'importe où (sauf ©) → galerie plein écran.

**Règles**
- Mention de droit d'auteur (Convention universelle) : `©` + nom du titulaire + année de première publication, dans cet ordre, **sans ponctuation** (ex. « © Jean Duboeuf-Lavallée 2014 »).
- Plusieurs images sur une page : formats cohérents, idéalement identiques.
- Formats d'image : voir la section Styles > Image.

Source : https://zeroheight.com/575tugn0n/p/46cf46

## Vidéo

Page quasi vide : la vidéo est généralement insérée via **YouTube** ; lecteur et miniature suivent le format YouTube.

Source : https://zeroheight.com/575tugn0n/p/467266

---

# Entrée de données

Toutes ces pages renvoient aussi à la page « meilleures pratiques pour les formulaires ».

## Zone de texte

Saisie d'un texte long.

**Quand l'utiliser** : texte pouvant dépasser une ligne.

**Quand ne pas l'utiliser** : une seule ligne → Champ de texte. Les questions ouvertes sont difficiles : préférer parfois une série de questions simples (Boutons radio, Sélecteur).


**Bordure** : couleur Secondary `#637381` (mise à jour Zeroheight ; montreal.ca sert encore `#ced4da`, trop pâle).
**États** : vide, rempli, focus, désactivé, erreur.

**Règles** : identiques à celles du Champ de texte.

Source : https://zeroheight.com/575tugn0n/p/308f15

## Champ de texte

Saisie d'un texte court (formulaire ou filtre).

**Quand l'utiliser** : réponse d'une ligne (nom, téléphone).

**Quand ne pas l'utiliser** : plus d'une ligne → Zone de texte ; outil de recherche → Champ de recherche.


**Bordure** : couleur Secondary `#637381` (mise à jour Zeroheight ; montreal.ca sert encore `#ced4da`, trop pâle).
**États** : vide, rempli, focus, désactivé, erreur.

**Règles**
- Libellé **au-dessus** du champ, texte d'assistance **en dessous**.
- Libellé **toujours présent** et court.
- Largeur du champ adaptée au contenu attendu (ex. code postal : **7 caractères**).
- Texte d'assistance si : libellé insuffisant, instructions spécifiques, exemple de format utile ; peut expliquer l'usage des données.
- Erreur : état « erreur » + explication dans la zone du texte d'assistance ; un Message ciblé « erreur » peut aussi être affiché en haut de la page/du formulaire.
- Placeholder : Do = exemple de contenu ; Don't = servir de libellé.
- **Champs obligatoires** : Do = **astérisque rouge** après le libellé ; Don't = mention « Facultatif » / « Optionnel » sur les champs non obligatoires.

**Accessibilité** : texte d'assistance et message d'erreur reliés au champ via `aria-describedby`.

Source : https://zeroheight.com/575tugn0n/p/89b169

## Case à cocher

Sélection d'une ou plusieurs options/items.

**Quand l'utiliser** : question à choix multiples (plusieurs réponses), sélection d'items dans une appli utilitaire, options de filtre.

**Quand ne pas l'utiliser** : une seule réponse → Bouton radio ; activer/désactiver un paramètre → Interrupteur.

**États** : l'état désactivé existe mais **c'est une mauvaise pratique** de l'utiliser ; préférer un simple texte d'information.

**Variantes**
- Parent-enfant : parent coché → tous les enfants cochés ; parent décoché → tous décochés ; certains enfants cochés → parent « indéterminé ».
- Avec description (case encadrée) : pour une longue description ; mieux qu'un libellé trop long ; tout le cadre est cliquable.

**Règles**
- Toujours un libellé, **à droite** de la case ; s'il est exceptionnellement caché visuellement, ne pas le supprimer du code.
- Case et libellé cliquables.
- Options en ordre logique (alphabétique, numérique, temporel…).
- Groupes : chaque groupe a un titre.

**Microcopie** : libellés clairs et concis, **sur une seule ligne** ; expliciter le résultat de l'action de cocher ; si besoin, texte d'assistance ou lien — **ne pas se fier aux info-bulles**.

Source : https://zeroheight.com/575tugn0n/p/99cd94

## Bouton radio

Sélection d'une seule option dans une liste.

**Quand l'utiliser** : un seul choix ; préférable quand on veut exposer toutes les options pour lecture et comparaison rapides.

**Quand ne pas l'utiliser** : choix multiples → Case à cocher ; **plus de cinq options** → Sélecteur.

**Variantes** : bouton radio encadré avec description (tout le cadre cliquable).

**Règles**
- Présélectionner une option **seulement si on est certain du choix le plus probable (> 75 %)** ; sinon ne rien présélectionner.
- Réponse non obligatoire : ajouter une dernière option « Aucune des options ci-dessus ».
- Recliquer ne désélectionne pas.
- Libellé toujours présent, à droite ; jamais supprimé du code s'il est caché.
- Au moins deux choix ; ordre logique ; options **mutuellement exclusives**.
- Bouton et libellé cliquables.
- **En erreur** : seuls le contour des boutons et le message sous le groupe passent en rouge ; **les libellés gardent leur couleur** (règle retenue par l'équipe ; la boîte à outils les colore en rouge, voir `hochelaga-implementation.md` § 4). Même règle pour les cases à cocher.

Source : https://zeroheight.com/575tugn0n/p/58d6b9

## Sélecteur

Choix d'une option dans une liste prédéfinie (`select` natif, rendu par le navigateur).

**Quand l'utiliser** : longue liste d'options dans un formulaire.

**Quand ne pas l'utiliser** : peu d'options à montrer toutes en même temps → Boutons radio.


**Bordure** : couleur Secondary `#637381` (mise à jour Zeroheight ; montreal.ca sert encore `#ced4da`, trop pâle).
**États** : aucune sélection (défaut), option sélectionnée, désactivé, focus, erreur.

**Règles**
- Les sélecteurs sont difficiles pour certains utilisateurs : sur les sites publics, poser des questions préalables (ex. via boutons radio) pour **réduire le nombre d'options**.
- Sans option par défaut : texte « **Sélectionner** » comme placeholder.
- Options en ordre **alphabétique** (ou logique si plus pertinent).

**Microcopie** : options en minuscules avec majuscule initiale ; pas de virgule ni point-virgule en fin d'option ; libellés sans ambiguïté.

Source : https://zeroheight.com/575tugn0n/p/44f0a9

## Fichier

Transfert (téléversement) de fichiers au système.

**Variantes**
- Un ou plusieurs fichiers ; les fichiers téléversés s'affichent dans une liste en dessous.
- Éléments de liste avec icône **ou** avec aperçu — **ne pas mélanger**.
- Sélection via bouton « Parcourir » ou glisser-déposer (le fond devient vert pendant le glisser).
- Menu d'actions (trois points) par fichier : « Supprimer », « Remplacer ».
- Aperçu de fichier hors formulaire possible (avec actions).

**Règles**
- Limite de poids : l'**indiquer en texte** ; si dépassée, message d'erreur explicite.
- Types restreints : les **indiquer en texte** ; si non accepté, message d'erreur explicite.
- Un fichier doit pouvoir être supprimé (ou remplacé) avant la soumission.
- Plusieurs fichiers permis : un texte indicatif peut le signaler.

Source : https://zeroheight.com/575tugn0n/p/26da67

## Champ de recherche

Saisie d'une requête de recherche.

**Quand l'utiliser** : mots-clés dans une page d'index ou des filtres. Se distingue du champ de texte par une **loupe à gauche dans le champ** et un placeholder **toujours présent**.

**Quand ne pas l'utiliser** : hors d'un outil/barre de recherche → Champ de texte.

**Variantes** : utilitaire (tailles moyen, grand) ou éditoriale (uniquement dans des composantes éditoriales comme l'En-tête informationnelle).

**Règles**
- Hors d'un outil de recherche, il doit avoir un **libellé** comme un champ de texte ; le placeholder ne remplace pas le libellé.
- Assez long pour plusieurs mots-clés.

**Accessibilité** : exemple avec `aria-label` sur le champ, icône `aria-hidden="true"`.

Source : https://zeroheight.com/575tugn0n/p/28291d

## Escaladeur

Édition d'un champ numérique entier avec « + » et « − ».

**Quand l'utiliser** : augmenter/diminuer une valeur sans décimale, le plus souvent une quantité ; saisie clavier aussi possible.

**Quand ne pas l'utiliser** : nombre élevé sans lien avec une quantité (n° de billet, de siège, montant) → Champ de texte.

**États** : « − » désactivé au minimum ; « + » désactivé au maximum.

**Règles**
- Placé près de l'élément dont il contrôle la quantité.
- Valeur maximale indiquée dans un texte à côté (comme un texte d'assistance).
- Surtout utile sur mobile ; sur bureau, beaucoup préfèrent taper au clavier.
- Saisie clavier numérique uniquement.

Source : https://zeroheight.com/575tugn0n/p/15c973

---

# Superposition

## Message flottant

Donne plus de détails sur un élément de l'interface (contenu plus riche que du texte brut).

**Quand l'utiliser** : élément possiblement incompris ; information **utile mais non essentielle** ; surtout en interfaces utilitaires. S'affiche au survol ou au clic.

**Quand ne pas l'utiliser** : information essentielle → la mettre directement dans la page (le message peut être manqué). (La doc renvoie, pour un contenu plus complexe, au « Message flottant » lui-même — coquille.)

**Variantes** : direction d'affichage variable par rapport à l'objet.

**Règles / contenu**
- Utile, apporte une clarification, sans bloquer l'utilisateur.
- Déclenché en général au **survol** ; au **clic/tap** dans des contextes d'application interactive où c'est attendu (ex. pointeur sur une carte interactive).

Source : https://zeroheight.com/575tugn0n/p/6454ac

## Modale

Concentre l'attention sur une information ou une tâche cruciale, en interrompant la navigation.

**Quand ne pas l'utiliser**
- Ne pas surutiliser (perception négative si l'info n'est pas utile et opportune).
- Info moins importante, pas toujours affichée → Message flottant.
- Info moins importante qui ne doit pas interrompre → Message ciblé.

**Variantes**
- Bureau/tablette : petite, moyenne, grande (grande = tout l'écran) ; choisir selon le contenu.
- Mobile : plein écran (beaucoup de contenu, formulaire) ou compacte (confirmation d'action). Boutons d'action **pleine largeur**.
- **Modale de confirmation** (quitter, supprimer, annuler une demande… : un titre-question, une ou deux phrases, deux actions) : **toujours la petite** sur bureau et la **compacte** sur mobile, centrée verticalement. Règle retenue par l'équipe : une modale moyenne ou plein écran est trop grande pour si peu de contenu. Code : `hochelaga-implementation.md` § 4.
- Pied par défaut visible : bouton **primaire** de confirmation + tertiaire « Annuler » ; sur **mobile, pas de « Annuler »**.
- Pied caché quand la modale ne fait qu'informer (fermeture par le X de l'en-tête).
- Action secondaire (ex. « Réinitialiser » dans une modale de filtres) : bouton secondaire à la place de « Annuler », conservé sur mobile.
- Icône centrale : texte centré.
- Peut contenir des champs, listes à options, formulaires.

**Règles**
- Structure : en-tête (titre + bouton fermer X) ; pied (secondaire ou tertiaire, **puis** primaire) optionnel si informative.
- Largeur selon la taille ; hauteur selon le contenu, **jamais plus haute que la fenêtre** (boutons toujours visibles) ; barre de défilement interne si nécessaire.
- Contenu aligné à gauche, boutons du pied **à droite** (sauf icône centrale : contenu centré).

**Accessibilité** : exemples avec `role="dialog"`, `aria-labelledby` (titre), `role="document"`, bouton fermer avec `aria-label`.

Source : https://zeroheight.com/575tugn0n/p/905970

## Info-bulle

Étiquette flottante expliquant brièvement la fonction d'un élément.

**Quand l'utiliser** : élément possiblement incompris, information utile et **non essentielle**, en **texte non formaté** ; au survol ; utile en utilitaire pour expliquer boutons ou libellés.

**Quand ne pas l'utiliser** : contenu plus complexe → Message flottant ; information essentielle → dans la page.

**Règles**
- Utilisée avec des boutons ou des libellés d'interface (en-tête de colonne, libellé de catégorie).
- **Pas (pour l'instant) pour définir un mot dans un texte.**

**Microcopie** : texte non formaté uniquement ; utile, succinct, explique l'élément auquel il est rattaché.

Source : https://zeroheight.com/575tugn0n/p/156564

---

# Icônes

## Icônes utilitaires

Icônes de **24×24px** (défaut) ou **16×16px**, pour naviguer et comprendre l'interface ; basées sur **feather-icons** (licence MIT). Généralement cliquables. (Inventaire non reproduit ici.)

**Utilisation**
- Taille selon la composante : 24px par défaut ou 16px (voir Styles > Hauteurs).
- Peuvent prendre toutes les couleurs de contenu selon le contexte.

**Construction**
- Carré de 24px ; tracé (stroke) de **2px** ; respecter alignement et poids optiques ; « coupe » de 2px permise si la compréhension n'est pas altérée.
- Figma : parties en mode Union, sous-calques verrouillés, style Element/Tertiary, export SVG noir pur.

**Nomenclature** : tout en minuscules (`calendar`) ; mots composés sans espace (`roadsection`) ; modificateurs avec tiret (`roadsection-closed`, `heart-filled`, `chevron-down`).

**Couleur et accessibilité**
- Non cliquables : Element/Secondary par défaut ; dans un message typé, couleur par défaut du type de message (pas les versions lighter/darker), comme dans le Message ciblé.
- La doc précise aussi : « ne jamais utiliser Element/Secondary car elle n'est pas accessible sur des fonds clairs » (contradiction apparente avec la règle précédente — vérifier le contraste).
- Cliquables : Element/Primary (menus déroulants) ou Element/Action (liens). Les icônes illustratives peuvent passer en Element/Action-Lighter au survol (tuiles).

Source : https://zeroheight.com/575tugn0n/p/439e2a

## Icônes illustratives

Icônes de **40×40px** illustrant des catégories de contenu.

- **Jamais cliquables** ; accompagnent le texte.
- Toujours utilisées en 40×40px ; toutes les couleurs de contenu possibles.
- Deux inventaires : catégories (montreal.ca) et éditoriales/illustratives (outils internes).
- Création de nouvelles icônes : contacter equipeux@montreal.ca.

Source : https://zeroheight.com/575tugn0n/p/39c76f
