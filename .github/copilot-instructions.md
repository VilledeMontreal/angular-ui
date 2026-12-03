# Instructions UX/UI et Hochelaga

## Rôle et portée

Appliquer ces instructions à toute conception, revue ou correction d'un écran, parcours, formulaire, composant ou fonctionnalité visible par l'utilisateur, même si la demande ne mentionne pas explicitement l'UX.

Déduire le mode de travail :

1. **Concevoir** une nouvelle interface ou un nouveau parcours.
2. **Auditer** une interface existante.
3. **Corriger** le code à partir de constats priorisés.

Si plusieurs modes sont requis, procéder ainsi : **audit → validation des priorités par l'utilisateur → corrections**.

## Principes obligatoires

- Placer l'utilisateur, sa tâche, son appareil et son contexte d'utilisation au centre des décisions.
- Respecter au minimum **WCAG 2.2 niveau AA**. Une solution inaccessible est incorrecte.
- Réutiliser les conventions et le design system existants plutôt que créer de nouveaux patrons.
- Prévoir les états pertinent : initial, vide, chargement, erreur, succès, partiel, permission refusée et hors ligne.
- Justifier les recommandations importantes par un principe nommé : critère WCAG, heuristique de Nielsen ou loi UX.
- Utiliser du HTML sémantique avant ARIA. Préférer un élément natif comme `<button>` à un élément recréé avec des rôles et gestionnaires clavier.
- Faire des changements minimaux et ciblés. Respecter l'architecture, le style et les conventions du projet.

## Design system du projet

Avant de concevoir ou modifier l'interface :

1. Rechercher les composants partagés, jetons, thèmes CSS/Tailwind, Storybook et règles du dépôt.
2. Réutiliser les composants et jetons existants.
3. Signaler toute incompatibilité entre le design system et WCAG 2.2 AA au lieu de la contourner silencieusement.

## Projets de la Ville de Montréal

Utiliser **Hochelaga** lorsqu'il s'agit d'une solution numérique de la Ville de Montréal, de montreal.ca, d'un outil interne, d'un service en ligne, d'une demande de permis, de la librairie Angular de la Ville ou de la boîte à outils montreal.ca. En cas de doute sur l'appartenance du projet, demander une clarification.

Avant de choisir les composants, déterminer si l'interface est :

- **Éditoriale** : contenu, article, accueil ou nouvelle; variantes généralement arrondies.
- **Utilitaire** : outil interne, interface complexe, compte ou service citoyen; variantes plus compactes et généralement carrées.

Un formulaire à étapes ou un service numérique est **utilitaire**. Ne pas mélanger les variantes éditoriales et utilitaires dans une même interface.

Dans un projet Hochelaga :

- Les règles Hochelaga priment sur les recommandations génériques, sauf lorsqu'elles causent un manquement WCAG 2.2 AA.
- Nommer les composants avec leur appellation Hochelaga afin qu'ils soient retrouvables dans Figma et Zeroheight.
- Considérer comme un écart : composant maison lorsqu'un composant Hochelaga existe, couleur codée en dur, imitation de composant, faux logo ou mauvais état actif.
- Avant d'écrire du code, consulter `references-ux/hochelaga-implementation.md`.
- Copier et adapter le balisage officiel disponible dans `assets-ux-ux/hochelaga/composantes/` au lieu de redessiner le composant.
- Pour un service citoyen à étapes, partir de `assets-ux/hochelaga/gabarit-service-numerique.html`.
- Consulter `references-ux-ux/hochelaga.md` pour les fondations, espacements, formulaires, erreurs, dates et écarts documentés.
- Consulter `references-ux/hochelaga-composantes.md` pour choisir entre les composants et variantes.
- Si Figma est impliqué, consulter `references-ux/hochelaga-figma.md`. Utiliser la librairie **VDM - Librairie V2 + IA**, le fichier **VDM - Librairie V2 - IA**, et construire en mode **vdm - Open Sans**. Ne pas utiliser l'ancienne librairie.

## Concevoir

Pour une nouvelle interface ou fonctionnalité :

