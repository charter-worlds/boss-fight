<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.md">English</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# Scontro con il boss

Una serie di strumenti tattici a turni per scontri terrestri e duelli navali. Pianifica una mossa, modifica un elemento e confronta i turni risultanti.

[Gioca nel tuo browser](https://charter-worlds.github.io/boss-fight/play/) · [Manuale](https://charter-worlds.github.io/boss-fight/handbook/) · [GitHub versioni](https://github.com/charter-worlds/boss-fight/releases)

## Due scontri

- **La casa di guardia**. Scorta un ingegnere attraverso una chiusa mentre è sotto il fuoco nemico. Uno scudo funziona solo quando i due uomini si muovono insieme. Sposta la copertura e riprova ad attraversare.
- **L'ultima traina**. Porta una chiatta di salvataggio attraverso una chiusa che si sta chiudendo. Entrambi i capitani pianificano gli ordini in segreto. Tagliare la traina può salvare il rimorchiatore, ma a costo della consegna.

## Avvio rapido

Utilizza Node.js versione 22.12 o successiva su Windows o Linux. Installa il toolkit e esegui tre sequenze di mosse. Il secondo comando rilegge la sequenza e verifica ogni mossa.

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

Apri `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` in un browser per giocare offline. Seleziona una sequenza di mosse per visualizzarla in anteprima, quindi conferma. Salva una partita per analizzarla in seguito. L'analisi della partita rivela le soluzioni.

## Set di strumenti

I quattro spazi di lavoro condividono un unico punto di ingresso JavaScript. Utilizza il nucleo per eseguire e riprodurre i turni, le regole per gli scontri terrestri e navali per definire le azioni consentite e la "panchina" per elencare le mosse contro un avversario fisso. I conteggi descrivono questo set di regole e l'avversario. Il livello di difficoltà per l'intelligenza artificiale deve ancora essere testato.

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Note di progettazione](docs/design.md) · [Test](CONTRIBUTING.md) · [Modifiche](CHANGELOG.md)

## Sicurezza e modello di minaccia

Il browser legge solo una registrazione che selezioni e scarica un file su richiesta. La CLI legge gli argomenti, l'input standard e la versione del pacchetto. Il gioco non richiede un account, l'accesso alla rete o autorizzazioni elevate. Nessun tracciamento dei dati. Le registrazioni contengono lo stato del gioco e gli ordini pubblici. Non includere informazioni private. Vedi [sicurezza](SECURITY.md).

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>
