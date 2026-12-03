# Hochelaga — implémentation (boîte à outils HTML/CSS)

Comment produire du code qui **est** Hochelaga, et pas une imitation : charger la boîte à outils officielle de montreal.ca et reprendre le balisage officiel de chaque composante. Les règles d'usage (quand utiliser quoi) sont dans `hochelaga.md` et `hochelaga-composantes.md` ; ce fichier couvre le **comment coder**.

Extrait en octobre 2026 des exemples « Boîte à outil HTML/CSS » de Zeroheight et du CSS servi par montreal.ca. Les exemples ont été vérifiés un par un dans un navigateur avec les feuilles de style officielles.

## Sommaire
1. Principe : ne jamais réimiter une composante
2. Mise en place d'une page
3. Ressources fournies avec le skill
4. Règles de balisage
5. Défauts des exemples officiels (déjà corrigés dans les fichiers)
6. Index des composantes
7. Vérifier le rendu

## 1. Principe

Pour toute page ou prototype d'un projet Hochelaga :

1. Partir de `assets/hochelaga/gabarit-service-numerique.html` (service citoyen avec formulaire à étapes) ou au moins de son `<head>`.
2. Pour chaque composante, **ouvrir son fichier dans `assets/hochelaga/composantes/`** et copier le balisage de la variante voulue, puis remplacer le contenu de démonstration.
3. **Ne pas réécrire le CSS d'une composante.** Si une composante ne rend pas comme attendu, le balisage est presque toujours en cause (classe manquante, mauvais élément) : comparer avec le fichier d'exemple avant d'ajouter du CSS.
4. Le CSS local se limite à la **mise en page** (grille de la page, largeurs de colonnes) et aux rares ajustements documentés ici.

Pourquoi : recopier des composantes « à l'œil » produit des écarts subtils (un fond vert plein au lieu de `#eefaf8`, un faux logo, des rayons différents) qui trahissent le prototype et se retrouvent ensuite en production.

Si le projet utilise la **librairie Angular** de la Ville, c'est elle qui fait foi : les classes et la structure décrites ici restent la référence visuelle, mais utilise les composants Angular disponibles.

## 2. Mise en place d'une page

```html
<html lang="fr-CA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- 1. Feuille « shell » : composantes Hochelaga, portée limitée à .shell-style ; charge la police Montreal -->
  <link rel="stylesheet" href="https://montreal.ca/shell/stylesheets/style.css?v=3.94.0">
  <!-- 2. Feuille du site : alertes, étiquettes, badges, toasts, tuiles, encadrés, listes, progrès, fil d'Ariane, pagination… -->
  <link rel="stylesheet" href="https://montreal.ca/style2.css?v=4.83.0">
</head>
<body class="shell-style">   <!-- obligatoire : toutes les règles de la feuille shell commencent par .shell-style -->
  …
  <!-- 3. Comportements (data-toggle) : jQuery + Bootstrap 4 -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"></script>
  <script>$(function () { $('[data-toggle="tooltip"]').tooltip(); $('[data-toggle="popover"]').popover(); });</script>
</body>
```

