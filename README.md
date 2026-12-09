# Album Production Diary

Diario di produzione di un album: un sito Next.js che raccoglierà note, sessioni in studio, foto e materiali legati alla realizzazione del disco.

> Nome progetto provvisorio — soggetto a modifica.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) 4
- ESLint 10 + `eslint-config-next`

## Requisiti

- Node.js 20+
- npm

## Avvio in locale

```bash
# installa le dipendenze
npm install

# avvia il server di sviluppo (http://localhost:3000)
npm run dev
```

## Comandi disponibili

| Comando         | Descrizione                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Avvia il server di sviluppo con hot reload    |
| `npm run build` | Crea la build di produzione                   |
| `npm start`     | Avvia la build di produzione                  |
| `npm run lint`  | Esegue ESLint sul progetto                    |

## Variabili d'ambiente

Copia il file di esempio e compila i valori necessari:

```bash
cp .env.example .env.local
```

Nessuna variabile è attualmente richiesta. Non committare mai segreti: usa solo file `.env.local` / variabili d'ambiente.

## Struttura del progetto

```
app/          # route e layout (App Router)
components/   # componenti UI riutilizzabili
lib/          # utility e logica condivisa
content/      # contenuti (testi, metadata del diario)
prisma/       # schema e migrazioni database (non ancora configurato)
public/       # asset statici
```
