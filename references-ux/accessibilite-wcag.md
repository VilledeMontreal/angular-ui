# Accessibilité — WCAG 2.2 niveau AA

Liste pratique des critères les plus souvent pertinents, regroupés par thème. Le numéro permet de citer le critère dans un audit. (A) = niveau A, (AA) = niveau AA. Les critères marqués **2.2** sont nouveaux dans WCAG 2.2.

Règle générale : utilise d'abord le HTML sémantique natif (`<button>`, `<a href>`, `<label>`, `<nav>`, `<main>`, `<h1>`–`<h6>`, `<table>`). N'ajoute ARIA que pour combler ce que le HTML ne sait pas exprimer, et alors en suivant les patrons de l'ARIA Authoring Practices Guide (APG).

## Sommaire
1. Perception : texte, images, médias
2. Couleur et contraste
3. Structure et sémantique
4. Clavier et focus
5. Pointeur et tactile
6. Formulaires et saisie
7. Navigation et orientation
8. Adaptabilité et redimensionnement
9. Mouvement, temps et contenu dynamique

## 1. Perception : texte, images, médias
- **1.1.1 Contenu non textuel (A)** — Images informatives : `alt` qui transmet l'information. Images décoratives : `alt=""`. Icône seule dans un bouton : nom accessible (`aria-label` ou texte masqué visuellement).
- **1.2.2 Sous-titres (A)** et **1.2.5 Audiodescription (AA)** pour les vidéos préenregistrées.

