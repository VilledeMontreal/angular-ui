# Hochelaga — librairie Figma (via le MCP Figma)

Comment se servir de la librairie Figma de la Ville avec le MCP Figma pour **concevoir** une maquette, **auditer** une maquette ou **implémenter** une maquette en code. Les règles d'usage (quand utiliser quelle composante) restent dans `hochelaga.md` et `hochelaga-composantes.md`. Le code HTML est décrit dans `hochelaga-implementation.md`.

Inventaire relevé le 9 novembre 2026 en lisant le fichier par le MCP (`get_metadata`, `use_figma` en lecture seule), puis vérifié par import dans un fichier neuf. Les noms, propriétés, clés et variables ci-dessous viennent de « VDM - Librairie V2 - IA ». Si une clé ne s'importe plus, relis-la dans le fichier (§ 2) plutôt que de deviner.

## Sommaire
1. Les fichiers et la librairie à utiliser
2. Démarrer une tâche Figma
3. Conventions de la librairie
4. Jetons : variables, styles de couleur, de texte et d'ombrage
5. Correspondance composante Hochelaga ↔ Figma ↔ HTML
6. Concevoir dans Figma
7. Auditer une maquette Figma
8. Implémenter une maquette Figma

## 1. Fichiers et librairie

| Ressource | Identifiant | Rôle |
|---|---|---|
| **VDM - Librairie V2 + IA** (nom de publication ; fichier « VDM - Librairie V2 - IA ») | `libraryKey` `lk-4ee7fa3b26ecfe5650e7fb071e5025d8da0f2e46e6f4997361072c7258320541e92cac66343419b986b77ed3fb7e15f9d1dac0166c4d9715e701f06b97a215b7` · `fileKey` `X53vC7s4af2BrNlCSsGB0f` — https://www.figma.com/design/X53vC7s4af2BrNlCSsGB0f/VDM---Librairie-V2---IA | **La librairie Hochelaga à utiliser.** C'est la nouvelle version de la librairie, restructurée pour être exploitable par l'IA : composantes rangées par famille, propriétés nommées, slots, variables sémantiques, gabarits. Toutes les instances, variables et styles d'une maquette viennent de cette librairie. |

**Librairies à ne pas utiliser** pour un projet Hochelaga :
- **« VDM - Librairie »** : version précédente, toujours publiée dans l'équipe, avec des noms de composantes identiques mais des **clés différentes** et des variables préfixées `vdm/`, `spvm/`, `eplv/`. Elle est **activée par défaut** dans les nouveaux fichiers de l'équipe et `search_design_system` la renvoie si l'on ne filtre pas : ne prends pas ses résultats.
- « Ville de Montreal » : ancienne librairie, avec des styles `Negative`, `Negative-Darker`…
- « EPLV - Librairie » : autre marque.
- Les fichiers « ARCHIVE - … » et les librairies propres à un projet (ex. « MEM Nouveau site - Composantes »).

Une instance issue de l'une d'elles dans un projet Hochelaga est un constat d'audit.

Passe toujours `includeLibraryKeys: ["lk-4ee7fa3b…"]` (clé complète ci-dessus) à `search_design_system`.

**Import vérifié le 9 novembre 2026** dans un fichier neuf de l'équipe « Ville de Montréal UX » :
- Les 68 clés du § 5 s'importent par clé, même quand la V2 n'apparaît pas dans `libraries_added_to_file` de `get_libraries`.
- Variables et styles s'importent aussi (`importVariableByKeyAsync`, `importStyleByKeyAsync`).
- Si une composante refuse de s'importer (`Component with key … not found`), vérifie dans le fichier V2 qu'elle est publiée (`await node.getPublishStatusAsync()` doit valoir `CURRENT`, pas `UNPUBLISHED`) et demande sa publication. C'était le cas d'`En-tête Informationnelle`, publiée depuis.

L'activation de la V2 dans le panneau Assets reste conseillée pour que le designer reçoive les mises à jour. Signale-la si elle manque.

### Contrainte : la police Montréal n'est pas disponible pour l'agent

La police « Montréal Web » est installée sur les postes des designers, mais **pas dans Figma**. `figma.loadFontAsync({ family: 'Montréal Web', … })` échoue et la police n'apparaît pas dans `listAvailableFontsAsync()`. Conséquences mesurées :
- Créer une instance **directement sur la page** et changer ses variantes fonctionne.
- **Placer une instance dans un cadre** (`appendChild`), changer une propriété de texte ou appliquer un style de texte de la librairie (`En-tête/…`, `Interface/…`, `Paragraphe/…`) échoue en mode `vdm`, avec l'erreur `unloaded font "Montréal Web …"`.

**Contournement vérifié : le mode `vdm - Open Sans`.** Dans la V2, les textes des composantes sont liés à des variables typographiques (`fontFamily`, `fontSize`, `lineHeight`, `fontWeight`). Il suffit de donner le mode `vdm - Open Sans` de la collection `01 sementics` au cadre racine **avant** d'y placer la moindre instance. Toutes les composantes se rendent alors en Open Sans, et l'agent peut les placer et modifier leurs textes.

```js
// Mise en place d'un cadre racine Hochelaga construit par l'agent
const anyVar = await figma.variables.importVariableByKeyAsync('036152e01ba554b4153057cdb6c98098a5f9e184'); // n'importe quelle variable de 01 sementics
const col = await figma.variables.getVariableCollectionByIdAsync(anyVar.variableCollectionId);
const openSans = col.modes.find(m => m.name === 'vdm - Open Sans');
for (const s of ['Regular', 'Bold', 'Italic']) await figma.loadFontAsync({ family: 'Open Sans', style: s });
const frame = figma.createAutoLayout('VERTICAL', { name: '…' });
frame.setExplicitVariableModeForCollection(col, openSans.modeId); // AVANT tout appendChild d'instance
```

