# Rédaction UX (microtexte)

Les mots font partie de l'interface. Un libellé ambigu coûte autant qu'un bouton mal placé.

## Principes
- **Clair avant d'être joli.** Mots courants, phrases courtes, voix active. Viser un niveau de langage clair (environ fin du primaire / début du secondaire pour le grand public).
- **Orienté tâche.** Parler de ce que l'utilisateur veut faire, pas du fonctionnement du système.
- **Concis.** Retirer tout mot qui n'aide pas à agir. L'information importante en premier (les gens balayent, ils ne lisent pas).
- **Cohérent.** Un terme par concept dans toute l'application ; tenir un petit lexique si le domaine est complexe.
- **Ton** : courtois, direct, sans humour dans les messages d'erreur ou les situations stressantes.
- **Vouvoiement ou tutoiement** : choisir selon le public et la marque, puis s'y tenir partout.

## Libellés
- Boutons : verbe à l'infinitif + objet (« Enregistrer les modifications », « Télécharger le rapport »). Éviter « OK », « Oui/Non », « Soumettre » quand un verbe précis existe.
- Champs : nom court (« Courriel », « Numéro de téléphone »), sans deux-points obligatoire si le design system n'en met pas.
- Liens : décrire la destination (« Consulter la politique de confidentialité »), jamais « Cliquez ici » ou « En savoir plus » isolé.
- Titres de page et de dialogue : dire ce qu'on y fait (« Modifier votre adresse »).

## Messages d'erreur
Structure : **ce qui s'est passé** + **comment s'en sortir**. Ne pas blâmer, ne pas exposer de détails techniques (les garder dans les journaux).

| À éviter | Préférer |
|---|---|
| « Erreur 500 » | « Nous n'avons pas pu enregistrer vos modifications. Réessayez dans quelques instants. Vos données n'ont pas été perdues. » |
| « Champ invalide » | « Entrez une adresse courriel au format nom@exemple.com » |
| « Vous avez fait une erreur » | « Le mot de passe doit contenir au moins 12 caractères » |
| « Accès refusé » | « Vous n'avez pas accès à ce projet. Demandez l'accès à son propriétaire, Marie Tremblay. » |

## États vides, confirmations, chargement
- État vide : ce que c'est + pourquoi c'est vide + action pour commencer.
- Confirmation : ce qui a été fait + la suite (« Facture envoyée à client@exemple.com. »).
- Chargement long : ce qui se passe (« Génération du rapport… cela peut prendre une minute »).

## Nombres, dates et unités
- Utiliser les conventions de la locale (`Intl.NumberFormat`, `Intl.DateTimeFormat`) plutôt que de les coder à la main.
- En français (Canada) : `1 234,56 $` (espace insécable comme séparateur de milliers, virgule décimale, symbole après avec espace), dates `2026-10-22` ou « 22 octobre 2026 », heures `14 h 30`.
- Dates relatives (« il y a 3 minutes ») accompagnées de la date exacte au survol ou dans un `<time datetime>`.

## Typographie française
- **Espaces insécables** (`&nbsp;` ou U+00A0) avant le deux-points et à l'intérieur des guillemets français « … ». Avant `;` `!` `?` : espace fine insécable (U+202F) en usage européen ; l'usage québécois (OQLF) admet de ne pas en mettre ou de mettre une espace fine. Choisir une convention et l'appliquer partout.
- Guillemets français « » plutôt que " ".
- Majuscule seulement au premier mot des titres et libellés (« Paramètres du compte », pas « Paramètres Du Compte »).
- Prévoir l'expansion du texte : le français est 15 à 30 % plus long que l'anglais. Ne pas concevoir des boutons ou colonnes à largeur fixe calibrés sur l'anglais.
- Écriture inclusive : préférer les formulations épicènes (« les personnes participantes », « votre équipe ») aux doublets abrégés difficiles à lire pour les lecteurs d'écran.