## 2. Couleur et contraste
- **1.4.1 Utilisation de la couleur (A)** — Jamais la couleur seule pour transmettre une information (erreur = couleur **+** icône **+** texte ; liens dans un texte = soulignés ou autre indice).
- **1.4.3 Contraste minimum (AA)** — Texte normal ≥ 4,5:1 ; gros texte (≥ 24 px, ou ≥ 18,66 px gras) ≥ 3:1.
- **1.4.11 Contraste des éléments non textuels (AA)** — Bordures de champs, icônes porteuses de sens, indicateurs de focus, états de composants ≥ 3:1 avec les couleurs adjacentes.
- Les placeholders et le texte désactivé sont souvent sous le seuil : vérifie-les (le texte d'un contrôle désactivé est exempté, mais un placeholder porteur d'information ne l'est pas).

## 3. Structure et sémantique
- **1.3.1 Information et relations (A)** — La structure visuelle est exprimée dans le code : titres réels, listes réelles, tableaux de données avec `<th>` et `scope`, étiquettes associées aux champs, groupes avec `<fieldset>`/`<legend>`.
- **1.3.2 Ordre séquentiel logique (A)** — L'ordre dans le DOM correspond à l'ordre de lecture ; ne pas réordonner visuellement avec CSS au point de contredire le DOM.
- **2.4.6 En-têtes et étiquettes (AA)** — Descriptifs.
- **3.1.1 Langue de la page (A)** — `<html lang="fr">` (ou `fr-CA`). **3.1.2 Langue d'un passage (AA)** — `lang="en"` sur les passages dans une autre langue.
- **4.1.2 Nom, rôle et valeur (A)** — Chaque composant interactif a un nom accessible, un rôle et un état exposés (`aria-expanded`, `aria-pressed`, `aria-selected`, `aria-current`…).

## 4. Clavier et focus
- **2.1.1 Clavier (A)** — Tout ce qui se fait à la souris se fait au clavier. Piège classique : `<div onClick>`.
- **2.1.2 Pas de piège au clavier (A)** — On peut toujours sortir d'un composant (sauf modale, qui retient volontairement le focus mais se ferme avec Échap).
- **2.4.3 Parcours du focus (A)** — Ordre logique. Éviter `tabindex` > 0. À l'ouverture d'une modale, le focus y entre ; à la fermeture, il revient sur le déclencheur.
- **2.4.7 Visibilité du focus (AA)** — Indicateur visible ; ne jamais faire `outline: none` sans le remplacer. Préférer `:focus-visible`.
- **2.4.11 Focus non masqué (AA) — 2.2** — L'élément qui a le focus n'est pas entièrement caché par un contenu de l'auteur (en-tête collant, bandeau de cookies, barre fixe en bas). Prévoir `scroll-padding`.
- **2.1.4 Raccourcis clavier à caractère unique (A)** — Désactivables, reconfigurables ou actifs seulement quand le composant a le focus.

## 5. Pointeur et tactile
- **2.5.8 Taille de la cible (AA) — 2.2** — Cibles d'au moins 24×24 px CSS, ou espacement suffisant. Bonne pratique : 44×44 px sur mobile.
- **2.5.7 Mouvements de glissement (AA) — 2.2** — Toute fonction par glisser-déposer a une alternative à simple pointeur (boutons Monter/Descendre, menu « Déplacer vers… »).
- **2.5.3 Étiquette dans le nom (A)** — Le nom accessible contient le texte visible (bouton affiché « Envoyer » → nom accessible commençant par « Envoyer »), pour la commande vocale.
- **2.5.2 Annulation de l'action du pointeur (A)** — L'action se déclenche au relâchement, pas à l'appui.

## 6. Formulaires et saisie
- **3.3.1 Identification des erreurs (A)** — L'erreur est identifiée et décrite en texte.
- **3.3.2 Étiquettes ou instructions (A)** — Étiquette visible pour chaque champ ; format attendu indiqué.
- **3.3.3 Suggestion après une erreur (AA)** — Proposer la correction quand on la connaît.
- **3.3.4 Prévention des erreurs (AA)** — Pour les transactions juridiques/financières/de données : vérification, confirmation ou annulation possible.
- **3.3.7 Saisie redondante (A) — 2.2** — Ne pas redemander une information déjà fournie dans le même processus (pré-remplir, ou case « même adresse que… »).
- **3.3.8 Authentification accessible (AA) — 2.2** — Pas de test cognitif (mémoriser, transcrire, résoudre) pour se connecter, sauf alternative. Autoriser le copier-coller et les gestionnaires de mots de passe (`autocomplete`), proposer lien magique ou passkey.
- **1.3.5 Identifier la finalité de la saisie (AA)** — Attributs `autocomplete` appropriés (`given-name`, `email`, `postal-code`, `tel`…).
- **3.2.2 Changement de contexte à la saisie (A)** — Modifier un champ ne doit pas soumettre le formulaire ni changer de page sans avertissement.

## 7. Navigation et orientation
- **2.4.1 Contourner des blocs (A)** — Lien « Aller au contenu » et/ou régions (`<header>`, `<nav>`, `<main>`, `<footer>`).
- **2.4.2 Titre de page (A)** — `<title>` unique et descriptif, mis à jour dans une SPA à chaque changement de route.
- **2.4.4 Fonction du lien (A)** — Le texte du lien (ou son contexte) dit où il mène ; éviter « Cliquez ici ».
- **2.4.5 Accès multiples (AA)** — Au moins deux façons de trouver une page (menu, recherche, plan du site).
- **3.2.3 Navigation cohérente (AA)** et **3.2.4 Identification cohérente (AA)** — Même ordre, mêmes noms d'une page à l'autre.
- **3.2.6 Aide cohérente (A) — 2.2** — Les mécanismes d'aide (contact, clavardage, FAQ) sont au même endroit relatif sur chaque page.

## 8. Adaptabilité et redimensionnement
- **1.4.4 Redimensionnement du texte (AA)** — Utilisable à 200 % de zoom.
- **1.4.10 Redistribution (AA)** — Pas de défilement horizontal à 320 px CSS de large (sauf tableaux de données, cartes, etc.).
- **1.4.12 Espacement du texte (AA)** — Le contenu reste lisible si l'utilisateur augmente interlignage et espacements. Éviter les hauteurs fixes sur les conteneurs de texte.
- **1.3.4 Orientation (AA)** — Ne pas bloquer en portrait ou paysage.
- **1.4.13 Contenu au survol ou au focus (AA)** — Infobulles : fermables (Échap), survolables, persistantes.

## 9. Mouvement, temps et contenu dynamique
- **2.2.1 Délai réglable (A)** — Avertir avant l'expiration d'une session et permettre de prolonger.
- **2.2.2 Mettre en pause, arrêter, masquer (A)** — Carrousels et animations de plus de 5 s : contrôle de pause.
- **2.3.1 Pas plus de trois flashs (A)**.
- **Mouvement réduit** — Respecter `prefers-reduced-motion` (bonne pratique ; 2.3.3 est AAA).
- **4.1.3 Messages d'état (AA)** — Les messages qui apparaissent sans déplacer le focus (« Enregistré », « 3 résultats », erreurs de soumission) sont annoncés via une région `role="status"` / `aria-live="polite"` (ou `role="alert"` pour l'urgent). La région doit exister dans le DOM avant que le message y soit injecté.

## Vérifications rapides à faire soi-même
1. Parcourir tout l'écran avec Tab / Maj+Tab / Entrée / Espace / Échap / flèches.
2. Zoomer à 200 % puis réduire la fenêtre à 320 px de large.
3. Vérifier les contrastes avec un outil (ex. calcul de ratio sur les couleurs du thème).
4. Lancer un vérificateur automatique (axe-core, Lighthouse, eslint-plugin-jsx-a11y) — il détecte environ 30 à 40 % des problèmes seulement ; le reste exige une vérification manuelle.
5. Si possible, écouter l'écran avec un lecteur d'écran (VoiceOver, NVDA).
