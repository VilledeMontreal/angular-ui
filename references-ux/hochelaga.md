# Hochelaga — système de design de la Ville de Montréal

Synthèse des fondations (styles) et des meilleures pratiques documentées dans Zeroheight. Pour les composantes une par une, voir `hochelaga-composantes.md`.

Source : https://zeroheight.com/575tugn0n/p/139208-hochelaga---systeme-de-design-de-la-ville-de-montreal (pages citées : `https://zeroheight.com/575tugn0n/p/<id>`). Extrait en octobre 2026 ; en cas de doute ou de contradiction avec le code d'un projet, la documentation en ligne fait foi.

## Sommaire
1. Quand ces règles s'appliquent et ce qui a priorité
2. Règles de base pour concevoir avec Hochelaga
3. Styles : couleurs, typographie, système métrique, bordures, ombrages, grilles
4. Formulaires
5. Gestion des erreurs
6. Types de message : quelle composante pour quelle situation
7. Dates et heures
8. Librairies de développement
9. Écarts avec les recommandations génériques du skill

## 1. Application et priorité

Applique ce fichier dès que le projet est une solution numérique de la Ville de Montréal (montreal.ca, outils internes, services en ligne, demandes de permis…), ou que l'utilisateur mentionne Hochelaga ou la Ville.

**Ordre de priorité** : règle Hochelaga explicite > recommandations génériques du skill. Exception : si une règle Hochelaga produisait un manquement WCAG 2.2 AA, applique la solution accessible et signale l'écart (l'accessibilité est un plancher légal, pas une préférence de style).

## 2. Règles de base

- **Utiliser une composante de la librairie avant d'en créer une.** Une composante interne n'est justifiée que si aucune composante Hochelaga ne répond au besoin ; elle est alors idéalement composée de composantes Hochelaga.
- **Ne jamais « briser » une composante** : les adapter par leurs propriétés et variantes. Seuls les **gabarits** peuvent être détachés.
- **Ne pas renommer les instances** (dans Figma) : le développeur doit pouvoir identifier la composante Hochelaga à implémenter.
- **Utiliser uniquement les styles de couleur et de texte de la librairie** — jamais de valeur codée en dur.
- **Nommer les variables par leur usage, pas leur valeur** (ex. pas « Rouge », mais une couleur de *marque*, de *message négatif*…). Une couleur choisie pour son apparence plutôt que pour son rôle est un signal d'erreur.
- Pour proposer une nouvelle composante ou modification : passer par l'équipe UX de la Ville.

## 3. Styles

### Couleurs (p/4420c9)
Deux typologies : **contenu** (textes et icônes) et **arrière-plan** (zones qui accueillent le contenu).

