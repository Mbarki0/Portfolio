# Portfolio — Mohammed M'BARKI

Portfolio public consacré au génie logiciel, aux API, aux systèmes distribués et à l’IA générative.

[Voir le portfolio en ligne](https://mbarki0.github.io/Portfolio/)

## Structure

- `index.html` et `assets/` contiennent la version statique publiée par GitHub Pages.
- `site/` contient les sources React et Vite.

Le site public ne nécessite aucune installation. Pour modifier le portfolio avec Node.js 22.12 ou une version plus récente :

```sh
cd site
npm ci
npm run dev
```

`npm run build:pages` reconstruit le site et actualise les fichiers statiques à la racine du dépôt. GitHub Pages publie ces fichiers depuis la branche `main`.
