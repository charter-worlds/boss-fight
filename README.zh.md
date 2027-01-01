<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.md">English</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# Boss战

一款基于回合制的战术工具包，用于地面遭遇战和舰船对决。选择一个位置，改变一个事实，然后比较由此产生的回合。

[在浏览器中游玩](https://charter-worlds.github.io/boss-fight/play/) · [手册](https://charter-worlds.github.io/boss-fight/handbook/) · [GitHub 版本](https://github.com/charter-worlds/boss-fight/releases)

## 两个遭遇战

- **岗哨**. 在枪林弹雨中护送一名工程师穿过水闸。只有当两人一起移动时，盾牌才有效。移动掩体，然后再次尝试穿越。
- **最后的拖曳**. 将一艘打捞驳船穿过正在关闭的闸门。两名船长秘密地制定指令。切断拖曳绳可以挽救拖船，但会牺牲货物。

## 快速上手

在 Windows 或 Linux 系统上使用 Node.js 22.12 或更高版本。安装工具包，然后执行三个命令。第二个命令会读取记录并检查每一回合。

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

在浏览器中打开 `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` 以进行离线游戏。选择一个棋局进行预览，然后提交。保存游戏记录，以便稍后进行分析。打开分析界面可以查看解决方案。

## 工具包

四个工作区共享一个 JavaScript 入口点。使用核心来运行和重播回合，使用地面和舰船规则来定义合法的行动，并使用测试平台来针对固定的对手枚举不同的策略。计数描述了该规则集和对手。人类难度仍然需要进行测试。

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[设计说明](docs/design.md) · [测试](CONTRIBUTING.md) · [更改](CHANGELOG.md)

## 安全与威胁模型

浏览器仅读取您选择的重播文件，并在需要时下载文件。命令行读取参数、标准输入和其软件包版本。游玩不需要帐户、网络访问或更高的权限。没有遥测数据。重播包含公共游戏状态和指令。请勿将私人信息包含在其中。请参阅 [安全](SECURITY.md)。

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>