Couleurs de contenu :
- **Action** — *uniquement* pour indiquer ce qui est cliquable ou actif (vert d'action ; `#097d6c` dans les jetons montreal.ca).
- **Marque (Brand)** — couleur officielle de la Ville (le rouge). *Uniquement* sur les éléments d'image de marque, **jamais pour un message d'erreur**.
- **Neutre** — principalement le texte.
- **Bordure des champs de saisie** (Champ de texte, Zone de texte, Sélecteur) : couleur de contenu **Secondary `#637381`** (4,88:1 sur blanc). Mise à jour confirmée dans les maquettes Zeroheight (octobre 2026) ; la feuille de style de montreal.ca sert encore `#ced4da` (1,49:1, échoue WCAG 1.4.11) : appliquer la correction localement, voir `hochelaga-implementation.md`.
- **Message** (Informative, Positive, Warning, Negative) — pour le type de message. Pour un contraste accessible : couleur de **base** pour bordures et icônes, variante **darker** pour le texte, variante **lighter** pour le fond.
- Composantes **Reversed** (ex. bouton plein) : fond en couleur d'action, texte et icônes en `Element/Primary-Reversed`.

Couleurs d'arrière-plan : neutres (niveaux de profondeur), **surbrillance** (survol et sélection d'éléments de liste ou d'action), **focus** (mise en relief à la navigation clavier, à l'intérieur ou à l'extérieur de la composante selon le cas). Les arrière-plans peuvent être combinés avec ombrages et bordures.

### Typographie (p/250bb7)
- Police **Montreal** (police propriétaire de la Ville, servie par montreal.ca : `https://montreal.ca/fonts/montreal/v1/`, fichiers `Montreal-Web-Regulier`, `-Gras`, `-Italique` en woff2/woff). Pile CSS : `font-family: "Montreal", Helvetica, Arial, sans-serif;`. La page Typographie de Zeroheight mentionne encore Open Sans : c'est **obsolète**, ne pas l'utiliser.
- **Deux graisses seulement** : Regular 400 et Bold 700.
- Tailles : 12 · 14 · 16 (base) · 20 · 24 · 32 · 40 px. Hauteurs de ligne : 16 · 20 · 24 · 28 · 32 · 40 · 56 px. Espacement de paragraphe : 16 ou 32 px.
- Textes : **couleurs de contenu uniquement**.
- **Titres** : couleurs Primary, Primary-Reversed, action ou message. **Interdit** : Secondary, Tertiary, Stroke.
- Les noms H1, H2… désignent des **tailles**, pas la sémantique HTML : un `<h2>` peut avoir le style d'un H4. Garder une hiérarchie sémantique correcte indépendamment du style.
- Trois familles de contextes : **Titres**, **Texte d'interface** (listes, rangées, boutons, formulaires ; graisses Regular/Bold, modificateur Caps en ExtraSmall), **Paragraphes** (corps de texte).

### Système métrique (p/96e363)
- Grille de **16 px** (8 px dans de rares cas) : toutes les valeurs sont des **multiples de 8**.
- Hauteurs minimales des composantes : XXSmall 16 · ExtraSmall 24 · Small 32 · **Medium 40 (défaut)** · Large 56 · ExtraLarge 72 px.
  - 72 : barres de navigation et barres d'action ; 56 : boutons Large, navigation mobile, grands champs ; 40 : boutons et champs par défaut ; 32 : boutons/champs/onglets Small ; 24 : icônes, étiquettes, interrupteurs ; 16 : gain de place inévitable.
- Espacements : 2 · 4 · 8 · **16 (base)** · 32 · 64 · 128 px. Plus un groupe est imbriqué, plus l'espacement interne est petit ; **doubler l'espacement entre les groupes** (proximité).
- Attention cibles tactiles : les composantes de 16 et 24 px de haut sont sous les 44 px recommandés sur mobile et à la limite du minimum WCAG 2.5.8 (24×24) ; prévoir une zone cliquable ou un espacement suffisant.

### Bordures et arrondis (p/147b29)
- Bordures : délimiter une zone ou signaler qu'une composante est cliquable, quand l'arrière-plan ne suffit pas. Positions Full/Top/Bottom/Left/Right ; 1 px (défaut) ou 2 px ; Solid ou Dashed ; couleurs de contenu.
- Arrondis selon la hauteur minimale : **None** (fonds de zone pleine largeur) · **Small 2 px** (≤ 32 px) · **Medium 4 px** (40 à 72 px) · **Large 8 px** (> 72 px).

### Ombrages (p/12ae2b)
- **Light** : composantes collantes (sticky) sous lesquelles le contenu défile.
- **Moderate** : élévation volontaire (survol, listes déroulantes).
- **Strong** : **uniquement les modales**.
- Modificateur `-Inverted` (lumière du bas) pour les éléments collés en bas, ex. barre d'actions de modale. Les ombrages servent aussi au focus clavier (`-Reversed` sur composantes à couleur inversée comme les boutons).

### Grilles (p/69f419)
Grille centrée et fixe, points de rupture : XS < 576 · S ≥ 576 (mobile) · M ≥ 768 (tablette) · L ≥ 992 · XL ≥ 1 200 px (desktop). Grilles distinctes pour montreal.ca et les outils internes (dans Figma).

## 4. Formulaires (p/41e465)

**Construction**
- **Minimiser le nombre de champs** : les gens ne remplissent pas un formulaire par plaisir.
- **Ordonner comme un bon service à la clientèle** : d'abord le besoin, ensuite l'identité (ex. formulaire de contact : la raison du contact avant les coordonnées).
- **Une seule colonne.** Exceptions pour des champs liés (téléphone + poste ; ville, code postal, province). **Toujours une colonne sur mobile.**
- **Regrouper en rubriques** pour mettre les questions en contexte.
- **Formulaire long → étapes** (composante Étapes). Formulaire simple sans validation système → une page avec validation et confirmation.

**Éléments de formulaire**
- Libellé **toujours présent**, **court**, **au-dessus** du champ ; texte d'assistance **sous** le champ (si le libellé ne suffit pas, s'il faut des instructions ou un exemple de format).
- **Champs obligatoires : astérisque rouge** après le libellé, **même si tous les champs sont obligatoires**, avec la note « Les champs marqués d'un * sont obligatoires. » en haut du formulaire **et en haut de chaque étape**. **Ne pas** utiliser « Facultatif » / « Optionnel ».
- **Largeur du champ proportionnelle au contenu attendu** (affordance) : un code postal n'a pas la largeur d'une adresse.
- **Pas d'information importante dans le placeholder** (ex. le format de date) : la mettre en texte d'assistance.
- **Bonne composante** : boutons radio (pas cases à cocher) pour un choix unique ; zone de texte pour une réponse longue.
- **Éviter le sélecteur** (liste déroulante) : il cache les options et demande plusieurs interactions. Préférer les **boutons radio** quand le nombre d'options le permet ; **escaladeur** pour une quantité ; **champ avec autocomplétion** pour les longues listes (pays, lieux). Réduire le nombre d'options (loi de Hick).
- **Composantes natives sur mobile** (ex. sélecteur de date natif) et attribut `type` approprié (`email`, `tel`, `url`, `date`, `month`, `number`…).

