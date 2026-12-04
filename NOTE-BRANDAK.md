# CodePulse × Brandak : note de l'équipe

**Appli en ligne :** https://codepulse-ndi.vercel.app

> **Pour le jury : voir chaque design en moins d'une minute**
> - **Onboarding (3 illustrations)** : affiché à la première ouverture. Pour le revoir : **?** (en haut à droite), puis « Revoir la présentation ».
> - **Certificat de survie (design détourné)** : onglet **Défis**, cochez le seul défi encore ouvert. Le certificat se débloque, puis ouvrez la carte « Certificat de survie » sur l'accueil.
> - **État vide « recherche »** : onglet Défis, tapez un mot qui n'existe pas dans la recherche.
> - **Page 404** : https://codepulse-ndi.vercel.app/#/xyz
> - **Icône et écran de lancement** : l'onglet du navigateur, et le chargement de l'appli.
> - **Image de partage (OG)** : collez le lien dans WhatsApp, LinkedIn ou Discord.

**CodePulse** accompagne une équipe pendant toute la Nuit de l'Info. L'appli propose un compte à rebours jusqu'au rendu de 8 h, la liste des défis, le « pouls » de l'équipe (l'énergie de chaque membre), des rappels et, à la fin, un certificat de survie. Elle ne demande aucun compte : les données restent dans le navigateur.

## Identité visuelle
Nous avons importé dans Brandak le logo CodePulse (version complète et symbole seul) et la palette tirée du logo :
- bleu nuit `#0B0D2E` (couleur principale)
- violet `#A855F7` (couleur secondaire)
- cyan `#22D3EE` (couleur d'accent)

L'appli utilise exactement ces trois couleurs dans son CSS. Les illustrations ont été exportées en **version sombre, combinaison violet + cyan, fond transparent** : elles se fondent dans le fond bleu nuit de l'appli au lieu de s'afficher dans un cadre blanc.

## Designs utilisés : où et pourquoi

| Design Brandak (catégorie) | Où il se trouve dans l'appli | Pourquoi il aide |
|---|---|---|
| Illustration d'onboarding n° 1 | Écran d'accueil, slide 1 « Tous vos défis » | Les étiquettes « Nouveau / Terminé » sont devenues **« Nouveau défi / Validé »**, les deux états d'un défi dans l'appli. |
| Illustration d'onboarding n° 4 | Slide 2 « Le pouls de l'équipe » + état vide de l'onglet Équipe | « +3 amis » est devenu **« +3 coéquipiers »** : l'illustration présente la fonction Équipe. |
| Illustration d'onboarding n° 5 (cloche) | Slide 3 « Ne ratez aucune échéance » + état vide de l'onglet Rappels | Les notifications génériques sont devenues **« Rendu des défis : 8 h »** et **« Pause pizza servie »** : ce sont de vrais rappels de la nuit. |
| État vide « recherche » | Onglet Défis, quand une recherche ne trouve rien | L'utilisateur voit tout de suite pourquoi la liste est vide. |
| État vide « 404 » | Toute adresse inconnue (`/#/nimporte`, `/nimporte`) | La page d'erreur garde l'identité de l'appli et propose un retour à l'accueil. |
| Icône d'appli | Favicon, icône d'écran d'accueil (PWA), logo de la barre du haut | Un seul symbole, reconnaissable partout. |
| Écran de lancement | Écran de démarrage au chargement de l'appli | L'appli s'ouvre comme une vraie appli mobile. |
| Image OG « feature » | Aperçu affiché quand on partage le lien (WhatsApp, LinkedIn, Discord…) | Elle montre **une vraie capture de l'appli** : nous avons importé nos captures d'écran dans Brandak (Données → Captures de l'appli). |

## Design détourné
> **Preuve en image :** `designs-brandak/preuve-design-detourne.png` montre le certificat d'origine à côté de notre version, puis les deux états de la récompense dans l'appli (verrouillée et débloquée). L'export d'origine est aussi fourni : `designs-brandak/certificat-original.png`.

**Le certificat de réussite (catégorie « Rapports et exports ») est devenu le « Certificat de survie ».**
- À l'origine, c'est un certificat de fin de formation (« Parcours Développer avec l'IA, 6 modules »).
- Nous l'avons transformé en **« CERTIFICAT DE SURVIE », décerné à l'Équipe CodePulse « pour avoir survécu à La Nuit de l'Info 2026, de 16 h 30 à 8 h »**.
- Dans l'appli, il sert de **récompense de fin de parcours** : il reste flouté et verrouillé tant que des défis ne sont pas validés. Quand le dernier défi est coché, il se débloque et peut être téléchargé en haute définition.

Les illustrations d'onboarding sont elles aussi détournées : leurs textes génériques (« amis », « Rappel : demain, 10 h », « Nouveau message ») ont été réécrits pour décrire les fonctions de CodePulse.

## Nos choix
- **Peu de designs, mais chacun a une fonction.** Chaque design répond à un moment précis du parcours : découverte, liste vide, erreur, partage, récompense. Nous n'avons gardé aucun design décoratif.
- **Une seule palette** pour l'appli et pour les designs, et des fonds transparents pour éviter l'effet « image collée ».
- **Des captures conformes à l'appli en ligne.** Les captures ont été générées depuis l'appli elle-même, puis importées dans Brandak.

## Fichiers déposés
Le dossier `designs-brandak/` contient les exports Brandak originaux : `onboarding-defis.png`, `onboarding-equipe.png`, `onboarding-alertes.png`, `vide-recherche.png`, `erreur-404.png`, `icon.png`, `splash.png`, `og.png`, `certificat.png`.