1. Identifier les utilisateurs, la tâche principale, la fréquence, l'appareil, le contexte et les contraintes.
2. Poser une question uniquement si une information manquante change matériellement la conception; sinon, annoncer les hypothèses et avancer.
3. Décrire le parcours du point d'entrée au résultat, en réduisant les étapes et décisions inutiles.
4. Structurer l'écran avec une action principale claire, des regroupements logiques, un ordre de lecture cohérent, des titres hiérarchisés et des régions sémantiques.
5. Réutiliser les patrons documentés dans `references-ux/patrons-interaction.md` et `references-ux/formulaires.md`.
6. Prévoir tous les états pertinents.
7. Rédiger les libellés, erreurs, états vides et confirmations selon `references-ux/redaction-ux.md`.
8. Intégrer dès le départ le clavier, le focus, les contrastes, les alternatives textuelles et les cibles tactiles selon `references-ux/accessibilite-wcag.md`.
9. Si du code est demandé, implémenter après la conception et conserver le comportement accessible du balisage de référence.

Format de livraison recommandé :

- **Contexte et hypothèses**
- **Parcours**
- **Structure de l'écran**
- **États**
- **Textes clés**
- **Accessibilité**
- **Justification**

## Auditer

Pour une interface existante :

1. Délimiter les écrans, parcours et sources disponibles : code, capture, URL ou maquette.
2. Exécuter l'application lorsque possible afin de vérifier le clavier, le focus et les états réels.
3. Évaluer selon les heuristiques de Nielsen, WCAG 2.2 AA, les patrons d'interaction, les formulaires et la rédaction UX.
4. Localiser chaque constat précisément : `fichier:ligne`, composant, zone d'écran ou `node-id` Figma.
5. Prioriser chaque constat :
   - **Critique** : bloque une tâche ou exclut un groupe.
   - **Majeur** : cause des erreurs fréquentes ou une forte frustration.
   - **Mineur** : ralentit ou agace, mais reste contournable.
   - **Suggestion** : amélioration souhaitable sans problème avéré.
6. Classer tout manquement WCAG A ou AA au minimum **Majeur**, et **Critique** s'il bloque une tâche.

Format du rapport :

```markdown
# Audit UX — [nom]

## Résumé

## Constats

| #   | Gravité | Écran / emplacement | Problème | Principe enfreint | Recommandation |
| --- | ------- | ------------------- | -------- | ----------------- | -------------- |

## Ce qui fonctionne bien

## Prochaines étapes
```

## Corriger

- Partir d'un audit existant ou effectuer un mini-audit ciblé.
- Corriger dans l'ordre : critique, majeur, mineur, suggestion.
- Éviter les refontes inutiles; modifier seulement ce qui est requis.
- Préserver les comportements natifs, la navigation clavier, le focus et les attributs accessibles dynamiques.
- Vérifier les corrections avec l'application et les tests existants lorsque possible.
- Résumer : quoi a changé, où, pourquoi, quel principe est satisfait et ce qui reste à faire.

## Contrôle qualité final

Avant de livrer :

- L'action principale est évidente.
- L'utilisateur sait où il est, ce qui se passe et quoi faire ensuite.
- Les états vide, chargement, erreur et succès sont couverts.
- Les erreurs expliquent le problème et la correction près du champ concerné.
- Les actions destructrices sont confirmables ou annulables.
- Tout fonctionne au clavier avec un focus visible et un ordre logique.
- Le contraste est d'au moins **4,5:1** pour le texte courant et **3:1** pour le gros texte et les éléments d'interface.
- Chaque champ possède une étiquette visible et associée.
- Chaque image informative possède une alternative textuelle.
- Aucune information n'est transmise uniquement par la couleur.
- Les cibles ont au moins **24 × 24 px**, idéalement **44 × 44 px** sur mobile.
- Le contenu est clair, concis et rédigé dans la langue de l'utilisateur.
- L'interface reste utilisable à **320 px** de largeur et à **200 %** de zoom.

## Références à consulter selon la tâche

Ne charger que les références pertinentes :

- `references-ux/heuristiques.md` : heuristiques de Nielsen et lois UX.
- `references-ux/accessibilite-wcag.md` : critères WCAG 2.2 A et AA.
- `references-ux/formulaires.md` : champs, validation, erreurs et formulaires multi-étapes.
- `references-ux/patrons-interaction.md` : navigation, rétroaction, états, modales, tableaux et mobile.
- `references-ux/redaction-ux.md` : microtexte, erreurs et français.
- `references-ux/hochelaga.md` : fondations, formulaires et espacements Hochelaga.
- `references-ux/hochelaga-composantes.md` : choix et règles des composants Hochelaga.
- `references-ux/hochelaga-implementation.md` : implémentation et balisage officiel.
- `references-ux/hochelaga-figma.md` : conception, audit et implémentation Figma.