**Boutons d'action**
- **Type de bouton** : un formulaire de service numérique (demande, permis, compte) est une interface **utilitaire** → boutons utilitaires (coins carrés). Les boutons éditoriaux (pilule) sont réservés aux pages de contenu. Voir `hochelaga-implementation.md` § 4.
- Bouton de soumission **toujours visible, jamais désactivé** (seule exception : connexion en deux temps, identifiant puis mot de passe).
- Formulaire d'une page : « Soumettre » en **bouton primaire aligné à gauche** ; « Annuler » rarement nécessaire, sinon **tertiaire, à la suite** de Soumettre.
- Formulaire à étapes : boutons **alignés à gauche**, dans l'ordre **« Précédent » puis « Suivant »** ; à la dernière étape, « Soumettre » remplace « Suivant ».
- **Modales et interfaces utilitaires** : boutons **alignés à droite**, action principale **la plus à droite** (page Bouton).
- Un seul bouton primaire par page ou groupe de boutons ; un bouton fait une action, il ne sert jamais à naviguer (→ hyperlien).

**Formulaire à étapes** (p/74e13c, surtout pour les demandes de permis) — structure obligatoire : En-tête de système → Navigation par étapes → Encadré → Corps du formulaire → Boutons Précédent/Suivant.

### Mise en page et espacements d'un formulaire à étapes (Gabarits › Formulaires avec étapes, p/74e13c)

Valeurs **mesurées sur les maquettes officielles** (bureau 1440 px, tablette, mobile 375 px), en CSS px. Elles s'appliquent à tout formulaire de service numérique, avec ou sans étapes. Le CSS correspondant est dans `hochelaga-implementation.md` § 4 et dans `assets/hochelaga/gabarit-service-numerique.html`.

**Disposition**
| | Bureau (≥ 992 px) | Tablette (576–991 px) | Mobile (< 576 px) |
|---|---|---|---|
| Colonne de gauche | Étapes puis **Encadré 64 px plus bas**, 352 px de large | — | — |
| Formulaire | 640 px de large, **128 px** à droite de la colonne de gauche ; le tout centré (marges de 160 px à 1440 px) | Marges de 32 px ; bouton des étapes dans une gouttière de 40 px, à 32 px du formulaire | Marges de 16 px ; bouton des étapes **au-dessus** du titre, 32 px plus haut |
| Étapes | Liste fixe à gauche | Bouton carré à icône `menu` (40 × 40) qui ouvre un **panneau à gauche** (320 px) | Même bouton ; panneau **plein écran** |
| Panneau des étapes | — | En-tête gris de 56 px avec seulement la fermeture **à gauche** ; étapes ; **Encadré 32 px sous les étapes** (marges de 16 px) | idem |
| Début du contenu | 64 px sous la barre de service | 32 px sous la barre | 32 px sous la barre |

L'**Encadré n'est pas dans une marge à droite** : il est sous les étapes (bureau) ou dans le panneau des étapes (tablette, mobile).

**Rythme vertical de la colonne du formulaire**
| Entre… | Espace |
|---|---|
| Titre d'étape (échelle h3 : 24/32 ; h4 20/28 sur mobile) et mention « Les champs marqués d'un * sont obligatoires. » (14 px, gris) | 8 px |
| Mention des champs obligatoires et texte d'introduction | 24 px |
| Texte d'introduction et premier message | 48 px |
| Deux messages (Message ciblé) | **32 px** |
| Dernier message et premier champ | **32 px** |
| **Deux champs ou groupes de champs** | **32 px** (la boîte à outils met 16 px par défaut : à corriger) |
| Libellé → texte d'assistance → champ → message d'erreur | 8 px chacun (valeurs de la boîte à outils, déjà correctes) |
| Titre de rubrique (h4) dans une étape | 64 px au-dessus, 16 px au-dessous (espacement doublé entre groupes, principe du Système métrique) |
| Boutons radio ou cases encadrés (cartes) | 16 px entre cartes |
| Dernier champ et ligne de séparation des boutons | 64 px |
| Ligne de séparation et boutons Précédent / Suivant | 32 px |
| Boutons et bas de page | 64 px |

