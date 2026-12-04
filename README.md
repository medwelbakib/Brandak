# CodePulse

Le pouls de votre équipe pendant la nuit du code.

CodePulse accompagne une équipe pendant toute la Nuit de l'Info 2026 :

- un compte à rebours jusqu'au rendu de 8 h ;
- la liste des défis ;
- l'énergie de chaque membre de l'équipe ;
- des rappels ;
- un certificat de survie à télécharger à la fin.

**Appli en ligne :** https://codepulse-ndi.vercel.app

Projet présenté au défi **Brandak : des designs pro dans votre appli, sans designer**. La note qui explique nos choix de designs se trouve dans [NOTE-BRANDAK.md](NOTE-BRANDAK.md).

## Structure

- `public/` : l'appli statique (HTML, CSS et JS, sans dépendances), servie par Vercel
- `public/brandak/` : les designs Brandak utilisés dans l'appli
- `designs-brandak/` : les exports Brandak originaux
- `captures/` : les captures d'écran de l'appli, importées dans Brandak pour les maquettes et l'image OG
- `assets/` : le logo de l'équipe

## Lancer en local

```bash
cd public && python -m http.server 5173
```

Ajoutez `?demo` à l'adresse pour passer l'onboarding et afficher une équipe d'exemple.
