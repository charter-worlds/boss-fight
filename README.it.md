<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.hi.md">हिन्दी</a> | <a href="README.md">English</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="docs/mark.png" alt="Boss Fight" width="400"></p>

# Scontro con il boss

Una serie di strumenti tattici a turni per scontri terrestri e duelli navali. Pianifica una mossa, modifica un elemento e confronta i turni risultanti.

[Gioca nel tuo browser](https://charter-worlds.github.io/boss-fight/play/) · [Manuale](https://charter-worlds.github.io/boss-fight/handbook/) · [GitHub versioni](https://github.com/charter-worlds/boss-fight/releases)

## Due scontri

- **La casa di guardia**. Scorta un ingegnere attraverso una chiusa mentre è sotto il fuoco nemico. Uno scudo funziona solo quando i due uomini si muovono insieme. Sposta la copertura e riprova ad attraversare.
- **L'ultima traina**. Porta una chiatta di salvataggio attraverso una chiusa che si sta chiudendo. Entrambi i capitani pianificano gli ordini in segreto. Tagliare la traina può salvare il rimorchiatore, ma a costo della consegna.

## Avvio rapido

Apri il file HTML autonomo da una delle versioni in un browser moderno. La riga di comando richiede Node.js 22.12 o versioni successive su Windows o Linux. Esegui questi comandi in una copia del codice.

```sh
npm ci
npm run build
node src/cli.js play ground engineer guard lift | node src/cli.js replay
node src/cli.js analyze ship
```

Apri `dist/boss-fight.html` per giocare offline. Seleziona un ordine per visualizzarlo in anteprima, quindi conferma. Salva una registrazione per esaminarla in seguito. L'apertura dell'analisi rivela le soluzioni.

## Set di strumenti

I quattro spazi di lavoro condividono un unico punto di ingresso JavaScript. Utilizza il nucleo per eseguire e riprodurre i turni, le regole per gli scontri terrestri e navali per definire le azioni consentite e la "panchina" per elencare le mosse contro un avversario fisso. I conteggi descrivono questo set di regole e l'avversario. Il livello di difficoltà per l'intelligenza artificiale deve ancora essere testato.

```js
import { match, ship } from './src/index.js'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[Note di progettazione](docs/design.md) · [Test](CONTRIBUTING.md) · [Modifiche](CHANGELOG.md)

## Sicurezza e modello di minaccia

Il browser legge solo una registrazione che selezioni e scarica un file su richiesta. La CLI legge gli argomenti, l'input standard e la versione del pacchetto. Il gioco non richiede un account, l'accesso alla rete o autorizzazioni elevate. Nessun tracciamento dei dati. Le registrazioni contengono lo stato del gioco e gli ordini pubblici. Non includere informazioni private. Vedi [sicurezza](SECURITY.md).