**Page de révision (étape de validation)** : 32 px avant chaque section, titre de section en h4 (20/28), 16 px entre le titre et le premier élément, 8 px entre un libellé et sa valeur, 16 px entre deux éléments.

**Autres constats sur les maquettes**
- Résumé d'erreurs : titre « Le formulaire comporte des erreurs », puis « Veuillez vérifier les champs suivants : » et la liste des liens.
- Boutons Précédent / Suivant : **largeur naturelle aussi sur mobile** (pas pleine largeur).
- Le gabarit inclut un pied de page (variante courte : logo, liens légaux, English).
- Écarts mineurs maquette ↔ boîte à outils, où le **code fait foi** : boutons radio espacés de 40 px sur la maquette contre 48 px dans le code ; texte d'introduction en 14 px sur la maquette contre 16 px pour un paragraphe dans le code ; champs pleine largeur sur la maquette, alors que la page Formulaires demande une largeur adaptée au contenu (conserver la largeur adaptée).

## 5. Gestion des erreurs (p/39dfc3)

**Prévenir**
- Indiquer d'avance les contraintes : champ obligatoire, format attendu, minimum/maximum, nombre maximal de caractères.
- Texte d'aide sous le champ ; masque de saisie si le format convient à tous (ex. un masque de téléphone exclut l'indicatif de pays) ; composantes spécialisées (sélecteur de date).
- Page de **révision / prévisualisation** avant l'envoi quand la soumission est définitive ou difficile à modifier.

**Quand valider** — règle retenue par l'équipe (elle remplace la recommandation de Zeroheight) :
- **Uniquement à la soumission** : de l'étape (« Suivant »), d'un sous-formulaire (ex. « Enregistrer l'arbre ») ou du formulaire (« Soumettre »). Afficher alors le **résumé d'erreurs en haut** (le focus va sur le résumé) + **l'erreur sous chaque champ** concerné.
- **Jamais à la perte du focus** ni pendant la saisie : on n'interrompt pas la personne pendant qu'elle remplit le formulaire. Les messages d'erreur affichés restent en place jusqu'à la soumission suivante, qui les recalcule.
- Exception : une réponse immédiate à une **action** reste permise quand l'action elle-même échoue (ex. un fichier refusé au téléversement parce qu'il dépasse 10 Mo).
- La page Zeroheight « Gestion des erreurs » recommande aussi de valider à la perte du focus les erreurs simples (champ vide, format, min/max) : **ne pas appliquer** cette partie.

**Résumé d'erreurs en haut du formulaire** (composante Message ciblé de type négatif)
- Dit clairement que le formulaire contient des erreurs.
- **Liste les champs en erreur**, chacun avec une **ancre vers le champ**.
- Ton amical, sans blâmer l'utilisateur.
- **N'explique pas comment corriger chaque erreur** — c'est le rôle du message sous le champ.
- Indiquer aussi l'état d'erreur dans le **`<title>`** et le **`<h1>`** : « 3 erreurs - Envoyer ma commande ».

**Erreur par champ**
- État « en erreur » de la composante (bordure rouge), **pas seulement par la couleur** : le message sous le champ, avec son icône et son texte, porte l'information. Aucune icône d'erreur n'est ajoutée dans le champ.
- Message **sous le champ** qui donne **la raison et comment corriger**, précédé de l'icône **point d'exclamation seul** (`icon-exclamation`, maquette de la page Champ de texte). Le point d'exclamation dans un cercle (`icon-error`) sert seulement au résumé d'erreurs en haut du formulaire.
- Code : `aria-invalid="true"` et `aria-describedby="<id du message>"` sur le champ.

## 6. Types de message (p/0247b7)

