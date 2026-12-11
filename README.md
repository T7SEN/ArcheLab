# ArcheLab

Free, fan-made tools for The First Descendant. It's live at [arche-lab.tech](https://arche-lab.tech).

ArcheLab is an unofficial fan site. It isn't affiliated with, endorsed by or sponsored by NEXON, and The First Descendant belongs to NEXON and its licensors.

## What's on it

### Chat message builder

The game's chat accepts color and style tags. The builder writes them, so nobody has to memorize them.

- The editor is drawn as the in-game chat line, so what's typed is the preview.
- A Style panel adds colors, rarity colors, bold, italic, text sizes and icons, Descendant portraits included.
- The counter counts the way the game does, markup included, against its 100-character limit, and marks what the game would cut.
- Copying takes the shorter of the optimized markup and the text as written, since both look the same in game.
- A message can be shared as a link. It lives in the part of the URL after `#`, so it never reaches the server.
- Templates save in the browser, and Ctrl+Z undoes a clear.
- The tags were tested in the game on patch 1.4.5.

### Database

One search across everything, or a browse by category:

- **Equipment:** Descendants and weapons (each with its own page), modules, reactors, external components, fellows, vehicles and mutant cells, with stats at every level, filters and research recipes.
- **Consumables:** materials and cores, with what each one is for, how it's researched and where it drops.
- **Collection:** cosmetics.

### Game info

- This week's Difficulty Level rewards for every battlefield.
- Today's two Infiltration 400 operations and the rotation.
- Active Axion missions and alerts.
- Today's Void Erosion Purge map and the five-map cycle.
- Timers for resets, Wall Crasher and events, shown in local time.

A command palette (Ctrl+K) jumps to any page or piece of equipment from anywhere on the site.

## How it's built

- Next.js 16 and React 19 in TypeScript, with Tailwind CSS 4 and shadcn on Base UI.
- The chat editor runs on ProseMirror. Zod checks the game data when the site builds.
- Every page is static or prerendered. Messages and templates never leave the browser.
- Vitest and fast-check run the unit and property tests. Playwright runs the end-to-end tests in Chromium, with Firefox and WebKit on some of them.
- GitHub Actions runs every check on each push to main, deploys to Vercel, and rebuilds the site weekly so the game data stays fresh. A daily job opens an issue when a check fails or new game news goes up.

## Running it locally

It needs Node.js 26 (see `.node-version`) and pnpm 12.

```sh
pnpm install
pnpm dev          # localhost:3000
pnpm typecheck
pnpm lint
pnpm test         # unit and property tests
pnpm build
pnpm test:e2e     # Playwright, against pnpm start
```

## License

There's no open source license. The code is public to read, and ArcheLab's design, text and code are T7SEN's.
