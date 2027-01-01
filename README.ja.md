<p align="center">
  <a href="README.md">English</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# ボス戦

地上戦や艦隊戦で使用できる、ターン制の戦術ツールキット。配置を決め、1つの要素を変更し、その結果として生じるターンを比較します。

[ブラウザでプレイ](https://charter-worlds.github.io/boss-fight/play/)・[ハンドブック](https://charter-worlds.github.io/boss-fight/handbook/)・[GitHub リリース](https://github.com/charter-worlds/boss-fight/releases)

## 2つの戦闘

- **監視小屋**。砲撃を受けながら、エンジニアを水門を越えて護衛します。シールドは、2人の男が一緒に移動している場合にのみ機能します。掩蔽を変更し、再度水門を越えることを試みます。
- **最後の曳航**。サルベージバージを閉鎖中の水門を通過させます。両艦長は秘密裏に指示を決定します。曳航を切り離すことで、バージを救出できますが、その代償として輸送はできなくなります。

## クイックスタート

WindowsまたはLinuxでNode.js 22.12以降を使用してください。ツールキットをインストールし、3つのオーダーをプレイします。2番目のコマンドは、記録を読み戻し、各ターンを確認します。

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

オフラインでプレイするために、ブラウザで`node_modules/@charter-worlds/boss-fight/dist/boss-fight.html`を開きます。プレビューしたいオーダーを選択し、確定します。リプレイを保存して、後で確認できるようにします。分析を開くと、解決策が表示されます。

## ツールキット

4つのワークスペースは、1つのJavaScriptのエントリポイントを共有します。コアを使用してターンを実行およびリプレイし、地上および艦隊のルールを使用して有効なアクションを定義し、ベンチを使用して、固定された相手に対して複数の戦略を試します。カウントは、このルールセットと相手を記述します。人間の難易度は、まだプレイテストが必要です。

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[設計に関する注記](docs/design.md)・[テスト](CONTRIBUTING.md)・[変更点](CHANGELOG.md)

## セキュリティと脅威モデル

ブラウザは、選択したリプレイのみを読み取り、要求に応じてファイルをダウンロードします。CLIは、引数、標準入力、およびパッケージバージョンを読み取ります。プレイには、アカウント、ネットワークアクセス、または特別な権限は必要ありません。テレメトリーもありません。リプレイには、公開されているゲームの状態と指示が含まれます。機密情報はリプレイに含めないでください。[セキュリティ](SECURITY.md)を参照してください。

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>