Règles qui en découlent :
- **Ne pas appliquer de style de texte.** Pour un texte libre (titre de page, paragraphe hors composante), lie plutôt ses variables typographiques (`typography/title/large/font-family`, `…/font-size`, `…/line-height`, `…/font-weight`, ou les équivalents `interface/…` et `paragraph/…`) et sa couleur (`colors/content/neutral/primary`). Le rendu sera Montréal dès que le mode repassera à `vdm`.
- **À la livraison, dis au designer de repasser le cadre en mode `vdm`** (panneau de droite › Variables › mode de « 01 sementics »). La maquette s'affichera alors en Montréal sur son poste. Le mode Open Sans ne sert qu'à la construction.
- Pour **modifier une maquette existante** en mode `vdm`, applique d'abord le mode Open Sans à son cadre racine, puis remets `vdm` à la fin si l'utilisateur le demande. Préviens-le qu'il verra le cadre en Open Sans entre-temps.
- Si la police Montréal est un jour ajoutée à Figma (polices partagées), ces contournements deviennent inutiles : vérifie avec `listAvailableFontsAsync()`.

## 2. Démarrer une tâche Figma

1. **Charger les skills Figma requis avant les outils.** `figma:figma-use` avant tout `use_figma`, avec `figma:figma-generate-design` en plus pour créer ou modifier une maquette. `figma:figma-design-to-code` avant `get_design_context`.
2. **Obtenir la clé du fichier.** Elle se tire de l'URL (`figma.com/design/<fileKey>/…?node-id=1-2` → `nodeId` `1:2`). Si l'utilisateur n'a pas donné de fichier, demande le lien. Pour une nouvelle maquette, propose de créer un fichier (`figma:figma-create-new-file`).
3. **`create_session`** avec cette clé et une description courte, puis réutilise le `sessionId` dans tous les appels de la tâche, y compris ceux qui lisent le fichier V2.
4. **Vérifier l'accès à la librairie V2** dans le fichier cible (`get_libraries`). Voir le § 1.
5. **Trouver les composantes** : d'abord le tableau du § 5 (id et clé). Pour une composante qui n'y est pas, utilise `search_design_system` **filtré** sur la `libraryKey` de la V2. Les résultats donnent `componentSetKey` ou `componentKey`. Les clés de variables et de styles se trouvent de la même façon (`entity: "variable"` ou `"style"`). Pour lire une composante en détail (propriétés, description, sous-composantes), lis-la dans le fichier V2 (`fileKey` `X53vC7s4af2BrNlCSsGB0f`) avec ce script en lecture seule et l'id de la page voulue (§ 3) :

   ```js
   const page = await figma.getNodeByIdAsync('0:2493'); // ex. Entrée de données
   await figma.setCurrentPageAsync(page);
   return page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
     .filter(n => n.type === 'COMPONENT_SET' || n.parent.type !== 'COMPONENT_SET')
     .map(n => ({ name: n.name, id: n.id, key: n.key, type: n.type, description: n.description }));
   ```
6. **Inspecter le fichier cible avant de créer** : pages, cadres existants, composantes déjà utilisées (voir le skill `figma-use`, § « Discover Conventions »).

Pour importer sans savoir s'il s'agit d'un ensemble de variantes ou d'une composante simple :

```js
async function importHochelaga(key) {
  try { return await figma.importComponentSetByKeyAsync(key); }
  catch (e) { return await figma.importComponentByKeyAsync(key); }
}
// ensemble → set.defaultVariant.createInstance(), puis instance.setProperties({...})

// Les clés de propriétés portent un suffixe (« Niveau », « Libellé#12104:0 »…) : résous-les par leur nom.
function props(inst, wanted) {
  const defs = inst.componentProperties; const out = {};
  for (const [k, v] of Object.entries(wanted)) {
    const full = Object.keys(defs).find(d => d === k || d.split('#')[0] === k);
    if (!full) throw new Error(`« ${k} » absente de ${inst.name} : ${Object.keys(defs).map(d => d.split('#')[0]).join(', ')}`);
    out[full] = v;
  }
  inst.setProperties(out);
}
// ex. props(bouton, { 'Niveau': 'Primaire', 'Libellé': 'Suivant' })
```

**Pièges relevés au test** :
- `Message ciblé` affiche par défaut ses boutons d'action (« Primaire (optionnel) »…) : passe `Actions: false` s'il n'y en a pas.
- Dans `Champ de texte`, l'erreur s'active par `Erreur-compteur: true` sur la composante. On renseigne ensuite l'instance imbriquée `_Champ/Erreur-compteur` (`Type: 'Erreur'`, `Texte d’erreur`), le libellé sur `_Libellé` (`Libellé`, `Obligatoire`) et l'état sur `_saisie texte` (`État: 'Erreur'`).
- Ces sous-instances n'existent dans l'arbre qu'une fois la propriété booléenne activée.

Variables et styles vérifiés à l'import (clés de la V2) :

