<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.md">English</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# Batalla contra el jefe

Un conjunto de herramientas de tácticas por turnos para combates terrestres y duelos de naves. Planifica una posición, cambia un factor y compara los turnos resultantes.

[Juega en tu navegador](https://charter-worlds.github.io/boss-fight/play/) · [Manual](https://charter-worlds.github.io/boss-fight/handbook/) · [Lanzamientos de GitHub](https://github.com/charter-worlds/boss-fight/releases)

## Dos encuentros

- **La casa de la esclusa**. Escolta a un ingeniero a través de una compuerta en medio de un tiroteo. Un escudo solo funciona mientras los dos hombres se mueven juntos. Mueve la cobertura e intenta cruzar de nuevo.
- **El último remolque**. Lleva una barcaza de rescate a través de una compuerta que se está cerrando. Ambos capitanes planean las órdenes en secreto. Cortar el remolque puede salvar el remolcador a costa de la entrega.

## Inicio rápido

Utilice Node.js 22.12 o una versión más reciente en Windows o Linux. Instale el conjunto de herramientas y realice tres jugadas. El segundo comando vuelve a leer la partida y comprueba cada movimiento.

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

Abra `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` en un navegador para jugar sin conexión. Seleccione una jugada para previsualizarla y, a continuación, confírmela. Guarde una partida para analizarla más tarde. Al abrir el análisis, se revelan las soluciones.

## Conjuntos de herramientas

Los cuatro espacios de trabajo comparten un único punto de entrada JavaScript. Utiliza el núcleo para ejecutar y reproducir turnos, las reglas terrestres y de naves para definir las acciones permitidas y el banco de pruebas para enumerar jugadas contra un oponente fijo. Los contadores describen este conjunto de reglas y el oponente. La dificultad humana aún necesita pruebas.

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Notas de diseño](docs/design.md) · [Pruebas](CONTRIBUTING.md) · [Cambios](CHANGELOG.md)

## Seguridad y modelo de amenazas

El navegador solo lee una repetición que seleccionas y descarga un archivo a petición. La CLI lee argumentos, la entrada estándar y la versión de su paquete. Para jugar no se requiere ninguna cuenta, acceso a la red ni permisos elevados. No hay telemetría. Las repeticiones contienen el estado público del juego y las órdenes. No incluyas información privada en ellas. Consulta [seguridad](SECURITY.md).

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>