| Situation | Composante Hochelaga |
|---|---|
| Succès de la soumission d'un formulaire | **Message important** type « confirmation » |
| Erreurs à la soumission (résumé en haut) | **Message ciblé** type « négatif » |
| Action rapide réussie dans une application utilitaire (renommer, supprimer) | **Toast** (apparaît et disparaît seul, n'interrompt pas) |
| Erreur après une action ou problème système dans une application utilitaire | **Toast** type négatif |
| Confirmer une action aux conséquences importantes | **Modale** |
| Recherche sans résultat | **Message important** type « aucun résultat » |
| Interface vide par défaut | **Message important** état « vide » (instructions ou incitation à agir) |
| Statut de demande citoyenne : en attente / en traitement | **Message ciblé** type « informatif » |
| Statut : demande approuvée | **Message ciblé** type « succès » |
| Statut : demande rejetée | **Message ciblé** type « négatif » |
| Progression dans une tâche | **Indicateur de progrès**, ou **Étapes** pour une tâche multi-étapes |
| Traitement ou chargement en cours | **Chargement** |
| Information nouvelle ou importante sur la page | **Message ciblé** type « informatif » |
| Aide contextuelle | **Info-bulle** ; **Message flottant** si texte enrichi |
| Changement important touchant tout le site ou une grande partie | **Message global** type « alerte » |
| Changement important lié au contenu d'une page ou section | **Message ciblé** type « alerte/avis » |
| Alerte majeure (mesures d'urgence) | **Message global** + bouton dans la navigation principale (primaire si récente, secondaire si plus ancienne mais active) |

## 7. Dates et heures (p/5417ab)

Normes du Québec (OQLF). Toujours jour, mois **et** année.

| | Français | Anglais |
|---|---|---|
| Date longue (**défaut**) | 24 juin 2021 | June 24, 2021 |
| Avec jour de semaine (seulement si la date est proche) | Lundi 15 mars 2021 | Monday, March 15, 2021 |
| Date courte (peu d'espace, **tableaux** pour tri et filtres) — séparateur `-`, jamais de jour de semaine | 2021-06-24 | 2021-06-24 |
| Heure — FR **24 h**, EN **12 h am/pm**, **toujours les minutes**, même pour l'heure juste | 8 h 00 · 9 h 30 à 17 h 45 | 8:00 am · 9:30 am to 5:45 pm |
| Date et heure | Le 24 septembre 2021 à 11 h 15 · Le 28 août 2021 de 13 h 00 à 20 h 30 | September 24, 2021 - 11:15 am · August 28, 2021 from 1:00 pm to 8:30 pm |

## 8. Librairies de développement (p/261b21)

- **Librairie Angular** : technologie front-end officielle de la Ville, utilisée pour la quasi-totalité des solutions numériques (développement en cours).
- **Boîte à outils v4** : uniquement pour montreal.ca (non développé en Angular).
- Chaque page de composante dans Zeroheight donne le code de la version développée. Dans Figma, les composantes Hochelaga sont identifiables (◇ et bouton « View documentation ») et leurs propriétés (type, taille, état) se lisent dans « Component properties ».
- Si le projet n'utilise aucune de ces librairies (prototype, maquette HTML), charge les feuilles de style de la boîte à outils et reprends le balisage officiel : voir `hochelaga-implementation.md`.

## 9. Écarts avec les recommandations génériques du skill

Dans un projet Hochelaga, ces règles remplacent les références génériques :

| Sujet | Générique | Hochelaga |
|---|---|---|
| Champs obligatoires | Marquer les facultatifs si la majorité est obligatoire | **Toujours l'astérisque rouge** + note en haut ; jamais « Facultatif » |
| Résumé d'erreurs | Liens vers les champs | Liens vers les champs **sans** expliquer la correction ; préfixe « N erreurs - » dans `<title>` et `<h1>` |
| Moment de la validation | À la perte du focus pour les formats, à la soumission pour le reste | **Uniquement à la soumission** (étape, sous-formulaire, formulaire) ; jamais à la perte du focus ni pendant la saisie |
| Placement des boutons | Selon design system | Pages éditoriales et formulaires (y compris à étapes) : **à gauche**, primaire d'abord, Annuler en tertiaire après. Modales et interfaces utilitaires : **à droite**, primaire le plus à droite. (La page Bouton met aussi les assistants à droite, en contradiction avec les pages Étapes et Formulaires ; règle retenue : à gauche pour les formulaires à étapes.) |
| Heures | 14 h 30 | **Toujours les minutes** : « 8 h 00 », pas « 8 h » |
| Liste déroulante | Au-delà de ~5 options | **À éviter** : radio, escaladeur ou autocomplétion d'abord |
| Rouge | Couleur d'erreur courante | Rouge de **marque interdit** pour les erreurs ; utiliser la couleur de message Negative |
