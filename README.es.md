<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.md">English</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="docs/mark.png" alt="Boss Fight" width="400"></p>

# Batalla contra el jefe

Un conjunto de herramientas de tácticas por turnos para combates terrestres y duelos de naves. Planifica una posición, cambia un factor y compara los turnos resultantes.

[Juega en tu navegador](https://charter-worlds.github.io/boss-fight/play/) · [Manual](https://charter-worlds.github.io/boss-fight/handbook/) · [Lanzamientos de GitHub](https://github.com/charter-worlds/boss-fight/releases)

## Dos encuentros

- **La casa de la esclusa**. Escolta a un ingeniero a través de una compuerta en medio de un tiroteo. Un escudo solo funciona mientras los dos hombres se mueven juntos. Mueve la cobertura e intenta cruzar de nuevo.
- **El último remolque**. Lleva una barcaza de rescate a través de una compuerta que se está cerrando. Ambos capitanes planean las órdenes en secreto. Cortar el remolque puede salvar el remolcador a costa de la entrega.

## Inicio rápido

Abre el archivo HTML independiente de un lanzamiento en un navegador moderno. La línea de comandos requiere Node.js 22.12 o superior en Windows o Linux. Ejecuta estos comandos en una copia del código.

```sh
npm ci
npm run build
node src/cli.js play ground engineer guard lift | node src/cli.js replay
node src/cli.js analyze ship
```

Abre `dist/boss-fight.html` para jugar sin conexión. Selecciona una orden para previsualizarla y luego confírmala. Guarda una repetición para inspeccionarla más tarde. Abrir el análisis revela soluciones.

## Conjuntos de herramientas

Los cuatro espacios de trabajo comparten un único punto de entrada JavaScript. Utiliza el núcleo para ejecutar y reproducir turnos, las reglas terrestres y de naves para definir las acciones permitidas y el banco de pruebas para enumerar jugadas contra un oponente fijo. Los contadores describen este conjunto de reglas y el oponente. La dificultad humana aún necesita pruebas.

```js
import { match, ship } from './src/index.js'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Notas de diseño](docs/design.md) · [Pruebas](CONTRIBUTING.md) · [Cambios](CHANGELOG.md)

## Seguridad y modelo de amenazas

El navegador solo lee una repetición que seleccionas y descarga un archivo a petición. La CLI lee argumentos, la entrada estándar y la versión de su paquete. Para jugar no se requiere ninguna cuenta, acceso a la red ni permisos elevados. No hay telemetría. Las repeticiones contienen el estado público del juego y las órdenes. No incluyas información privada en ellas. Consulta [seguridad](SECURITY.md).