| Jeton | Clé |
|---|---|
| `colors/background/neutral/ground` | `74224c5f59d2d19049ff2a860442c6ed4472e35b` |
| `colors/background/neutral/underground-1` | `036152e01ba554b4153057cdb6c98098a5f9e184` |
| `colors/content/neutral/primary` | `5d16e3bf799933f7264aaafafdea18c5f9fd4de5` |
| `colors/content/neutral/secondary` | `80be86c42be9f645d19d668ab88eaf6c2a26503e` |
| `colors/background/highlight/light` | `036b4f1a1662fdb6f6d035f593da9fded8597e07` |
| `border/corner/large` (32, sert aussi d'espacement de 32 px dans le test) | `c346ac3d8febab24548137c1151da7c50af19fca` |
| `spacing/ten` | `4b022b672d756c5190c086902500661f39eb6d9d` |
| `typography/title/large/font-family` · `font-size` · `line-height` · `font-weight` | `05c4d7742f36a1e6034b1483e8ab805e18fed72e` · `25f0cf44d668692e1628f7ad2e5f0fe8a01b38a9` · `d45eb6c03a44cef79962f3b511ccea7174c19e89` · `3c64e384bb70b42b70a381ad4f5e8758035c746c` |
| Style `Shadow/Light` · `Shadow/Moderate` · `Shadow/Strong` | `ae95760515f671d0d9afc03ba443e69bb89f5d41` · `2922c97915430fd4654f03b0ccf477c75631e545` · `a31166dad8e3bf50fd3b93a149c6b7a9109ef657` |

Pour les espacements, cherche `spacing/large` (32), `spacing/medium` (16)… avec `search_design_system` filtré. La recherche « spacing/large » du test a renvoyé d'autres variables : vérifie le **nom exact** retourné avant de lier.

## 3. Conventions de la librairie

**Pages du fichier** (id entre parenthèses, pour la lecture par `use_figma`) : Action (`11972:21860`), Navigation (`11972:22268`), Structure (`11972:22269`), Rétroaction (`11972:22270`), Entrée de données (`0:2493`), Superposition (`11972:22271`), Media (`0:3368`), Z-STYLES (`0:826`), gabarits Internal tools (`369:427`), Demandes et services (`2781:0`), Montreal.ca (`1574:0`), Authentification (`5962:22202`). En résumé : Action, Navigation, Structure, Rétroaction, Entrée de données, Superposition, Media (composantes) · Z-STYLES (icônes, grilles, illustrations) · Z-MTL.CA · gabarits « Internal tools », « Demandes et services », « Montreal.ca », « Authentification ».

**Préfixes et émoticônes dans les noms** (légende de la page « Read me first ») :

| Marque | Sens | Conséquence |
|---|---|---|
| `🔴` ou « (Déprécié) », « Désuet », « (à archiver) », « -old », « v1 » | Composante dépréciée | Ne pas utiliser. Si elle est présente : constat d'audit et remplacement. Ex. `🔴Filtre` → `Filtres` + `Filtre/items` ; `Message global (Déprécié)` → `Message global` ; `_Pagination v1` → `Pagination`. |
| `🚧` | En chantier | Utiliser avec prudence et le signaler. |
| `🖼` « Gabarit (détacher) » | Gabarit | **Seul cas où l'on détache** une instance. |
| `_` en tête | Sous-composante interne (ex. `_Libellé`, `_saisie texte`, `_Modale/pied`) | Ne pas l'instancier seule : passer par la composante parente (`Champ de texte`, `Modale`). |
| `👁` devant une propriété | Élément masquable (booléen) | Masquer avec la propriété, jamais en supprimant le calque. |
| `🔄` | Interchangeable avec une composante du même niveau | Échanger avec *Swap instance*. |

**Propriétés de composantes** : les noms sont en français et suivent un vocabulaire constant.
- `État` : Défaut · Survol · Focus · Désactivé · Sélectionné · Rempli · Erreur.
- `Taille` : ExtraLarge · Large · Medium · Small · ExtraSmall.
- `Niveau` : Primaire · Secondaire · Tertiaire.
- `Type info` : Informatif/Info · Positif/Succès · Alerte · Erreur · Neutre · Urgent.
- `Inversé` : sur fond foncé.
- `Mobile (Small et XSmall)` ou `Écran` (Desktop (XLarge et Large) · Tablette (Medium) · Mobile (Small et XSmall)) : version selon le point de rupture.

De nombreuses composantes conteneurs exposent des **slots** (`SLOT`) : `Liste`, `Options`, `Rubriques`, `Champs`… On y place les items (ex. `Boutons radio simples` › slot `Liste` › `Bouton radio simple/item`).

**Règles de `hochelaga.md` § 2 appliquées à Figma** :
- ne jamais détacher une composante, sauf un gabarit `🖼` ;
- ne jamais renommer une instance (le nom d'une instance est celui de sa composante) ;
- n'utiliser que les variables et les styles de la librairie, jamais de valeur codée en dur.

## 4. Jetons

### Variables

- `00 primitives` : palette brute et échelles. Couleurs `colors/noir/0…1000`, `colors/sarcelle/*` (vert d'action, ex. `sarcelle/600` = `#097d6c`), `colors/red|green|blue|yellow/*`, `colors/base/vdm` `#e00000`. Espacements `spacing/*` (2 · 4 · 8 · 10 · 16 · 24 · 32 · 48 · 64 · 128). Arrondis `border/corner/*`. Épaisseurs `border/stroke/*`. Typographie `typography/font-size|line-height|font-weight/*`. Points de rupture `breakpoints/*` (360 · 576 · 768 · 992 · 1200).
- `01 sementics` (orthographe du fichier) : **les seules à utiliser dans une maquette**. Noms sans préfixe de marque (ex. `colors/content/action/primary`). Modes : `vdm` (défaut, Ville de Montréal), `spvm` (Service de police) et `vdm - Open Sans` (poste sans la police Montréal ; jamais pour une maquette livrée).

| Usage | Variable sémantique | Valeur (vdm) | Style de couleur équivalent |
|---|---|---|---|
| Action (cliquable, actif) | `colors/content/action/primary` · `darker` · `lighter` | `#097d6c` · `#075b4f` · `#0cb097` | `Element/Action` · `-Darker` · `-Lighter` |
| Texte principal | `colors/content/neutral/primary` | `#212529` | `Element/Primary` |
| Texte secondaire, **bordure des champs** | `colors/content/neutral/secondary` | `#637381` | `Element/Secondary` |
| Texte tertiaire | `colors/content/neutral/tertiary` | `#adb2bd` (2,1:1 sur blanc : jamais pour un texte informatif) | `Element/Tertiary` |
| Séparateurs | `colors/content/neutral/stroke` | `#ced4da` (décoratif seulement, pas pour délimiter un contrôle) | `Element/Stroke` |
| Texte sur fond foncé ou d'action | `colors/content/neutral/primary-reversed` | `#ffffff` | `Element/Primary-Reversed` |
| Marque (logo, signature) | `colors/brand/primary` | `#e00000` | `Element/Brand` — **jamais pour une erreur** |
| Message : bordure et icône / texte / fond | `colors/content/message/<informative\|positive\|warning\|negative>/default` · `darker` · `lighter` | négatif `#d3310a` · `#851a00` · `#ffebe6` | `Message/<Type>` · `-darker` · `-lighter` |
| Fonds neutres | `colors/background/neutral/ground` · `underground-1` · `underground-2` (+ `-reversed`) | `#ffffff` · `#f8f9fa` · `#dee2e6` | `Background/Ground` · `Underground 1` · `Underground 2` |
| Surbrillance (survol, sélection) | `colors/background/highlight/light` · `strong` | `#eefaf8` · `#d0f3ee` | `Background/Highlight-Light` · `-Strong` |
| Focus clavier | `colors/border/focus/default` · `reversed` | `#0079c4` · `#ffb833` | `Shadow/Focus` · `Shadow/Focus-reversed` (styles d'ombrage) |

Attention au jaune `message/warning/default` (`#ffb833`) : il convient à une bordure ou à une icône sur fond foncé, mais pas à un texte ni à un contour sur blanc (environ 1,7:1). Pour le texte, utilise `warning/darker` `#6c4600`.

Vérifié dans la composante `_saisie texte` : la bordure des champs est liée à `colors/content/neutral/secondary` (`#637381`), et l'état Erreur à `message/negative/default`. Figma est donc conforme à Zeroheight. C'est la feuille de montreal.ca qui accuse un retard (voir `hochelaga-implementation.md`).

### Styles de texte

Police : **« Montréal Web »** dans Figma, soit `"Montreal"` en CSS. Le mode de variables `vdm - Open Sans` existe pour les postes qui n'ont pas la police ; on ne s'en sert jamais pour une maquette livrée.

| Style | Taille / interligne | Usage |
|---|---|---|
| `En-tête/1` … `En-tête/6` | 40/56 · 32/40 · 24/32 · 20/28 · 16/24 · 14/20, gras | Titres (taille visuelle, pas le niveau HTML) |
| `Interface/Large`, `Medium`, `Small`, `ExtraSmall` (`-Regular`, `-Bold`, `ExtraSmall-Caps`) | 20/28 · 16/24 · 14/20 · 12/16 | Boutons, listes, formulaires, libellés |
| `Paragraphe/Large`, `Medium (default)`, `Small` | 20/32 · 16/28 · 14/24 | Corps de texte |

### Ombrages

`Shadow/Light` (éléments collants) · `Shadow/Moderate` (élévation, listes déroulantes) · `Shadow/Strong` (modales seulement) · variantes `-Inverted` · `Shadow/Focus`, `Shadow/Focus-Inside` et `Shadow/Focus-reversed` pour le focus clavier.

### Icônes

Composantes `Icone utilitaire/<nom>` (même nom que la classe `icon-<nom>` de `assets/hochelaga/icones.txt`, ex. `Icone utilitaire/check-circle-full` ↔ `icon-check-circle-full`). Elles s'utilisent dans les propriétés `Icône` (`INSTANCE_SWAP`) des composantes. Les illustrations sont dans `Icône d'illustration/Categories (Montreal.ca)/…` et `Icône d'illustration/Editorial (Outils internes)/…`. `Icone utilitaire/loading (design only)` et `generic (placeholder for design)` n'existent pas en code.

## 5. Correspondance composante ↔ Figma ↔ HTML

Composantes du fichier **VDM - Librairie V2 - IA**, relevées le 9 novembre 2026.
- **Id** : sert à lire la composante dans le fichier V2 (`get_screenshot`, `get_design_context`, `getNodeByIdAsync`) et à l'instancier dans ce fichier.
- **Clé** : sert à l'importer dans un autre fichier (vérifiée par import le 9 novembre 2026). Sont des **composantes simples** (`importComponentByKeyAsync`) : Champ de texte, Zone de texte, Sélecteur, Champ numérique, Boutons radio simples et encadrés, Cases à cocher simple et encadrée, Interrupteur/Liste, Fichier, Fil d'Ariane, Liste de liens, Menu déroulant, Liste d'objets, Liste de contenu, Tableau/Colonnes flexibles, Info-bulle, Cercle de progrès, Video. Toutes les autres sont des **ensembles de variantes** (`importComponentSetByKeyAsync`). L'utilitaire `importHochelaga` du § 2 gère les deux cas.

Quand une ligne a deux composantes, l'id et la clé suivent le même ordre. Pour une composante absente du tableau, voir le § 2, étape 5.

| Composante Hochelaga | Composante Figma | Id · Clé | Propriétés principales → classes HTML | Balisage |
|---|---|---|---|---|
| Bouton (utilitaire) | `Bouton-Utilitaire` | `11972:21862` · `d0d386971dc4bcd88110692ce3936703dd01688e` | `Niveau` Primaire/Secondaire/Tertiaire → `btn-primary`/`-secondary`/`-tertiary` · `Taille` Small → `btn-sm` · `Contenu` Icône → `btn-icon` (+ nom accessible) · `Inversé` → `btn-reversed` · toujours `btn-squared` | `composantes/bouton.html` |
| Bouton (éditorial) | `Bouton-Editorial` | `11972:21861` · `4b6b2929651bc5473e8a408f3f8745cbcefc148f` | idem, **sans** `btn-squared` (pilule) ; pages éditoriales seulement | `composantes/bouton.html` |
| Bouton segmenté | `Boutons segmentés` + `Bouton segmenté/Item` | `12103:177` · `5db3c2d65eca4153b6dfbf84db998a0b9e72eb53` ; item `12010:2356` · `977a8872013e0cda34c1b749620406f90fa4b050` | `État` Sélectionné → `active` | `composantes/bouton-segmente.html` |
| Message ciblé | `Message ciblé` | `12223:54` · `346cb3388d99d3d666d8d67e458156be7cbd8fb0` | `Type info` Informatif/Erreur/Positif/Alerte → `alert-info`/`-danger`/`-success`/`-warning` ; « Urgent » n'a pas d'équivalent dans l'exemple HTML : à signaler | `composantes/message-cible.html` |
| Toast | `Toast` | `11499:478` · `1b34e712fe3437617a3372eec7e4e9a650454447` | `Type info` Informatif/Succès/Erreur → `toast-info`/`-success`/`-danger` | `composantes/toast.html` |
| Message global | `Message global` (pas « (Déprécié) ») | `30932:24381` · `be5b4562d70e291de112e7e87611a2569b5ccf9f` | `Type` Info/Alerte/Urgent → `message-bar-info`/`-warning`/`-danger` | `composantes/message-global.html` |
| Message important | `Message important` | `12229:695` · `5ed3ca3c90fcee6cdd0bef2f1b6b97029f301391` | `Type` Confirmation/Vide | `composantes/message-important.html` |
| Étiquette | `Etiquette` | `12089:262` · `a8c0d234ee955e7f3bfa23b7e31a7318258be833` | `Type info` → `badge-*-light` | `composantes/etiquette.html` |
| Badge | `Badge-compteur`, `Badge-point` | `12386:23151` · `656f698c9753fc88654c2915ae68275e332fe6f9` ; `12386:23160` · `7f2045653217dc96f85e3f3bc459b34862f389cd` | — | `composantes/badge.html` |
| Chargement | `Chargement` | `11595:0` · `f8cfe0c55d563792441482c37e528ba1cbdbc145` | `Modale` ON → chargement plein écran | `composantes/chargement.html` |
| Indicateur de progrès | `Barre de progrès`, `Cercle de progrès` | `12361:140` · `1525bb6b37099f535748717cb6188023b14e63db` ; `6809:0` · `4e187ec01434c616ff043a325f6dd3b7885443d6` | `Taille` Large/Medium/Small → `progress-lg`/`-md`/`-sm` | `composantes/indicateur-de-progres.html` |
| Champ de texte | `Champ de texte` (+ `_Libellé`, `_saisie texte`, `_Champ/Description`, `_Champ/Erreur-compteur`) | `12104:23135` · `8a961795242367fc6a02d36d23b6b10889f16df9` | `_Libellé` Obligatoire → `form-group required` · `_saisie texte` État Erreur → `is-invalid` + `aria-invalid` · `Erreur-compteur` → `invalid-feedback` | `composantes/champ-de-texte.html` |
| Zone de texte | `Zone de texte` | `12108:22833` · `4b08ef7b57b0e9100de758d85b9cbde462ae333e` | idem | `composantes/zone-de-texte.html` |
| Sélecteur | `Sélecteur` | `12108:22900` · `ee54a5f55e17b6053b55ae6e4a28edd05260be3a` | idem | `composantes/selecteur.html` |
| Champ numérique | `Champ numérique` | `25710:9862` · `69e47452442a98fe30eb53a5f877c27855c9e103` | description Figma : « BAO : À ajouter » → **pas de balisage officiel**, utiliser un `input type="text" inputmode="numeric"` dans un `form-group` | — |
| Adresse, Auto-complétion | `Adresse`, `Auto-completion` | `21737:55044` · `b2860279304f5fbcd735e652c9b7ccf8c8fa0f01` ; `24992:57520` · `ba329c6bff7b6d0fc09cc3db9e217b576fc43466` | pas d'exemple HTML : composer avec Champ de texte + liste de suggestions accessible (patron combobox) | — |
| Boutons radio | `Boutons radio simples` · `encadrés` · `liste` | `12258:99` · `d65fc05fcddce16b3cf6aa303746973a3c619730` ; `9566:5` · `86479e79a10c93ada30a30a3838ce3e59925c6e8` ; `20139:42236` · `51ffd7f268d47e8f3a4cc92170efbab59f2ddb13` | encadré → `custom-control-card` ; groupe → `<fieldset>` + `<legend>` | `composantes/bouton-radio.html` |
| Cases à cocher | `Cases à cocher simple` · `encadrée` · `liste` | `9406:22081` · `21f0d7006d2e2f87cc81266fdd9210498936f435` ; `9566:4` · `545e1e59a1ad2b9bc1eb84f12c8685ce56d94d0d` ; `20139:41419` · `d0c930973c90f61b0c378155dc398676d2eef20d` | idem | `composantes/case-a-cocher.html` |
| Interrupteur | `Interrupteur`, `Interrupteur/Liste` | `12009:0` · `3702381b909bb20c90393fe6b3f57d985e714a07` ; `10668:20568` · `4d116590811fec63caf29f0f44ad55b01a05fb0c` | `custom-switch` | `composantes/interrupteur.html` |
| Escaladeur | `Escaladeur` | `12214:23905` · `fdf50eedb9ecf8cb8ce971f53db904ade6ad3858` | `btn-group-stepper` | `composantes/escaladeur.html` |
| Fichier | `Fichier` (+ `Fichier/aperçu fichier`) | `12109:23987` · `1abe572f3d4a8852825768039d886c9fb22d7ac5` | `file-drop-container-v2` | `composantes/fichier.html` |
| Champ de recherche | `Champ de recherche` | `12108:22959` · `a5a2ff04539d7ba0cedbbcfaea276ff956896274` | `Taille` Large → `form-group-lg` | `composantes/champ-de-recherche.html` |
| Groupe de champs | `Groupe de champs` | `25721:25928` · `38f4448789d8fbbb26362e54009a7a8405af9e36` | mise en page de champs côte à côte | — |
| Étapes | `Étapes` + `Étape/Item` | `14403:3514` · `02231936d353c22e07fba06f9963cdca292d4783` ; item `14403:3255` · `b7221c14ee3e964e2d939d310e2901faf3c1c3a7` | `État` Actif → `a.menu-item.active[aria-current=step]` · Faite → icône `check-circle-full` · Inactif/Désactivé → `span.menu-item.disabled` · `Mobile` ON → version modale | `composantes/etapes.html` |
| Ancres | `Ancres` + `Ancres/Item` | `24560:58131` · `62c670812df318527530071f0a2cd435875b35ef` | — | — |
| Barre de navigation service numérique | `Barre de navigation service numérique` | `18933:42816` · `619a0726e4d583fb729250381b24553eef15d790` | `Bouton quitter` · `Écran` | `composantes/barre-de-navigation-service-numerique.html` |
| Barre de navigation interne | `Barre de navigation interne/Barre` | `14080:26527` · `a074c13b372593e0b0420a1b4fe594e4764c1807` | `Recherche` · `👁 Menu latéral` | `composantes/barre-de-navigation-interne.html` |
| Barre de navigation (montreal.ca, nouvelle) | `Barre de navigation` | `30268:25924` · `123dd4dcd36b676211b51d1cdae9393c90dcdd15` | description : « Toujours utiliser la version étendue pour les services numériques » | `composantes/barre-de-navigation-principale.html` |
| Barre de navigation latérale | `Barre de navigation latérale` + `…/item` | `35244:18900` · `7541032c7ac18f8b0de98bb10580f1ff42dcd142` | `Niveau hiérarchique` 1–3 | `composantes/barre-de-navigation-laterale.html` |
| Fil d'Ariane | `Fil d'Ariane` + `Fil d'Ariane/Item` (pas `_Fil d'ariane v1`) | `26161:11281` · `0f386faa5b5bfddd19e226ca79cd8c0cdd9133c9` | — | `composantes/fil-d-ariane.html` |
| Pagination | `Pagination` (pas `_Pagination v1`) | `26698:20325` · `4100c9359920e65939d579b2562fa5facef7f0ad` | `Version` Desktop/Mobile | `composantes/pagination.html` |
| Onglet | `Onglets` + `Onglet/item` | `28095:13860` · `5b13acb43c729a760ab971fdce0a183438bccfaa` ; item `12103:0` · `87b543c9313439d27da9149b802765d7c85315db` | `Taille` Large/Medium → `nav-tabs-lg`… · `Position` Gauche → onglets verticaux | `composantes/onglet.html` |
| Hyperlien | `Hyperlien` | `12006:0` · `adbc82b55cbe92007d8396a10724cc96c83facd4` | `Taille` Small/ExtraSmall → `link-sm`/`link-xs` · icône externe → `is-external-link` | `composantes/hyperlien.html` |
| Liste de liens | `Liste de liens` + `…/items` | `35423:34488` · `341f52ddd62617695f96296ca62706d805d254f3` | `Taille` ExtraLarge/Large → `list-group-xl`/`-lg` | `composantes/liste-de-liens.html` |
| Menu déroulant | `Menu déroulant` + `…/item`, `…/Titre`, `…/Séparateur` | `35242:8968` · `209c53f830e38ab8cbddee55e7b947c34282840b` | `dropdown-item`, `dropdown-header`, `dropdown-divider` | `composantes/menu-deroulant.html` |
| Filtre | `Filtres` + `Filtre/items`, `Filtre/Menu`, `Menu des filtres` (pas `🔴Filtre`) | `14408:35` · `c3e43b063004947b8f75e1e05513c679669c1494` ; items `18543:39861` · `3e51739e0fce4767d411e5eba6704af33657f4b6` | `chip`, `chip-sm` | `composantes/filtre.html` |
| Pied de page | `Pied de page`, `Pied de page/Montreal.ca`, `Pré-Pied de page` | `26918:24731` · `9a45d30c263f4eeba7f10cbf5a7de2d5239a768a` | — | `composantes/pied-de-page.html` |
| Accordéon | `Accordéon` + `Accordéon/item` | `12669:565` · `7325f87b53993f493f0fe6f0a970e951f680558a` | — | `composantes/accordeon.html` |
| Encadré | `Encadré` | `20905:46367` · `bb91300000a6aa77c5e682e7561d55a749f877de` | `Fond` Gris → `encart-light` ; description : pas d'actions sans paragraphe ni liste | `composantes/encadre.html` |
| En-tête informationnelle | `En-tête Informationnelle` | `11233:612` · `79bc53cc7687be830b172205e75a7ecc9e320905` | `Fond` Gris/Texture/Image | `composantes/en-tete-informationnelle.html` |
| En-tête de système | `En-tête système` | `11469:1930` · `87d322b96beb7c3a68f151e11d524d68ddc13040` | — | `composantes/en-tete-de-systeme.html` |
| Liste d'objets utilitaires | `Liste d'objets utilitaires`, `Liste d'objets` + `Liste d’objets/Item` | `12582:111` · `c8af22f138be13722f7cb8d6ce068d452e5e1621` ; `35394:30070` · `20991df41bf6bde05b69aaf9af2e32995a849001` | passer en mobile sous 768 px (description Figma) | `composantes/listes-d-objets-utilitaires.html` |
| Liste de contenu | `Liste de contenu` + `…/item` (pas `_🔴Liste de contenu`) | `35263:13747` · `5d7a907a45e00a8445e77676d3704a602e782f2a` | — | `composantes/liste-de-contenu.html` |
| Résumé d'objet | `Résumé d'objet` | `19051:41721` · `6230581c77067dd7bf6f8368fbd916625025e530` | pas d'exemple HTML | — |
| Tableau | `Tableau/Colonnes flexibles` ou `…/Colonnes en pourcentage` + `Tableau/en-tête`, `Tableau/Cellule`, `Tableau/Colonne` | `412:4070` · `5720d101c0bf93fd460b6d18902a3d157bbb56c3` | `Triable` → bouton de tri + `aria-sort` | `composantes/tableau.html` |
| Tuile | `Tuile-icone`, `Tuile-info` | `11378:20852` · `0cc693dd6683dda10ad42fd1a671001a080ec137` ; `13617:20` · `3313aa18f3f7ff6c226817c6eaec4f9ce5f05dee` | — | `composantes/tuile.html` |
| Modale | `Modale` (pas `_Modale-old`) + `Modale/Overlay` | `35208:13897` · `0c980f919846fa7ff80e1a5e4907c8cd52d7019f` ; overlay `11603:23660` · `36cc399e2ddf2fe7a7469d3880c9d0297585ec28` | `Taille` Small/Medium/Large/Mobile… | `composantes/modale.html` |
| Message flottant | `Message flottant` | `12062:22863` · `aa1801f8ebefbbd05b6e7ab14fcd0d5c68a1f021` | `Position bulle` | `composantes/message-flottant.html` |
| Info-bulle | `Info-bulle` | `3193:13032` · `56e3f723da763c94507c29f3bc84862173f58032` | — | `composantes/info-bulle.html` |
| Avatar, Image, Vidéo | `Avatar`, `Image`, `Video` (pas `🔴Image in content`) | `13622:469` · `8628e7f0ce92be8dbf51d3185c8f1b40aafa1757` ; `13622:2845` · `19c126578a42871e06506a279b7bb95bf1d1db83` ; `0:3372` · `318cf1806c0f9aadb3c1124898ccaf1025b7247a` | — | `composantes/avatar.html`, `image.html`, `video.html` |
| Commentaires | `Commentaire`, `Gabarit Commentaire - Simple` / `- Avec niveaux` / `Commentaires - Modale` | `34124:21814` · `6dc6981a4112677dc74c54a37eec63a7f4f3c27a` | pas d'exemple HTML | — |

Composantes présentes dans Figma mais absentes de la documentation synthétisée dans `hochelaga-composantes.md` : Ancres, Adresse, Auto-complétion, Champ numérique, Groupe de champs, Commentaires, Résumé d'objet, Pré-pied de page. Pour celles-ci, la composante Figma et sa description font foi. Combine-les avec les règles génériques du skill (`formulaires.md`, `patrons-interaction.md`).

## 6. Concevoir dans Figma

À appliquer quand l'utilisateur veut la conception **sous forme de maquette Figma** et non, ou pas seulement, en Markdown ou en code. Suis d'abord le Mode 1 du skill (cadrage, parcours, structure, états, textes, accessibilité), puis :

1. **Choisir éditorial ou utilitaire** avant tout. Un service numérique ou un formulaire à étapes utilise `Bouton-Utilitaire`. N'utilise `Bouton-Editorial` qu'en page de contenu.
2. **Créer le cadre racine en mode `vdm - Open Sans`** avant d'y placer quoi que ce soit (§ 1, « Contrainte : la police Montréal… »). Sinon, aucune instance ne peut y être ajoutée.
3. **S'inspirer d'un gabarit** quand il en existe un. Ce sont des cadres et non des composantes publiées : lis-les dans le fichier V2 (`get_screenshot`, `get_metadata`) et reproduis leur structure avec des instances. Pages « Z-Page gabarits - Demandes et services », « - Internal tools », « - Montreal.ca », « - Authentification » du fichier de référence. Pour un service citoyen à étapes, le gabarit correspond à `assets/hochelaga/gabarit-service-numerique.html`.
4. **Prendre chaque composante dans « VDM - Librairie V2 - IA »** : id et clé au § 5, sinon lecture du fichier (§ 2, étape 5). Importe-la par clé. Si tu utilises `search_design_system`, filtre-le toujours sur la `libraryKey` de la V2. Ne redessine jamais une composante qui existe.
5. **Configurer par les propriétés** (`instance.setProperties({ 'État': 'Erreur', … })`), les slots et `INSTANCE_SWAP` pour les icônes. Pas de détachement (sauf gabarit `🖼`), pas de renommage, pas de calque supprimé : masque-le avec la propriété `👁`.
6. **Lier tout ce qui n'est pas une instance** (texte libre compris : variables typographiques, pas de style de texte) aux variables `01 sementics` ou aux styles de la V2 (fonds, textes, espacements d'auto-layout `spacing/*`, rayons `border/corner/*`). Aucun hexadécimal en dur.
7. **Respecter la mise en page de `hochelaga.md`** : grille de 16 px, 32 px entre les champs d'un formulaire, encadré sous les étapes, points de rupture 576/768/992/1200. Construis au minimum une version Desktop et une version Mobile (`Mobile (Small et XSmall)` ou `Écran`).
8. **Un cadre par état** : vide, chargement (`Chargement`), erreur (`Message ciblé` Erreur + champs `État=Erreur` + résumé des erreurs), succès (`Message important` Confirmation ou `Toast` Succès). Nomme les cadres de façon explicite, par exemple « Étape 2 — Erreur de validation ».
9. **Annoter l'accessibilité** sur les cadres avec les annotations Figma (`node.annotations`) : niveau sémantique des titres quand il diffère du style `En-tête/N`, ordre de focus, texte alternatif, nom accessible des boutons-icônes, régions (`header`, `nav`, `main`). Le développeur ne peut pas les deviner.
10. **Vérifier** : une capture (`get_screenshot`), puis le script d'audit du § 7 sur le cadre produit, qui doit revenir sans constat Majeur. Termine par la liste de contrôle rapide du skill.

Donne à l'utilisateur :
- le lien du cadre (`https://www.figma.com/design/<fileKey>/?node-id=<id avec « - »>`) ;
- le livrable de conception habituel, en nommant les composantes par leur nom Figma ;
- le rappel de repasser le cadre racine en mode `vdm` pour voir la police Montréal.

## 7. Auditer une maquette Figma

1. **Délimiter** : récupère le `fileKey` et le `nodeId` du cadre ou de la page à auditer, puis lance `create_session`.
2. **Voir** : `get_screenshot` du cadre, et `get_metadata` pour l'arborescence.
3. **Mesurer la conformité à la librairie** avec le script ci-dessous (lecture seule, via `use_figma`), qui relève :
   - les instances de composantes dépréciées ;
   - les sous-composantes internes utilisées seules ;
   - les instances renommées ;
   - les instances détachées ;
   - les couleurs codées en dur ;
   - les textes sans style.

   Signale aussi, à la main, les composantes d'une autre librairie (§ 1).
4. **Évaluer l'UX et l'accessibilité** sur la capture comme pour toute interface : heuristiques, WCAG (contrastes calculés à partir des valeurs des variables du § 4, taille des cibles, information transmise par la couleur seule), rédaction, états manquants (y a-t-il un cadre d'erreur, de chargement, de succès ?).
5. **Rapporter** dans le format d'audit du skill. Localise chaque constat par page › cadre › calque, avec le lien `node-id`. Un écart à la librairie est un constat à part entière (voir SKILL.md) :
   - composante dépréciée, détachée ou d'une autre librairie : **Majeur** ;
   - couleur ou texte hors jetons : **Mineur**, ou **Majeur** si cela crée un manquement de contraste.

```js
// Audit de conformité Hochelaga — lecture seule. Remplacer ROOT_ID par l'id du cadre ou de la page.
const ROOT_ID = '1:2';
const FILE_KEY = 'xxxxxxxx'; // pour fabriquer les liens
let root = await figma.getNodeByIdAsync(ROOT_ID);
let page = root; while (page && page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);
root = await figma.getNodeByIdAsync(ROOT_ID);
const DEPRECATED = /🔴|déprécié|désuet|à archiver|-old\b|\bv1\b/i;
const out = {};
const add = (type, n, detail) => { (out[type] ||= []).push({ id: n.id, name: n.name, detail,
  url: `https://www.figma.com/design/${FILE_KEY}/?node-id=${n.id.replace(':', '-')}` }); };
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
const insideInstance = n => { for (let p = n.parent; p && p.type !== 'PAGE'; p = p.parent) if (p.type === 'INSTANCE') return true; return false; };
const nodes = root.type === 'PAGE' ? root.findAll(() => true) : [root, ...root.findAll(() => true)];
for (const n of nodes) {
  if (insideInstance(n)) continue;              // l'intérieur d'une instance relève de la librairie
  if (n.type === 'INSTANCE') {
    const mc = await n.getMainComponentAsync();
    if (!mc) { add('instance-orpheline', n, 'composante principale introuvable'); continue; }
    const owner = mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent : mc;
    if (DEPRECATED.test(owner.name)) add('composante-depreciee', n, owner.name);
    else if (owner.name.startsWith('_') && !owner.name.includes('🖼')) add('sous-composante-seule', n, owner.name);
    if (n.name !== owner.name && n.name !== mc.name) add('instance-renommee', n, 'composante : ' + owner.name);
    continue;
  }
  if ('detachedInfo' in n && n.detachedInfo) add('instance-detachee', n, JSON.stringify(n.detachedInfo));
  for (const prop of ['fills', 'strokes']) {
    if (!(prop in n) || !Array.isArray(n[prop])) continue;
    const styleId = prop === 'fills' ? n.fillStyleId : n.strokeStyleId;
    if (typeof styleId === 'string' && styleId !== '') continue;
    for (const p of n[prop]) if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color))
      add('couleur-codee-en-dur', n, `${prop} ${hex(p.color)}`);
  }
  if (n.type === 'TEXT' && (n.textStyleId === '' || n.textStyleId === figma.mixed) && !(n.boundVariables && n.boundVariables.fontSize))
    add('texte-sans-style', n, (n.characters || '').slice(0, 40));
}
const summary = Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length]));
const colors = {}; (out['couleur-codee-en-dur'] || []).forEach(f => colors[f.detail] = (colors[f.detail] || 0) + 1);
return { root: root.name, nodes: nodes.length, summary, colorsByValue: colors,
  examples: Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.slice(0, 10)])) };
