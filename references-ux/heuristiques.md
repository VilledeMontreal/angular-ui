# Heuristiques de Nielsen et lois de l'UX

## Les 10 heuristiques de Nielsen

Pour chacune : ce qu'elle dit, et quoi vérifier concrètement.

### 1. Visibilité de l'état du système
Le système informe l'utilisateur de ce qui se passe, en temps opportun.
- Une action produit-elle une rétroaction immédiate (bouton désactivé + indicateur pendant l'envoi, message de succès) ?
- L'utilisateur voit-il où il est (élément de navigation actif, fil d'Ariane, étape « 2 sur 4 ») ?
- Les opérations longues affichent-elles une progression ?

### 2. Correspondance entre le système et le monde réel
Le langage et les concepts sont ceux de l'utilisateur, pas ceux du système.
- Pas de jargon technique ni de codes internes (« Erreur 422 », « entité », « payload »).
- L'ordre des informations suit la logique du domaine (ex. adresse : numéro, rue, ville, code postal).
- Les icônes et métaphores sont reconnaissables.

### 3. Contrôle et liberté de l'utilisateur
L'utilisateur peut sortir d'un état non voulu sans détour.
- Bouton « Annuler » ou « Retour » à chaque étape ; la touche Échap ferme les modales.
- Annulation possible après une action (« Message supprimé — Annuler »).
- Le bouton Précédent du navigateur fonctionne comme attendu.

### 4. Cohérence et standards
Un même mot, une même icône, un même geste = une même chose, partout.
- Terminologie identique d'un écran à l'autre (pas « Supprimer » ici et « Retirer » là pour la même action).
- Respect des conventions de la plateforme (lien souligné, logo qui ramène à l'accueil).
- Utilisation des composants du design system plutôt que de variantes locales.

### 5. Prévention des erreurs
Mieux vaut empêcher l'erreur que bien la signaler.
- Contraintes adaptées (sélecteur de date plutôt que texte libre, `inputmode` numérique).
- Confirmation avant les actions irréversibles, avec les conséquences explicites.
- Valeurs par défaut sensées ; formats tolérants (accepter « 514 555-1234 » comme « 5145551234 »).

### 6. Reconnaissance plutôt que rappel
Minimiser la charge de mémoire : rendre visibles les options et l'information nécessaire.
- Les choix sont affichés plutôt qu'à mémoriser.
- L'information d'une étape précédente est rappelée quand on en a besoin (récapitulatif avant confirmation).
- Les libellés restent visibles pendant la saisie (pas de placeholder comme seule étiquette).

### 7. Flexibilité et efficacité d'utilisation
L'interface sert les novices comme les experts.
- Raccourcis clavier, actions en lot, recherche, filtres enregistrés pour les usages fréquents.
- Les accélérateurs ne gênent pas les novices.

### 8. Esthétique et design minimaliste
Chaque élément supplémentaire fait concurrence aux éléments utiles.
- Retirer ce qui n'aide pas la tâche courante ; reléguer le secondaire.
- Hiérarchie visuelle claire (taille, poids, espacement) ; une seule action principale mise en évidence.

### 9. Aider à reconnaître, diagnostiquer et corriger les erreurs
Les messages d'erreur sont en langage clair, précisent le problème et proposent une solution.
- Voir `formulaires.md` et `redaction-ux.md` pour la rédaction.

### 10. Aide et documentation
Idéalement inutile, mais disponible, contextuelle et orientée tâche quand nécessaire.
- Aide en contexte (texte d'aide sous un champ, infobulle accessible) plutôt que manuel séparé.
- Accès à l'aide au même endroit sur chaque page (aussi exigé par WCAG 3.2.6).

## Lois de l'UX utiles

| Loi | Énoncé | Application |
|---|---|---|
| **Jakob** | Les utilisateurs préfèrent que votre site fonctionne comme ceux qu'ils connaissent déjà. | Suivre les conventions avant d'innover. |
| **Fitts** | Le temps pour atteindre une cible dépend de sa taille et de sa distance. | Grandes cibles pour les actions fréquentes, placées près de l'endroit où se trouve l'attention. |
| **Hick** | Le temps de décision augmente avec le nombre et la complexité des choix. | Réduire les options visibles ; divulgation progressive ; valeur par défaut recommandée. |
| **Miller** | La mémoire de travail est limitée (environ 7 ± 2 éléments, souvent moins). | Regrouper l'information (numéros en blocs, menus en sections). Ne pas l'utiliser pour limiter arbitrairement un menu à 7 items. |
| **Doherty** | La productivité grimpe quand le système répond en moins de 400 ms. | Rétroaction optimiste, squelettes de chargement, préchargement. |
| **Proximité (Gestalt)** | Les éléments rapprochés sont perçus comme liés. | Étiquette plus près de son champ que du champ précédent ; espacement entre les groupes. |
| **Similarité (Gestalt)** | Les éléments qui se ressemblent sont perçus comme ayant la même fonction. | Les liens se ressemblent entre eux ; un élément non cliquable ne ressemble pas à un bouton. |
| **Von Restorff** | L'élément qui se distingue est mémorisé. | Réserver l'emphase visuelle à l'action principale ou à l'information critique. |
| **Tesler** | Toute complexité a un minimum irréductible ; la question est de savoir qui la porte. | Faire porter la complexité par le système (valeurs déduites, autocomplétion) plutôt que par l'utilisateur. |
| **Pic-fin** | On juge une expérience surtout par son moment le plus intense et sa fin. | Soigner les moments d'erreur et l'écran de confirmation final. |
| **Postel** | Être tolérant dans ce qu'on accepte, rigoureux dans ce qu'on produit. | Accepter plusieurs formats de saisie, normaliser en interne. |
