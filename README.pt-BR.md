<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.md">English</a>
</p>

<p align="center"><img src="docs/mark.png" alt="Boss Fight" width="400"></p>

# Batalha contra o chefe

Um conjunto de ferramentas de táticas por turnos para combates terrestres e duelos de naves. Escolha uma posição, altere um fator e compare os resultados em cada turno.

[Jogue no seu navegador](https://charter-worlds.github.io/boss-fight/play/) · [Manual](https://charter-worlds.github.io/boss-fight/handbook/) · [Lançamentos de GitHub](https://github.com/charter-worlds/boss-fight/releases)

## Dois confrontos

- **A casa de guarda**. Escorte um engenheiro através de uma comporta sob fogo. Um escudo só funciona enquanto os dois homens se movem juntos. Mova a cobertura e tente atravessar novamente.
- **O último reboque**. Leve uma barcaça de salvamento através de uma comporta que está a fechar. Ambos os capitães planeiam as ordens em segredo. Cortar o reboque pode salvar o rebocador, mas ao custo da entrega.

## Início rápido

Abra o ficheiro HTML independente de um lançamento num navegador moderno. A linha de comandos requer o Node.js 22.12 ou superior no Windows ou Linux. Execute estes comandos num diretório de trabalho.

```sh
npm ci
npm run build
node src/cli.js play ground engineer guard lift | node src/cli.js replay
node src/cli.js analyze ship
```

Abra `dist/boss-fight.html` para jogar offline. Selecione uma ordem para pré-visualizá-la e, em seguida, confirme. Guarde uma repetição para analisá-la mais tarde. A análise revela soluções.

## Conjuntos de ferramentas

Os quatro espaços de trabalho partilham um único ponto de entrada JavaScript. Utilize o núcleo para executar e repetir os turnos, as regras terrestres e de naves para definir as ações permitidas e o banco de testes para enumerar as jogadas contra um oponente fixo. As contagens descrevem este conjunto de regras e o oponente. O nível de dificuldade humano ainda precisa de ser testado.

```js
import { match, ship } from './src/index.js'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Notas de design](docs/design.md) · [Testes](CONTRIBUTING.md) · [Alterações](CHANGELOG.md)

## Segurança e modelo de ameaças

O navegador lê apenas uma repetição que você seleciona e faz o download de um ficheiro quando solicitado. A CLI lê argumentos, entrada padrão e a versão do pacote. O jogo não requer uma conta, acesso à rede ou permissões elevadas. Sem telemetria. As repetições contêm o estado público do jogo e as ordens. Mantenha informações privadas fora delas. Veja [segurança](SECURITY.md).