```

Testé sur la page de gabarits « Demandes et services » du fichier de référence : environ 7 600 calques, 513 instances. Le script a relevé des composantes dépréciées (`🔴💡 Template/…`), des couleurs codées en dur (`#ffffff`, `#000000`…) et des textes sans style. Sur une grande page, restreins `ROOT_ID` à un cadre.

Limites :
- Le script ne voit pas de quelle librairie vient une instance. Vérifie dans le panneau Assets ou avec `search_design_system` qu'un nom inattendu (« Pastille », « Bouton » sans suffixe…) appartient bien à « VDM - Librairie V2 - IA ». Avec `getMainComponentAsync()`, compare la clé de la composante (`mc.key`, ou celle de son ensemble) avec les clés du § 5. Une même composante avec une autre clé vient de l'ancienne « VDM - Librairie » : c'est un constat (migrer vers la V2).
- Un fond blanc de cadre racine en dur est fréquent et peu grave : regroupe ces constats au lieu de les lister un par un.
- Les notes de designer posées sur le canevas (« Déclenche une modale… », cotes de mise en page) ressortent comme textes sans style ou couleurs en dur : écarte-les du rapport, ce ne sont pas des éléments d'interface.

## 8. Implémenter une maquette Figma

1. Charge `figma:figma-design-to-code`, lance `create_session`, puis appelle `get_design_context` sur le cadre (et `get_screenshot` pour la référence visuelle).
2. **Traduis chaque instance par sa composante Hochelaga**, pas par le code généré : repère son nom (tableau du § 5), ouvre le fichier de `assets/hochelaga/composantes/` et copie le balisage de la variante qui correspond aux propriétés Figma (`Niveau`, `Taille`, `État`, `Type info`…). Le code renvoyé par `get_design_context` est une référence de mise en page, pas du code à livrer. Ses couleurs et polices en dur ne doivent pas se retrouver dans le CSS.
3. **Variables → jetons du projet** : chaque variable `01 sementics` correspond à une classe ou à une variable CSS de la boîte à outils, ou aux jetons du projet s'il en a (ex. `colors/content/action/primary` → couleur d'action). Ne recopie pas les hexadécimaux.
4. **Calques hors librairie** (composante maison, instance détachée) : signale-les à l'utilisateur avant de les coder. Une composante Hochelaga existe peut-être pour ce besoin.
5. **États** : implémente chaque cadre d'état fourni (erreur, chargement, succès). S'il en manque, signale-le plutôt que d'improviser.
6. **Accessibilité** : reprends les annotations Figma (niveaux de titres, ordre de focus, textes alternatifs). En leur absence, applique `accessibilite-wcag.md`. Les noms de styles `En-tête/N` ne donnent **pas** le niveau HTML.
7. **Code Connect** : `get_code_connect_map` permet de vérifier si des composantes sont reliées à du code. Aucune liaison n'était connue au moment de l'inventaire. Si l'équipe en ajoute, elles priment sur le tableau du § 5.
