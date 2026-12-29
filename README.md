# Naija Hustle

A mobile-first 3D life game set in Nigeria. Make your character, choose where you are in life (JAMB, university,
graduate, working, your own business or politics) and hustle in Lagos, Port Harcourt, Abuja, Kano, Enugu or Ibadan:
jobs, school, markets with bargaining, startups, family, friends and everyday city life.

Made by Damani Group. Single-player. Everything runs in the browser: no server, no accounts and no payments. Saves stay on the player's
phone (browser local storage).

## Run it
The game loads its 3D people (`humans.glb`) and scripts from the same folder, so it must be served by a web server,
not opened by double-clicking `index.html`.

- **Replit:** upload the whole folder (keep `lib/` and `licenses/`) and press **Run**. The `.replit` file starts
  `python3 -m http.server 3000`.
- **Your computer:** in this folder run `python3 -m http.server 8000`, then open http://localhost:8000.

Needs a browser with WebGL (any recent phone browser). No internet is needed after the files are on the server:
three.js is bundled in `lib/`.

## Files
- `index.html` — the engine, world, interiors, menus and saves. It loads everything below.
- `lib/` — **three.js r128** (`three.min.js`, `GLTFLoader.js`, `SkeletonUtils.js`) and its MIT licence. If `lib/`
  is missing, the page falls back to the cdnjs/jsDelivr copies.
- `humans.glb`, `humans_lite.glb` — the 3D people (full and lighter version for budget phones).
- Game modules (plain JavaScript, loaded in this order by `index.html`):
  - Language and people: `lang.js` (Pidgin / English / Mixed), `social.js`, `chat.js`, `citylang.js` (Hausa, Igbo,
    Yoruba and PH lines)
  - Shopping and food: `toil.js`, `foodstuff.js`, `supermarket.js`, `jumia.js`, `shopbag.js`
  - Money and careers: `bank.js`, `invest.js`, `careers.js`, `jamb.js`, `startup.js`, `office.js`, `techhub.js`,
    `townhall.js`, `uni.js`
  - City and travel: `street.js`, `markets.js`, `citymap.js`, `map.js`, `airport.js`, `travel.js`, `places.js`,
    `landmarks.js`, `transport.js`, `balogun.js`, `wc.js`, `lagoslife.js`
  - Home and needs: `bath.js`, `life.js`, `kenney-data.js`, `kit.js`, `homekit.js`, `house.js`, `family.js`,
    `needs.js`, `reactions.js`, `mood.js`, `nudge.js`
  - Player and screen: `move.js`, `wardrobe.js`, `crowd.js`, `create.js`, `lifestart.js`, `events.js`, `perf.js`,
    `hudx.js`, `music.js`
  - Help and settings: `guide.js` (first-play guide), `release.js` (talk and local-language settings, credits), `gym.js` · `animdata.js` + `anims.js` (walk/stand/sit moves, Quaternius CC0; Pause → Moves: New/Classic)` · `gym.js` (gym workouts)
- `ASSET_REGISTER.md` — every asset, where it came from and its licence. `licenses/` — the licence files.
- `CLAUDE.md` — detailed development notes.

## In the game
- **First time:** a short guide shows the screen; replay it from ⏸ Pause → 📖 How to play.
- **⏸ Pause:** graphics (Low / Medium / High), joystick speed, Talk (Pidgin / English / Mixed), local languages on or
  off, 📜 Credits, restart, and "I'm stuck".

## Credits and licences
- three.js r128 — MIT licence, © 2010–2021 three.js authors (`lib/three.js-LICENSE.txt`).
- Furniture Kit by Kenney (kenney.nl) — CC0 1.0 (`licenses/kenney-furniture-kit-LICENSE.txt`).
- Characters generated from the MakeHuman base mesh (CC0), with clothes and hair made for this game.
- Everything else (buildings, props, textures, packaging art, sounds and music) is made in code for Naija Hustle.
  Businesses, brands and products in the game are made up.

## Still to check before release
- Local-language lines, prices, landmarks, recipes and university fees: to be checked by people who live there.
- A test on real budget Android phones and iPhones.
- For a commercial release: confirm the MakeHuman CC0 terms and re-download the Kenney models from kenney.nl.