Points à savoir :
- **Les deux feuilles sont nécessaires.** La feuille shell seule ne couvre pas environ la moitié des composantes (Message ciblé, Message global, Étiquette, Badge, Toast, Tuile, Encadré, Indicateur de progrès, Fil d'Ariane, Pagination…).
- **Le script de montreal.ca (`/shell/javascripts/main.js`) ne gère pas les `data-toggle`.** Les comportements (accordéon `collapse`, menu déroulant `dropdown`, modale `modal`, onglets `tab`, info-bulle `tooltip`, message flottant `popover`, fermeture d'alerte et de toast) fonctionnent avec **jQuery + Bootstrap 4.6** (vérifié). Info-bulles et messages flottants doivent être initialisés explicitement.
- **Paramètres `?v=`.** Ce sont les versions servies par montreal.ca en octobre 2026. Si une feuille ne charge plus, relever les URL à jour dans le `<head>` de https://montreal.ca.
- **Usage.** Ces liens conviennent aux prototypes et maquettes. Pour une application en production, utiliser les librairies officielles (Angular, ou la boîte à outils v4 pour montreal.ca) plutôt que des liens directs vers les fichiers du site.
- **Décalage entre Zeroheight et montreal.ca.** Les aperçus vivants de Zeroheight chargent la boîte à outils v4 depuis `https://services.montreal.ca/boite-outils4/css/styles.css` (au 23 octobre 2026, ce serveur répondait 403 « Site en maintenance », d'où des aperçus sans style). Les maquettes de Zeroheight peuvent être plus à jour que le CSS de montreal.ca : en cas d'écart, la documentation Zeroheight fait foi et l'écart se corrige par une règle locale commentée (voir la bordure des champs au § 4).
- La police **Montreal** est chargée par la feuille shell (depuis `https://montreal.ca/fonts/montreal/v1/`) ; rien à ajouter.

## 3. Ressources fournies avec le skill

| Fichier | Contenu |
|---|---|
| `assets/hochelaga/gabarit-service-numerique.html` | Page complète et fonctionnelle : barre de service numérique avec logo, étapes (bureau et modale mobile), titre, résumé d'erreurs, champ obligatoire, groupe radio accessible, boutons Précédent/Suivant, encadré. |
| `assets/hochelaga/composantes/*.html` | Balisage officiel des 47 composantes qui en ont un, avec toutes les variantes de la démo et l'URL de la page source. Défauts corrigés et signalés en tête de fichier. |
| `assets/hochelaga/logo-montreal.svg` | Logo complet (lettres `#1d1d1b`, rosace `#e00000`), pour 768 px et plus. |
| `assets/hochelaga/logo-rosace.svg` | Rosace seule, pour moins de 768 px. |
| `assets/hochelaga/icones.txt` | Les 205 noms d'icônes utilitaires disponibles (`<span class="icon icon-NOM" aria-hidden="true"></span>`). |

Dans une page qui charge la feuille shell, insérer le SVG du logo **sans** sa balise `<style>` : les classes `.letter` et `.rosace` sont déjà colorées par `.shell-style svg .letter|.rosace`. Le logo ne se recolore jamais (sauf variantes `reverse` sur fond foncé et `black` prévues par la boîte à outils).

## 4. Règles de balisage

- **Icônes** : `<span class="icon icon-NOM" aria-hidden="true"></span>` (masque SVG, prend la couleur du texte). Tailles : `icon-xs` (16 px), `icon-sm` (20 px), `icon-md` (24 px), `icon-lg` (32 px). Couleur de message : `icon-color-success`, etc. Une icône seule dans un bouton exige un nom accessible (`sr-only` ou `aria-label`). Vérifier le nom dans `icones.txt` avant de l'utiliser : un nom inexistant n'affiche rien.
- **Classes `pl-*`** (`pl-pattern-subtitle`, `pl-mb-4`, `pl-example-modal`…) : mise en page de la démo Zeroheight, **ne pas reprendre**.
- **Champs obligatoires** : `form-group required` ajoute l'astérisque rouge au libellé ; ajouter aussi `required` sur le champ.
- **Erreur de champ** : `.is-invalid` + `aria-invalid="true"` sur le champ, message `<div class="invalid-feedback" id="…">` relié par `aria-describedby` (avec l'id du texte d'aide s'il y en a un).
- **Groupes radio et cases à cocher** : l'exemple officiel nomme le groupe avec un `<label>` non relié. Utiliser plutôt `<fieldset class="form-group required">` + `<legend>` (WCAG 1.3.1), avec la règle locale du gabarit qui donne à la légende le style d'un libellé.
- **Étapes** : étape complétée = `a.menu-item` avec `icon-check-circle-full icon-color-success` et texte masqué « Étape N complétée : » ; **étape en cours = `<a class="menu-item active" aria-current="step">`** (la boîte à outils ne stylise que `a.menu-item.active` ; un `<span>` actif reste gris) ; étape future = `<span class="menu-item disabled" aria-disabled="true">` avec `.circle`. Sous-étapes : `ul.sub-menu-items` et `a.sub-menu-item.active`.
- **Boutons — choisir le type avant tout** :
  - **Utilitaire** = `btn-squared` (coins de 4 px). Pour les outils internes **et les interfaces complexes des sites publics** : services numériques, demandes de permis, formulaires à étapes, comptes. Tous les exemples de `composantes/bouton.html` sont utilitaires. **C'est le cas par défaut d'un service numérique** : chaque bouton de la page porte `btn-squared` (les boutons d'une modale le sont automatiquement).
  - **Éditorial** = sans `btn-squared` (pilule, forme par défaut du CSS). **Seulement** dans les pages éditoriales : articles, page d'accueil, nouvelles, fiches de contenu de montreal.ca.
  - Ne pas mélanger les deux types dans une même interface. Oublier `btn-squared` dans un service numérique donne des boutons éditoriaux : c'est une erreur.
  - Classes : `btn btn-primary|btn-secondary|btn-tertiary` ; tailles `btn-sm`, `btn-lg` ; icône avec `btn-icon-left|right` (le texte **doit** être dans `<span class="btn-label">`, sinon l’icône chevauche le libellé) ; libellé masqué sous un seuil avec `btn-hide-label-sm|md` (garder un `sr-only`). Toujours `type="button"` sauf pour la soumission.
- **Messages ciblés** : `alert alert-info|success|warning|danger alert-with-icon`, avec `alert-icon-container`, `alert-content`, `alert-heading`, liens en `alert-link`. Le rôle `alert` de l'exemple ne convient qu'aux messages qui apparaissent après une action ; pour un message présent au chargement, retirer `role="alert"`.
- **Utilitaires** : la feuille du site inclut les utilitaires Bootstrap 4 (`d-flex`, `mb-3`, `text-secondary`, grille `row`/`col-*`…). Attention : ils sont en `!important` et préfixés `.shell-style` ; pour les surcharger, utiliser la même spécificité (ex. `.shell-style .ma-classe`).
- **Barre fixe** : la barre de service numérique est fixe par défaut ; ajouter `scroll-padding-top` sur `html` pour que le focus ne passe pas dessous (WCAG 2.4.11).
- **Bordure des champs de saisie** : Zeroheight utilise maintenant la couleur Secondary `#637381` (4,88:1) ; montreal.ca sert encore `#ced4da` (1,49:1, échoue WCAG 1.4.11). Ajouter `.shell-style .form-control, .shell-style .custom-select { border-color: #637381; }` après les feuilles de la boîte à outils. Le focus (anneau bleu) et l'état `.is-invalid` (rouge, règle plus spécifique) restent inchangés. Retirer la règle quand montreal.ca sera à jour.
- **Attribut `hidden`** : il ne cache pas un élément qui porte `d-flex`, `d-block`… (utilitaires en `!important` plus spécifiques). Ajouter `.shell-style [hidden] { display: none !important; }` dans le CSS local, après les feuilles de la boîte à outils.
- **Affichage des erreurs** : un `.form-group` (ou `fieldset.form-group`) qui contient un champ `.is-invalid` affiche automatiquement son `.invalid-feedback`.
  - **Icône du message** : `<div class="invalid-feedback" id="…"><span class="icon icon-exclamation icon-xs" aria-hidden="true"></span><span>Message.</span></div>`. L'icône est **`icon-exclamation`**, un point d'exclamation seul, comme dans la maquette « Indiquer une erreur » de la page Champ de texte de Zeroheight. **Ne pas** utiliser `icon-error` (point d'exclamation dans un cercle) : cette icône est réservée au **résumé d'erreurs** en haut du formulaire (Message ciblé négatif, `alert-icon-container`), qui ne change pas. Utiliser **`icon-xs` (16 px)**, et **pas** `icon-sm` (20 px) : la boîte à outils décale l'icône de 2 px vers le bas (`.invalid-feedback .icon { margin-top: .125rem }`), ce qui centre une icône de 16 px sur la ligne de 20 px. Une icône de 20 px se retrouve 2 px trop bas. Mettre le texte dans un `<span>` pour qu'il forme un seul élément flex à côté de l'icône et revienne à la ligne correctement. (Vérifié : centre de l'icône = centre de la première ligne.)
  - **Groupe radio ou cases à cocher** : mettre `.is-invalid` sur chaque `custom-control-input`. La boîte à outils colore alors aussi les **libellés** en rouge (`#851a00`) : **c'est à corriger**. Règle retenue par l'équipe : seuls le contour des boutons et le message passent en rouge. Ajouter `.shell-style .custom-control-input.is-invalid ~ .custom-control-label { color: #212529; }` dans le CSS local (déjà dans le gabarit), et ne pas retirer `.is-invalid` pour obtenir cet effet, puisque c'est cette classe qui affiche le message.
- **Texte d'assistance** : dans le balisage officiel du champ de texte, `small.form-text` est placé **entre le libellé et le champ** ; dans la composante Fichier, il est **sous** la zone de dépôt. Suivre le balisage de chaque composante.
- **Liste d'objets utilitaires** : chaque `.list-group-item-infos` est séparé du suivant par un « · » ajouté par le CSS ; mettre une information par élément, sans séparateur maison. Les éléments d'un `.list-group-item-content` s'enchaînent sur une ligne ; utiliser un second `.list-group-item-content` pour passer à la ligne.
- **Fichier** : le champ `input[type=file]` est en `sr-only` et le bouton « Parcourir » est son `<label>`. Ajouter un focus visible : `.shell-style .file-selector-button input:focus-visible + label { box-shadow: 0 0 0 2px #fff, 0 0 0 4px #0079c4; }`. Pendant un glisser-déposer, ajouter la classe `file-over` à `.file-drop-container-v2` (prévue par la boîte à outils) et gérer l'événement `drop`.
- **Menus d'actions** (trois points) : `btn btn-primary btn-reversed btn-icon` + `data-toggle="dropdown"` ; donner un `aria-label` explicite (« Actions pour l'arbre 2 ») et utiliser `<button class="dropdown-item">` pour une action, `<a class="dropdown-item">` pour une navigation.
- **Taille de modale** : `modal-sm` (500 px), `modal-md`, `modal-lg`, `modal-xl` sur `.modal-dialog`. Sous 768 px, toute modale passe en **plein écran**, sauf avec la classe **`modal-compact`** (300 px, centrée). Cette classe existe dans le CSS de montreal.ca mais n'apparaît dans aucun exemple de Zeroheight. **Une modale de confirmation utilise toujours `<div class="modal-dialog modal-sm modal-compact modal-dialog-centered" role="document">`** (vérifié à 1280, 375 et 320 px). Sur mobile, la boîte à outils masque les boutons `btn-link` et `btn-tertiary` du pied : « Annuler » passe alors par le X de l'en-tête (comportement prévu par Zeroheight).
- **Modale ouverte par script** (`$(…).modal('show')`) : Bootstrap 4 ne rend pas le focus au déclencheur ; le faire dans `hidden.bs.modal`.

### Mise en page et espacements d'un formulaire

Les valeurs viennent des maquettes officielles (voir `hochelaga.md`, « Mise en page et espacements d'un formulaire à étapes »). **La boîte à outils ne les applique pas d'elle-même** : `.form-group` et `.alert` ont 16 px de marge basse, alors que le gabarit en demande 32. Ajouter ce CSS local (déjà présent dans `assets/hochelaga/gabarit-service-numerique.html`) :

```css
/* Bureau : étapes + encadré à gauche (352 px), 128 px d'écart, formulaire 640 px, contenu à 64 px sous la barre */
.layout { display: grid; grid-template-columns: minmax(240px, 352px) minmax(0, 640px); column-gap: clamp(32px, 9vw, 128px);
          justify-content: center; max-width: 1152px; margin: 0 auto; padding: 64px 16px; }
.layout-main { padding-top: 24px; min-width: 0; }
.layout-side { align-self: start; }
.layout-side .encart { margin-top: 64px; }
.step-title { margin-bottom: 8px; }                                   /* <h1 class="h3 step-title"> */
.shell-style .form-group { margin-bottom: 32px; }
.shell-style .alert { margin-bottom: 32px; }
.shell-style .form-section-title { margin: 64px 0 16px; }             /* <h2 class="h4 form-section-title"> */
.shell-style .form-section-title:first-child { margin-top: 0; }
.form-actions { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 64px; padding-top: 32px; border-top: 1px solid #ced4da; }
.shell-style .nav-wizard, .shell-style .nav-wizard .menu-items-column { height: auto; }
.shell-style .form-control, .shell-style .custom-select { border-color: #637381; }   /* bordure Secondary (Zeroheight) */
.shell-style .custom-control-input.is-invalid ~ .custom-control-label { color: #212529; }   /* libellés radio/cases : pas de rouge en erreur */
/* Tablette : bouton des étapes dans une gouttière de 40 px ; panneau à gauche de 320 px */
@media (max-width: 991.98px) {
  .layout { grid-template-columns: minmax(0, 712px); padding: 32px 32px 64px; }
  .layout-side { display: none; }
  .shell-style .layout-main { padding-top: 0; display: grid; grid-template-columns: 40px minmax(0, 1fr); column-gap: 32px; align-content: start; }
  .layout-main > * { grid-column: 2; }
  .shell-style .layout-main > .steps-toggle { display: inline-flex; grid-column: 1; grid-row: 1; align-self: start; }
}
/* Mobile : marges de 16 px, bouton au-dessus du titre, titre en 20/28, panneau plein écran */
@media (max-width: 575.98px) {
  .layout { display: block; padding: 32px 16px 64px; }
  .shell-style .layout-main { display: block; }
  .shell-style .layout-main > .steps-toggle { display: inline-flex; margin-bottom: 32px; }
  .step-title { font-size: 20px; line-height: 28px; }
}
```

Structure de la colonne du formulaire : `h1.h3.step-title` → `p.font-size-sm-interface.text-secondary.mb-4` (champs obligatoires) → `p.mb-5` (introduction) → messages → champs → `.form-actions`. Le bouton des étapes (tablette, mobile) : `<button class="btn btn-secondary btn-squared btn-icon steps-toggle" data-toggle="modal" data-target="#modal-etapes" aria-label="Voir les étapes (étape 2 sur 5 : …)"><span class="icon icon-menu" aria-hidden="true"></span></button>`.

Pièges rencontrés en appliquant le gabarit :
- **La liste des étapes s'étire à toute la hauteur** (`height: 100%` sur `.nav-menu-items` et `.menu-items-column`) : sa bordure descend jusqu'en bas de la page et repousse l'Encadré hors de l'écran, y compris dans le panneau. D'où `height: auto` ci-dessus.
- **`.shell-style main { display: block }`** (réinitialisation de la boîte à outils) bat une classe seule sur `<main>` : préfixer par `.shell-style` toute règle qui change le `display` de `main`. Ne pas utiliser `display: contents` sur `<main>`, qui peut retirer le repère « main » des technologies d'assistance.
- **Encadré à deux endroits** : déplacer le même nœud (pas de copie, pour garder des `id` uniques) entre la colonne de gauche et le panneau avec `matchMedia("(min-width: 992px)")`.
- **En-tête du panneau** : fond `#f8f9fa`, hauteur 56 px, seulement la fermeture, à gauche. Le `.close` de la boîte à outils est positionné à droite : `position: static; order: -1; margin: 0`. Garder un titre `sr-only` relié par `aria-labelledby`.

## 5. Défauts des exemples officiels

Corrigés dans les fichiers (une note en tête de chaque fichier indique la correction) — à signaler à l'équipe UX pour la documentation Zeroheight :

| Composante | Défaut dans Zeroheight |
|---|---|
| Accordéon | En-têtes désactivés : `<span>` fermés par `</a>`. |
| Champ de texte | État « Invalide » sans `<label>` ouvrant ; bouton « Vider » sans `type="button"` (soumet le formulaire) ; `<span>` d'icône non fermé ; balise `<script src="index.js">` non fermée qui avale le reste de la page. |
| Encadré | `</p>` orphelin. |
| Liste de liens | Titres de démo `<h3>…</h4>`. |
| Fil d'Ariane | `aria-curent` (faute de frappe) au lieu de `aria-current` : la page courante n'était pas annoncée. |
| Étapes | Texte « (voir doc accessibilité zeroHeight) » dans les libellés lus par les lecteurs d'écran. |
| Barre de navigation service numérique | `aria-label="Aria label"` et `data-toggle="dropdown"` sans menu sur « Quitter ». |
| Bouton segmenté, Toast | `aria-label="Aria label"` générique. |
| Modale | `aria-label="Close"` en anglais. |
| Barres de navigation interne et principale | 33 boutons sans `type`. |

Non corrigés (choix de conception à faire selon le contexte) : groupes radio et cases à cocher nommés par un `<label>` non relié (voir § 4) ; `role="alert"` sur tous les messages ciblés (voir § 4).

## 6. Index des composantes

Classes clés et attributs extraits automatiquement des fichiers d'exemple (classes utilitaires et d'icônes omises). Ouvrir le fichier pour les variantes complètes.

### Navigation

| Composante | Fichier | Classes clés | ARIA dans l’exemple | Comportement JS |
|---|---|---|---|---|
| Fil d'Ariane | `composantes/fil-d-ariane.html` | `active`, `breadcrumb`, `breadcrumb-container`, `breadcrumb-item` | aria-curent, aria-current, aria-label, role="navigation" | — |
| Pagination | `composantes/pagination.html` | `active`, `disabled`, `no-link`, `page-item`, `page-link`, `pagination`, `pagination-sm` | aria-disabled, aria-hidden, aria-label | — |
| Onglet | `composantes/onglet.html` | `active`, `disabled`, `nav`, `nav-item`, `nav-link`, `nav-tabs`, `nav-tabs-lg`, `nav-tabs-sm`, `show` | role="presentation", role="tab", role="tablist" | `data-toggle="tab"` |
| Barre de navigation interne | `composantes/barre-de-navigation-interne.html` | `active`, `btn`, `btn-hide-label-md`, `btn-hide-label-sm`, `btn-label`, `main-navbar`, `menu-item`, `menu-item-label`, `menu-items`, `menu-items-column`, `menu-items-labeled-bar`, `nav-menu-items` | aria-controls, aria-expanded, aria-haspopup, aria-hidden, aria-label, role="navigation" | — |
| Étapes | `composantes/etapes.html` | `active`, `circle`, `disabled`, `menu-item`, `menu-item-label`, `menu-items`, `menu-items-column`, `nav-menu-items`, `nav-wizard`, `sub-menu-item`, `sub-menu-item-label`, `sub-menu-items` | aria-current, aria-disabled, aria-hidden, aria-label | — |
| Barre de navigation service numérique | `composantes/barre-de-navigation-service-numerique.html` | `btn`, `btn-hide-label-md`, `btn-icon-right`, `btn-label`, `btn-squared`, `btn-tertiary`, `main-navbar`, `main-navbar-service`, `navbar`, `navbar-brand`, `navbar-expand`, `navbar-light` | aria-hidden, aria-label, role="navigation" | — |
| Pied de page | `composantes/pied-de-page.html` | `btn`, `btn-lang`, `collapse`, `column-count-md-4`, `footer`, `footer-last`, `footer-logo`, `footer-sub`, `link-page-top`, `list-heading`, `list-inline`, `list-inline-dot` | aria-controls, aria-expanded, aria-hidden, role="button" | `data-toggle="collapse"` |
| Barre de navigation latérale | `composantes/barre-de-navigation-laterale.html` | `active`, `disabled`, `menu-item`, `menu-item-label`, `menu-item-separator`, `menu-items`, `menu-items-column`, `menu-items-icon-bar`, `menu-items-labeled-bar`, `menu-items-right`, `nav-menu-items` | aria-hidden, aria-label, role="navigation" | — |
| Liste de liens | `composantes/liste-de-liens.html` | `list-group`, `list-group-allow-ext-icon`, `list-group-icon`, `list-group-item`, `list-group-item-action`, `list-group-item-label`, `list-group-lg`, `list-group-xl` | aria-hidden | — |
| Barre de navigation principale | `composantes/barre-de-navigation-principale.html` | `btn`, `btn-hide-label-md`, `btn-hide-label-sm`, `btn-label`, `btn-lang`, `btn-login`, `btn-main-menu-toggle`, `btn-primary`, `btn-search-submit`, `btn-squared`, `btn-tertiary`, `form-control` | aria-controls, aria-expanded, aria-haspopup, aria-hidden, aria-label, role="icon", role="navigation" | — |
| Hyperlien | `composantes/hyperlien.html` | `is-external-link`, `link-has-icon`, `link-sm`, `link-xs` | aria-hidden | — |

### Actions

| Composante | Fichier | Classes clés | ARIA dans l’exemple | Comportement JS |
|---|---|---|---|---|
| Interrupteur | `composantes/interrupteur.html` | `custom-control`, `custom-control-input`, `custom-control-label`, `custom-switch`, `form-group` | — | — |
| Bouton segmenté | `composantes/bouton-segmente.html` | `active`, `btn`, `btn-group`, `btn-group-lg`, `btn-group-sm`, `btn-icon`, `btn-label` | aria-hidden, aria-label, role="group" | — |
| Menu déroulant | `composantes/menu-deroulant.html` | `custom-checkbox`, `custom-control`, `custom-control-input`, `custom-control-label`, `custom-radio`, `custom-switch`, `dropdown-divider`, `dropdown-header`, `dropdown-item`, `dropdown-item-content`, `dropdown-item-danger`, `dropdown-item-description` | aria-hidden, aria-labelledby | — |
| Filtre | `composantes/filtre.html` | `active`, `chip`, `chip-sm`, `dropdown`, `dropdown-item`, `dropdown-menu`, `dropdown-toggle` | aria-expanded, aria-haspopup, aria-hidden, aria-labelledby | `data-toggle="dropdown"` |
| Bouton | `composantes/bouton.html` | `btn`, `btn-icon`, `btn-icon-left`, `btn-icon-right`, `btn-label`, `btn-link`, `btn-primary`, `btn-reversed`, `btn-secondary`, `btn-sm`, `btn-squared`, `btn-tertiary` | aria-hidden, role="status" | `data-target`, `data-toggle="modal"` |

### Rétroaction

| Composante | Fichier | Classes clés | ARIA dans l’exemple | Comportement JS |
|---|---|---|---|---|
| Message important | `composantes/message-important.html` | `btn`, `btn-primary`, `btn-secondary`, `btn-squared`, `buttons-wrapper`, `buttons-wrapper-center`, `empty-state` | aria-hidden | — |
| Message global | `composantes/message-global.html` | `alert`, `alert-dismissible`, `close`, `fade`, `message-bar`, `message-bar-container`, `message-bar-danger`, `message-bar-heading`, `message-bar-icon-container`, `message-bar-info`, `message-bar-link`, `message-bar-warning` | aria-hidden, aria-label | `data-dismiss="alert"` |
| Chargement | `composantes/chargement.html` | `spinner-border`, `spinner-container`, `spinner-text` | aria-busy, role="status" | — |
| Étiquette | `composantes/etiquette.html` | `badge`, `badge-danger-light`, `badge-icon-left`, `badge-info-light`, `badge-label`, `badge-success-light`, `badge-warning-light` | — | — |
| Badge | `composantes/badge.html` | `badge`, `badge-danger`, `badge-info`, `badge-light`, `badge-notification-dot`, `badge-notification-reversed`, `badge-notification-top-right`, `badge-pill`, `badge-success`, `badge-warning` | aria-hidden, aria-label | — |
| Toast | `composantes/toast.html` | `btn`, `btn-icon`, `btn-label`, `btn-swap-label-sm`, `show`, `toast`, `toast-action`, `toast-body`, `toast-danger`, `toast-icon`, `toast-info`, `toast-success` | aria-atomic, aria-hidden, aria-label, aria-live, role="alert" | `data-dismiss="toast"`, `data-toggle="dropdown"` |
| Message ciblé | `composantes/message-cible.html` | `alert`, `alert-content`, `alert-danger`, `alert-heading`, `alert-icon-container`, `alert-info`, `alert-link`, `alert-success`, `alert-warning`, `alert-with-icon` | aria-hidden, role="alert" | — |
| Indicateur de progrès | `composantes/indicateur-de-progres.html` | `progress`, `progress-bar`, `progress-circle`, `progress-container`, `progress-info`, `progress-info-label`, `progress-left`, `progress-lg`, `progress-md`, `progress-right`, `progress-sm`, `progress-value` | aria-valuemax, aria-valuemin, aria-valuenow, role="progessbar", role="progressbar" | — |

### Structure et contenu

| Composante | Fichier | Classes clés | ARIA dans l’exemple | Comportement JS |
|---|---|---|---|---|
| Résumé d'objet | — | Pas d’exemple de code dans Zeroheight : composer avec les classes des listes et du texte d’interface | — | — |
| Tuile | `composantes/tuile.html` | `card`, `card-body`, `card-body-wrapper`, `card-fw`, `card-icon`, `card-icon-top`, `card-img-bg`, `card-img-top`, `card-text-interface`, `card-title`, `card-type`, `cards` | aria-hidden | — |
| Listes d'objets utilitaires | `composantes/listes-d-objets-utilitaires.html` | `badge`, `badge-success-light`, `btn`, `btn-icon`, `btn-primary`, `btn-reversed`, `dropdown`, `dropdown-item`, `dropdown-menu`, `dropdown-menu-right`, `list-group`, `list-group-complex` | aria-expanded, aria-haspopup, aria-hidden, aria-label, aria-labelledby, role="list", role="listitem" | `data-toggle="dropdown"` |
| Liste de contenu | `composantes/liste-de-contenu.html` | `is-external-link`, `link-has-icon`, `link-icon-label`, `link-label`, `list`, `list-item`, `list-item-action`, `list-item-content`, `list-item-icon`, `list-item-icon-action`, `list-item-icon-content`, `list-item-icon-label` | aria-hidden | — |
| En-tête de système | `composantes/en-tete-de-systeme.html` | `badge`, `breadcrumb`, `breadcrumb-container`, `breadcrumb-item`, `btn`, `btn-backlink`, `btn-icon`, `btn-primary`, `btn-secondary`, `btn-sem-order`, `btn-squared`, `btn-tertiary` | aria-expanded, aria-haspopup, aria-hidden, aria-label, aria-labelledby, role="navigation" | `data-toggle="dropdown"` |
| Tableau | `composantes/tableau.html` | `table`, `table-hover`, `table-responsive` | — | — |
| Encadré | `composantes/encadre.html` | `btn`, `btn-primary`, `btn-secondary`, `btn-squared`, `btn-wrapper`, `encart`, `encart-body`, `encart-light`, `encart-title`, `list`, `list-item-icon`, `list-item-icon-content` | aria-hidden | — |
| En-tête informationnelle | `composantes/en-tete-informationnelle.html` | `brand-border-bottom`, `document-heading`, `document-heading-background`, `document-heading-content`, `document-heading-content-wrapper`, `document-heading-fullwidth`, `document-heading-header`, `document-heading-image-container`, `document-heading-left-notch`, `document-heading-subtitle`, `document-heading-wrapper` | — | — |
| Accordéon | `composantes/accordeon.html` | `accordeon-framed`, `accordeon-listed`, `accordeon-listed-lg`, `accordeon-listed-sm`, `collapse`, `collapsible-block`, `collapsible-header`, `collapsible-item`, `collapsible-subtitle`, `collapsible-title`, `disabled` | aria-controls, aria-expanded, aria-labelledby, aria-multiselectable, role="tab", role="tablist", role="tabpanel" | `data-target`, `data-toggle="collapse"` |
| Avatar | `composantes/avatar.html` | `img-fluid`, `media-avatar`, `media-profile-color-1`, `media-profile-color-10`, `media-profile-color-2`, `media-profile-color-3`, `media-profile-color-4`, `media-profile-color-5`, `media-profile-color-6`, `media-profile-color-7`, `media-profile-color-8`, `media-profile-color-9` | — | — |

### Média

| Composante | Fichier | Classes clés | ARIA dans l’exemple | Comportement JS |
|---|---|---|---|---|
| Image | `composantes/image.html` | `copyright-text`, `figure`, `figure-caption`, `img-container`, `img-copyright`, `img-fluid` | aria-hidden | — |
| Vidéo | `composantes/video.html` | `embed-responsive`, `embed-responsive-16by9`, `embed-responsive-item` | — | — |

### Entrée de données

| Composante | Fichier | Classes clés | ARIA dans l’exemple | Comportement JS |
|---|---|---|---|---|
| Zone de texte | `composantes/zone-de-texte.html` | `form-control`, `form-group`, `form-group-required`, `form-text`, `invalid-feedback`, `is-invalid` | aria-describedby | — |
| Champ de texte | `composantes/champ-de-texte.html` | `btn-clear`, `form-control`, `form-group`, `form-text`, `has-clear`, `input-group-icon`, `invalid-feedback`, `is-invalid`, `required` | aria-describedby, aria-hidden | — |
| Case à cocher | `composantes/case-a-cocher.html` | `card-title`, `custom-checkbox`, `custom-control`, `custom-control-card`, `custom-control-input`, `custom-control-label`, `form-group` | — | — |
| Bouton radio | `composantes/bouton-radio.html` | `card-title`, `custom-control`, `custom-control-card`, `custom-control-input`, `custom-control-label`, `custom-radio`, `form-group`, `required` | — | — |
| Sélecteur | `composantes/selecteur.html` | `custom-select`, `form-group`, `form-text`, `invalid-feedback`, `is-invalid` | aria-describedby | — |
| Fichier | `composantes/fichier.html` | `btn`, `btn-icon`, `btn-primary`, `btn-reversed`, `btn-secondary`, `btn-squared`, `dropdown`, `dropdown-item`, `dropdown-menu`, `dropdown-menu-right`, `file-drop-container-v2`, `file-selector-button` | aria-describedby, aria-expanded, aria-haspopup, aria-hidden, aria-label, aria-labelledby | `data-toggle="dropdown"` |
| Champ de recherche | `composantes/champ-de-recherche.html` | `form-control`, `form-group`, `form-group-lg`, `input-group-icon`, `input-group-icon-left`, `input-rounded` | aria-hidden, aria-label | — |
| Escaladeur | `composantes/escaladeur.html` | `btn`, `btn-group`, `btn-group-stepper`, `btn-icon`, `form-control`, `input-btn-group` | aria-hidden, aria-label, role="group" | — |
| Gestion des erreurs | `composantes/gestion-des-erreurs.html` | `hint` | aria-describedby, aria-invalid | — |

### Superposition

| Composante | Fichier | Classes clés | ARIA dans l’exemple | Comportement JS |
|---|---|---|---|---|
| Message flottant | `composantes/message-flottant.html` | `popover-wrapper` | aria-hidden | `data-toggle="popover"` |
| Modale | `composantes/modale.html` | `btn`, `btn-close`, `btn-link`, `btn-primary`, `close`, `modal`, `modal-body`, `modal-content`, `modal-dialog`, `modal-footer`, `modal-footer-order`, `modal-header` | aria-hidden, aria-label, aria-labelledby, role="dialog", role="document" | `data-dismiss="modal"` |
| Info-bulle | `composantes/info-bulle.html` | `btn`, `btn-secondary`, `btn-squared` | — | `data-toggle="tooltip"` |


## 7. Vérifier le rendu

Après avoir produit une page, l'ouvrir dans un navigateur (ou en capture avec Chrome sans interface) et comparer avec l'exemple officiel de chaque composante utilisée. Signes d'un problème de balisage plutôt que de CSS : composante sans style (classe manquante ou `body` sans `.shell-style`), icône invisible (nom absent de `icones.txt`), comportement inerte (jQuery/Bootstrap absents ou info-bulles non initialisées). Vérifier aussi le rendu à 320 px de large.
