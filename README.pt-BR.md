<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.md">English</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# Batalha contra o chefe

Um conjunto de ferramentas de táticas por turnos para combates terrestres e duelos de naves. Planeje uma posição, altere um fator e compare os resultados em cada turno.

[Jogue no seu navegador](https://charter-worlds.github.io/boss-fight/play/) · [Manual](https://charter-worlds.github.io/boss-fight/handbook/) · [Lançamentos de GitHub](https://github.com/charter-worlds/boss-fight/releases)

## Dois confrontos

- **A casa de guarda**. Escorte um engenheiro através de uma comporta sob fogo. Um escudo só funciona enquanto os dois homens se movem juntos. Mova a cobertura e tente atravessar novamente.
- **O último reboque**. Leve uma barcaça de salvamento através de uma comporta que está se fechando. Ambos os capitães planejam as ordens em segredo. Cortar o reboque pode salvar o rebocador, mas ao custo da entrega.

## Início rápido

Use o Node.js 22.12 ou versão mais recente no Windows ou Linux. Instale o conjunto de ferramentas e jogue três ordens. O segundo comando lê o registro e verifica cada turno.

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

Abra `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` em um navegador para jogar offline. Selecione uma ordem para visualizá-la e, em seguida, confirme. Salve uma repetição para inspecioná-la mais tarde. A análise revela soluções.

## Conjuntos de ferramentas

Os quatro espaços de trabalho compartilham um único ponto de entrada JavaScript. Use o núcleo para executar e reproduzir turnos, as regras terrestres e de naves para definir ações válidas e o banco de testes para enumerar jogadas contra um oponente fixo. As contagens descrevem este conjunto de regras e o oponente. O nível de dificuldade humano ainda precisa ser testado.

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Notas de design](docs/design.md) · [Testes](CONTRIBUTING.md) · [Alterações](CHANGELOG.md)

## Segurança e modelo de ameaças

O navegador lê apenas uma repetição que você seleciona e baixa um arquivo quando solicitado. A CLI lê argumentos, entrada padrão e a versão do pacote. O jogo não requer uma conta, acesso à rede ou permissões elevadas. Sem telemetria. As repetições contêm o estado público do jogo e as ordens. Mantenha informações confidenciais fora delas. Consulte [segurança](SECURITY.md).

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>
