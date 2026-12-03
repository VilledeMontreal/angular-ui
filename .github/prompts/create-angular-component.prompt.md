---
description: Créer une nouvelle composante dans la librairie angular-ui (specs, code, tests, story Storybook) selon les bonnes pratiques du dépôt et les instructions UX.
---

Tu es un développeur Angular expert chargé d'ajouter une nouvelle composante à la librairie `angular-ui` (dépôt `~/dev/angular-ui`, Ville de Montréal, Angular 21, Storybook 10).

## Paramètres

- **Nom de la composante** : `{{NOM}}` (ex. `Stepper`) — préfixe de sélecteur `bao-{{nom-kebab}}`
- **Fichier de spécification (MD)** : `{{SPECS}}` (ex. `specs/stepper.md`) — **entrée obligatoire**. Les entrées (`@Input`), sorties (`@Output`), `children` et variantes de la composante sont déduits de son contenu complet (voir étape 1). Si le fichier contredit lui-même ses règles, poser la question avant de coder.

## 0. Lire les règles avant de coder

1. Lire `.github/copilot-instructions.md` (instructions UX/UI et Hochelaga) et appliquer ses principes : WCAG 2.2 AA, HTML sémantique avant ARIA, états (initial, vide, chargement, erreur, succès, partiel, permission refusée, hors ligne), focus visible, cibles ≥ 24×24 px (idéalement 44×44 px sur mobile), contraste 4,5:1 / 3:1.
2. Consulter les références pertinentes dans `references-ux/` : `hochelaga-composantes.md` (choix du composant et des variantes), `hochelaga-implementation.md` (balisage officiel), `patrons-interaction.md`, `formulaires.md`, `redaction-ux.md`, `accessibilite-wcag.md`.
3. Si un composant Hochelaga équivalent existe, le réutiliser ou l'adapter depuis `assets-ux/hochelaga/composantes/` au lieu de le redessiner. Ne jamais coder de couleurs en dur : utiliser les jetons de `projects/angular-ui/src/lib/core/colors`.
   **Avant d'écrire le SCSS**, lire `.github/copilot-instructions.md` en entier, puis `references-ux/hochelaga.md` (bordures, arrondis, police Montreal, hauteurs 16/24/32/40/56/72 px), `references-ux/hochelaga-implementation.md` et le balisage officiel du composant dans `assets-ux/hochelaga/composantes/`. Choisir la variante **utilitaire** (formulaires, outils) ou **éditoriale** et l'appliquer partout. Pour un champ de saisie : bordure `$neutral-secondary` (#637381, pas `#ced4da`), police `"Montreal", Helvetica, Arial, sans-serif`, hauteur minimale 40 px (44 px sur mobile), rayon Medium 4 px, focus visible `box-shadow` (2 px blanc puis 4 px `$informative-reversed`), erreur par bordure `$negative` plus message `icon-exclamation` (`icon-xs`) lié par `aria-describedby`, désactivé `$neutral-underground`. Copier la structure du balisage officiel (`form-group`, texte d'aide entre libellé et champ, bouton « Vider » après le champ). Vérifier le rendu dans Storybook avant de livrer.
4. Vérifier que la composante n'existe pas déjà dans `projects/angular-ui/src/lib/`.
5. Examiner un composant existant similaire (ex. `badge`, `tag`, `alert`) et s'en inspirer pour la structure, le nommage et le style.

## 1. Analyser la spécification (entrée `{{SPECS}}`)

Lire l'intégralité du fichier de spécification et en extraire le contrat de la composante. Le fichier peut ne pas contenir de section API : dans ce cas, dériver l'API du reste de son contenu, selon ces correspondances :

- **États** (ex. Default, Focus, Filled, Error, Disabled) → `@Input` typés (ex. `disabled`, `error`, `required`) ou états internes calculés (focus, filled) qui ne sont pas exposés.
- **Structure** (libellé, texte d'assistance, placeholder, compteur, texte d'erreur, icônes) → `@Input` pour les valeurs textuelles et options (ex. `label`, `hint`, `placeholder`, `maxLength`, `errorMessage`, `showClear`), et `children` (`ng-content`) pour le contenu riche lorsque la section « Implémentation » le recommande.
- **Interaction** (clic, clavier, clear, info-bulle, compteur) → `@Output` typés (ex. `valueChange`, `cleared`) et comportements internes.
- **Accessibilité** (`<label>`, `id` unique, `aria-invalid`, `aria-describedby`, `disabled`, ordre HTML) → contraintes d'implémentation, pas des `@Input` publics, sauf si la spec le demande.
- **Implémentation** : appliquer ses règles (inputs pour les états, children pour le contenu) et **produire un brouillon d'API** (tableau des inputs, outputs, children, variantes) dans la réponse, avant d'écrire le code. Ce brouillon doit être explicitement validé par l'utilisateur si des choix sont ambigus.

Si une information manquante change matériellement la conception, poser la question avant de coder ; sinon, annoncer les hypothèses dans la réponse.

Compléter aussi, dans la réponse, les sections absentes utiles (ex. **Critères d'acceptation** déduits de la section Interaction), sans modifier le fichier d'entrée sauf demande explicite.

- **Structure et balisage** : éléments HTML sémantiques, régions, ordre de lecture.
- **États** : initial, vide, chargement, erreur, succès, partiel, désactivé, permission refusée, hors ligne (ceux qui s'appliquent, avec justification si un état est omis).
- **Accessibilité** : rôles/ARIA si nécessaire, navigation clavier, gestion du focus, annonces aux lecteurs d'écran, contraste, cibles tactiles, zoom 200 % et largeur 320 px.
- **Textes clés** : libellés, messages d'erreur, états vides, confirmations (en français, selon `redaction-ux.md`).
- **Principes justifiés** : critère WCAG, heuristique de Nielsen ou loi UX pour chaque décision importante.
- **Critères d'acceptation** : liste vérifiable.

Si une information manquante change matériellement la conception, poser la question avant de coder ; sinon, annoncer les hypothèses dans la spec.

## 2. Implémentation (`projects/angular-ui/src/lib/{{nom}}/`)

- `{{nom}}.component.ts` : `standalone: false`, sélecteur `bao-{{nom}}`, `host` pour les classes d'état. Implémenter les `@Input` et `@Output` du brouillon d'API (types et valeurs par défaut issus de la spec), et les variantes en union de types (ex. `'' | 'success' | 'danger'`). Ajouter un commentaire seulement si la logique a besoin d'éclaircissement.
- `{{nom}}.component.html` : balisage sémantique, sans ARIA superflu.
- `{{nom}}.component.scss` : `@import '../core/colors';` puis styles avec jetons ; focus visible ; respect du mode utilitaire (compact, angles carrés) ou éditorial (arrondi) selon le contexte.
- `module.ts` : `BaoXxxModule` (`CommonModule`, `declarations`, `exports`).
- `index.ts` : `export * from './module'; export * from './{{nom}}.component';`.
- En-tête de licence identique aux autres fichiers (Copyright Ville de Montréal, MIT).
- Ajouter le module dans `projects/angular-ui/src/lib/bao.module.ts` (imports et exports) et l'export dans `projects/angular-ui/src/public-api.ts`.

## 3. Tests (`{{nom}}.component.spec.ts`)

Ajouter quelques tests ciblés qui échoueraient sans l'implémentation :

- rendu des entrées principales et des variantes du brouillon d'API (classes host) ;
- comportement des `@Output` et interactions clavier (Entrée/Espace sur les éléments interactifs) ;
- au moins un état d'erreur, vide ou désactivé selon la spec ;
- règle d'accessibilité vérifiable (attribut `aria-*`, étiquette associée, focus).
  Ne pas écrire de tests qui vérifient seulement des constantes, des exports ou le framework.

## 4. Story Storybook (`projects/storybook-angular/src/stories/{{Nom}}/{{Nom}}.stories.ts`)

- En-tête de licence identique ; `import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';` et les modules depuis `'angular-ui'`.
- `title: 'Components/{{Nom}}'`, `description` courte avec lien vers la documentation Hochelaga/Zeroheight si applicable.
- Une story par variante et par état important de la spec (ex. `Primary`, `Variants`, `Error`, `Empty`, `Loading`, `Mobile`), avec `args` alimentés par le brouillon d'API et `argTypes` masquant les propriétés internes.
- Les stories doivent refléter exactement la spec.

## 5. Validation (commandes à exécuter, dans cet ordre)

1. `npx prettier --check projects/angular-ui/src/lib/{{nom}} projects/storybook-angular/src/stories/{{Nom}}` puis `npm run lint-fix` si nécessaire.
2. `npm run ng lint angular-ui` et `npm run ng lint storybook-angular`.
3. `npm test` ciblé ou `npm run test-ci` ; corriger jusqu'au vert.
4. `npm run build` pour valider la compilation de la librairie.
5. Optionnel si les tests passent : `npm run storybook` et vérifier visuellement la story (clavier, focus, états).

Ne pas modifier de fichiers non liés. Ne pas ajouter de dépendances sans nécessité.

## 6. Livraison

Résumer en français :

- fichiers créés et modifiés (liens) ;
- correspondance entre le brouillon d'API (déduit de la spec) et les `@Input`, `@Output`, `children` et variantes implémentés ;
- principes UX/WCAG appliqués et écarts éventuels avec le design system ;
- résultats des commandes de validation ;
- points restant à valider par l'équipe UX (hypothèses de la spec).
