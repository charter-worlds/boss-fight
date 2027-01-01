<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.md">English</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# Combat contre le boss

Une boîte à outils de tactiques au tour par tour pour les combats au sol et les duels de vaisseaux. Définissez une position, modifiez un élément et comparez les tours qui en résultent.

[Jouez directement dans votre navigateur](https://charter-worlds.github.io/boss-fight/play/) · [Manuel d’utilisation](https://charter-worlds.github.io/boss-fight/handbook/) · [Versions de GitHub](https://github.com/charter-worlds/boss-fight/releases)

## Deux scénarios

- **Le poste de garde**. Escortez un ingénieur à travers une écluse sous le feu ennemi. Un bouclier ne fonctionne que lorsque les deux hommes se déplacent ensemble. Déplacez le point de couverture et essayez de traverser à nouveau.
- **La dernière remorque**. Faites passer une barge de sauvetage à travers une porte qui se ferme. Les deux capitaines élaborent leurs ordres en secret. Couper la remorque peut sauver le remorqueur, mais au prix de la livraison.

## Démarrage rapide

Utilisez Node.js 22.12 ou une version ultérieure sur Windows ou Linux. Installez la boîte à outils et effectuez trois séries de mouvements. La deuxième commande relit l’enregistrement et vérifie chaque étape.

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

Ouvrez `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` dans un navigateur pour jouer hors ligne. Sélectionnez une série de mouvements pour la prévisualiser, puis validez-la. Enregistrez une partie pour l’examiner ultérieurement. L’ouverture de l’analyse révèle les solutions.

## Boîtes à outils

Les quatre espaces de travail partagent un seul point d’entrée JavaScript. Utilisez le module principal pour exécuter et rejouer les tours, les règles pour les combats au sol et les combats de vaisseaux pour définir les actions autorisées, et le banc pour énumérer les stratégies contre un adversaire fixe. Les compteurs décrivent cet ensemble de règles et cet adversaire. Le niveau de difficulté pour les joueurs humains nécessite encore des tests.

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Notes de conception](docs/design.md) · [Tests](CONTRIBUTING.md) · [Modifications](CHANGELOG.md)

## Sécurité et modèle de menace

Le navigateur ne lit qu’une partie enregistrée que vous sélectionnez et télécharge un fichier sur demande. L’interface en ligne de commande lit les arguments, l’entrée standard et la version de son paquet. Le jeu ne nécessite pas de compte, d’accès au réseau ou de permissions spéciales. Pas de télémétrie. Les parties enregistrées contiennent l’état du jeu et les ordres. Ne conservez pas d’informations privées dans ces fichiers. Voir [sécurité](SECURITY.md).

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>
