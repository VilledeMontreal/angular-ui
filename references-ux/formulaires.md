# Formulaires

Les formulaires sont l'endroit où les utilisateurs abandonnent le plus. Chaque champ a un coût : demande-toi d'abord s'il est vraiment nécessaire.

## Structure
- **Une colonne.** Les formulaires sur une colonne se remplissent plus vite et sans omission ; exception acceptable pour des champs courts liés (ville / code postal).
- **Ordre logique** qui suit le modèle mental de l'utilisateur, avec regroupement par `<fieldset>` + `<legend>` (ex. « Coordonnées », « Adresse de livraison »).
- **Long formulaire → étapes.** Au-delà d'environ 7 à 10 champs ou de sections distinctes : formulaire multi-étapes avec indicateur de progression (« Étape 2 sur 4 — Adresse »), possibilité de revenir en arrière sans perte, récapitulatif avant soumission.
- **Ne demander que l'essentiel.** Déplacer l'optionnel après la conversion ou le rendre déductible.

## Étiquettes et aide
- **Étiquette visible, au-dessus du champ**, associée par `<label for>` (ou en enveloppant le champ).
- **Pas de placeholder comme étiquette** : il disparaît à la saisie, a souvent un contraste insuffisant et est parfois mal lu par les technologies d'assistance. Réserver le placeholder à un exemple de format, et encore — un texte d'aide sous l'étiquette est préférable.
- **Texte d'aide** associé via `aria-describedby`, placé entre l'étiquette et le champ ou juste sous le champ.
- **Obligatoire vs facultatif.** Si la plupart des champs sont obligatoires, marquer plutôt les facultatifs « (facultatif) ». Sinon, astérisque **avec** sa légende en haut du formulaire, et `required` / `aria-required` dans le code.
- **Format attendu explicite** avant la saisie, pas seulement dans le message d'erreur (« Format : AAAA-MM-JJ »).

## Types de champs
- Bon `type` et `inputmode` (`email`, `tel`, `url`, `inputmode="numeric"` pour les codes) : clavier mobile adapté.
- **`autocomplete`** sur les champs personnels (`name`, `given-name`, `family-name`, `email`, `tel`, `street-address`, `postal-code`, `country`, `cc-number`, `new-password`, `current-password`, `one-time-code`).
- **Choix :**
  - 2 à ~5 options exclusives → boutons radio (tout est visible).
  - Plus d'options → liste déroulante ; très longue liste → champ avec autocomplétion.
  - Choix binaire immédiat (paramètre activé/désactivé) → interrupteur ; choix binaire soumis avec le formulaire → case à cocher.
- **Dates :** date connue de l'utilisateur (date de naissance) → trois champs ou champ texte avec format ; date à choisir → sélecteur de calendrier **plus** saisie texte.
- **Mot de passe :** bouton « Afficher », règles affichées d'avance, copier-coller autorisé, pas de confirmation en double si l'affichage est possible.
- **Noms et adresses :** ne pas imposer « prénom + nom » occidental strict, accepter accents, tirets et apostrophes (Gagnon-Ébacher, O'Brien).

## Validation et erreurs
- **Quand valider :** à la soumission (de l'étape, d'un sous-formulaire ou du formulaire), pas à la perte du focus ni pendant la saisie. Valider à la perte du focus interrompt la personne pendant qu'elle remplit le formulaire (un message apparaît dès qu'elle passe un champ pour y revenir plus tard) et multiplie les annonces des lecteurs d'écran. Seule exception : une réponse immédiate quand une action échoue (ex. fichier refusé). Si un design system prescrit autre chose, suivre la décision de l'équipe du projet.
- **Ne pas désactiver le bouton de soumission** en attendant que le formulaire soit valide : l'utilisateur ne sait pas pourquoi. Laisser soumettre, puis afficher les erreurs.
- **À la soumission avec erreurs :**
  1. Afficher un résumé en haut (« 2 erreurs à corriger ») avec des liens vers chaque champ ;
  2. déplacer le focus sur ce résumé (ou sur le premier champ en erreur) ;
  3. afficher chaque erreur sous son champ, liée par `aria-describedby`, avec `aria-invalid="true"`.
- **Message d'erreur** = ce qui ne va pas + comment corriger, en langage clair, sans blâmer :
  - ✗ « Entrée invalide »
  - ✓ « Entrez un code postal au format A1A 1A1 »
- Erreur signalée par texte **et** icône **et** couleur, jamais la couleur seule.
- **Conserver les saisies** après une erreur ou un rechargement ; ne jamais vider le formulaire.

## Soumission
- Libellé du bouton = l'action (« Créer mon compte », « Payer 42,00 $ ») plutôt que « Soumettre » / « OK ».
- Pendant l'envoi : bouton en état occupé (indicateur + texte « Envoi en cours… »), protection contre le double envoi.
- Après : confirmation claire de ce qui s'est passé et de la suite (« Votre demande n° 12345 a été reçue. Vous recevrez une réponse d'ici 5 jours ouvrables. »).
- Pour les transactions importantes : récapitulatif vérifiable avant la soumission finale.
