# Patrons d'interaction

## Sommaire
1. Rétroaction et temps de réponse
2. États d'un écran
3. Navigation
4. Actions et boutons
5. Actions destructrices
6. Modales, panneaux et notifications
7. Listes, tableaux et recherche
8. Mobile et responsive

## 1. Rétroaction et temps de réponse
| Délai | Perception | Réponse appropriée |
|---|---|---|
| < 100 ms | Instantané | Aucun indicateur nécessaire |
| 100 ms – 1 s | Léger délai, le fil n'est pas rompu | Changement d'état du bouton ; éviter un indicateur qui clignote |
| 1 – 10 s | L'attention commence à dériver | Indicateur de chargement ou squelette (skeleton) |
| > 10 s | L'utilisateur va faire autre chose | Barre de progression déterminée, estimation du temps, possibilité d'annuler ou de continuer en arrière-plan |

- **Mises à jour optimistes** pour les actions fréquentes et réversibles (j'aime, cocher une tâche) : afficher le résultat tout de suite, revenir en arrière avec un message en cas d'échec.
- **Squelettes** plutôt que spinners pour le chargement initial d'un contenu dont la forme est connue : ils réduisent la perception d'attente et évitent les sauts de mise en page.

## 2. États d'un écran
Pour chaque écran ou composant de données, prévoir :
- **Vide (premier usage)** : expliquer ce qui apparaîtra ici et proposer l'action pour commencer (« Aucun projet pour l'instant. Créer un projet »). Jamais une zone blanche.
- **Vide (aucun résultat)** : rappeler les critères, proposer de les élargir ou de les réinitialiser.
- **Chargement** : squelette ou indicateur, avec `aria-busy` sur la zone concernée.
- **Erreur** : ce qui s'est passé, si les données sont perdues ou non, quoi faire (« Réessayer »), et un moyen d'obtenir de l'aide.
- **Succès** : confirmation proportionnelle à l'importance de l'action (message discret pour une sauvegarde, page de confirmation pour un paiement).
- **Partiel** : certaines données chargées, d'autres non ; ne pas bloquer tout l'écran pour un widget en échec.
- **Permission refusée / non connecté** : expliquer pourquoi et comment obtenir l'accès.
- **Hors ligne** (si pertinent) : signaler l'état, préserver les saisies.

## 3. Navigation
- **Navigation principale** visible sur desktop si elle compte ≤ 7 entrées environ ; regroupée ou en menu au-delà et sur mobile.
- **Position courante** indiquée visuellement **et** avec `aria-current="page"`.
- **Fil d'Ariane** pour les hiérarchies de plus de deux niveaux.
- **Liens vs boutons :** un lien (`<a href>`) mène ailleurs (change l'URL) ; un bouton (`<button>`) fait une action. Ne pas les confondre, ni visuellement ni dans le code.
- **URL partageables** : les filtres, onglets et étapes importantes se reflètent dans l'URL ; le bouton Précédent fonctionne.
- **Onglets** pour basculer entre vues d'un même contexte, pas pour une navigation séquentielle (utiliser alors des étapes).

## 4. Actions et boutons
- **Une action principale par écran ou section**, mise en évidence (bouton plein) ; les secondaires en style moins appuyé ; les tertiaires en lien ou bouton discret.
- **Libellé = verbe + objet** (« Ajouter un membre », « Exporter en CSV »). Le même libellé que dans le titre de la confirmation qui suit.
- **Placement cohérent** dans toute l'application (ex. action principale à droite dans les barres d'actions de dialogue, ou selon le design system).
- **États** : par défaut, survol, focus, actif, désactivé, occupé. Expliquer pourquoi une action est désactivée (texte à côté) ou, mieux, la laisser active et expliquer à l'usage.

## 5. Actions destructrices
Par ordre de préférence :
1. **Annulation après coup** (« Élément supprimé — Annuler », avec un délai raisonnable et une suppression réelle différée). Le moins de friction pour l'usage normal.
2. **Confirmation** pour l'irréversible : dialogue qui nomme l'objet et les conséquences (« Supprimer le projet « Budget 2027 » ? Ses 34 documents seront définitivement supprimés. »), bouton libellé avec l'action (« Supprimer le projet ») et non « OK », focus initial sur l'option sûre.
3. **Saisie de confirmation** (taper le nom) réservée aux actions à conséquences graves et rares.

Style visuel distinctif (couleur de danger + libellé explicite) et séparation spatiale des actions courantes.

## 6. Modales, panneaux et notifications
- **Modale** seulement pour une tâche courte qui exige l'attention avant de continuer. Pas pour du contenu long ni pour des messages informatifs.
  - Utiliser `<dialog>` avec `showModal()` ou un composant qui reproduit : focus entrant, focus retenu, Échap pour fermer, retour du focus au déclencheur, arrière-plan inerte, `aria-labelledby` vers le titre.
  - Ne pas empiler les modales.
- **Panneau latéral** pour consulter ou éditer un détail sans perdre la liste.
- **Notifications (toasts)** pour les confirmations non critiques ; annoncées par `role="status"`, durée suffisante (≥ 5 s, plus si elles contiennent une action) et pause au survol/focus. Jamais pour une erreur bloquante ni comme seul porteur d'une information importante.
- **Bannière en ligne** pour les erreurs et avertissements liés à la page ; persistante jusqu'à résolution.

## 7. Listes, tableaux et recherche
- **Tableaux de données** : en-têtes `<th scope>`, `<caption>` ; colonnes numériques alignées à droite ; tri indiqué (`aria-sort`) ; en-tête collant pour les longues listes.
- **Pagination vs défilement infini** : pagination ou « Charger plus » quand l'utilisateur doit retrouver un élément ou atteindre le pied de page ; défilement infini réservé aux flux de découverte.
- **Recherche** : tolérante aux fautes et aux accents, conserve la requête dans le champ, affiche le nombre de résultats (annoncé via `role="status"`), propose des pistes si aucun résultat.
- **Filtres** : indiquer les filtres actifs, permettre de les retirer un à un et tous à la fois.
- **Actions en lot** : sélection par cases à cocher, compteur de sélection, barre d'actions contextuelle.

## 8. Mobile et responsive
- **Mobile d'abord** pour la priorisation du contenu : si ça ne tient pas sur mobile, est-ce vraiment nécessaire ?
- **Zone du pouce** : actions fréquentes en bas de l'écran sur mobile.
- **Cibles** ≥ 44×44 px et espacées.
- Pas d'interaction qui dépend uniquement du survol.
- Ne pas désactiver le zoom (`user-scalable=no`, `maximum-scale=1`).
- Taille de police des champs ≥ 16 px pour éviter le zoom automatique sur iOS.
- Tableaux larges : défilement horizontal du tableau seul, ou transformation en cartes.
