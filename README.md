# Skerry

![Skerry](preview.jpg)

Flashcards that build an island. Every card you study becomes a hexagon of ground, every topic gets a light, and the light grows as you remember its cards over longer gaps. Linked topics are joined by paths and bridges, so the island is also a map of what you know. Nothing sinks if you miss a day.

## Run it

```
npm install
npm run build
npm start        # http://localhost:4338
npm test
```

`site/` is the finished app and can go on any web server. Opening `index.html` straight from the folder does not work: browsers only load the app and keep its data at a real address.

## How it works

- **Scheduling** comes from `ts-fsrs` 6 with the FSRS-6 model, a target of 90% recall, and gaps of at most a year (`src/core/schedule.js`).
- **Land**: the first study of a card gives it a tile. Each day you study a topic adds one tile, plus one more for every eight reviews, up to four a day. Tiles are placed one by one from a seed, so land never moves or goes away (`src/core/island.js`).
- **Plants and lights** follow the longest gap a card was really remembered after. They are never taken back.
- **Cards in**: typing, pasted text, CSV, TSV, Anki "Notes in Plain Text", and Obsidian notes (`Question :: Answer`, or `Q:` and `A:` lines). `[[links]]` between notes become paths.
- **Data** stays in this browser (IndexedDB). There are no accounts and no outside requests. Save a backup from Settings.
- Without WebGL the chart is the only view, and everything else works.

`src/core` is plain logic with no page in it, `src/scene` is the 3D island, `src/ui` is the rest.

The typeface is Ysabeau Office, under the SIL Open Font License (`site/fonts/OFL.txt`).
