# Naija Hustle: asset register

Last updated: 29 December 2026 (Quaternius animation clips added; three.js bundled in lib/; credits screen added)

## Rules

- No paid assets and no paid services.
- Nothing is loaded from outside URLs while the game runs.
- Every brand on packaging, signs and posters is invented. No real brand names, logos or trade dress are used.

## Assets in this build

| Asset | Where it lives | Source | Creator | Licence | Attribution | Commercial use |
|---|---|---|---|---|---|---|
| FreshMart supermarket interior: walls, tiled floor, glass shopfront, sliding doors, signs, posters, LED lights | `supermarket.js` (built in code) | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Gondola shelving, end caps, price strips, wall shelving | `supermarket.js` | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Product packaging, 38 product types (rice, garri, beans, semo, cereal, noodles, bread, oil, palm oil, drinks, water, milk, tins, cartons, toiletries, cleaning products, chocolate, perfume, hampers, frozen chicken/fish) | `supermarket.js`: art drawn on canvas at runtime | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Fresh produce: tomatoes, peppers, onions, oranges, garden eggs, limes, pineapples, watermelons, yams | `supermarket.js` | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Glass-door drinks fridges, chest freezers, produce crates and stands, bakery rack | `supermarket.js` | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Checkout counters, conveyor belts, barcode scanners, tills, card machines, shopping bags | `supermarket.js` | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Shopping baskets and trolleys | `supermarket.js` | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Till beep sound | `supermarket.js` (generated with WebAudio) | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Human characters (`humans.glb`) | `humans.glb` | Generated from the MakeHuman base mesh, plus in-house clothes and hair | Naija Hustle character generator | MakeHuman exports are CC0 (check before commercial release) | Not required under CC0 | Yes, under CC0 |
| Family parlour furniture: sofa and armchair (`loungeSofa`), coffee table (`tableCoffee`), TV unit (`cabinetTelevisionDoors`), TV (`televisionModern`), speakers (`speaker`), dining table (`table`), display cabinet (`bookcaseClosedWide`), floor lamp (`lampRoundFloor`), plants (`pottedPlant`, `plantSmall1`) | `kenney-data.js` (39 GLB models embedded) | Kenney Furniture Kit, https://kenney.nl/assets/furniture-kit | Kenney (kenney.nl) | CC0 1.0 (`licenses/kenney-furniture-kit-LICENSE.txt`) | Not required (credit given anyway) | Yes |
| Retrieval note for the Kenney models | Copied unchanged from the npm package `cortico-world-coo-room-3d@1.2.2` (folder `web/models`), whose LICENSE.txt names Kenney's Furniture Kit and CC0 | Kenney | Kenney (kenney.nl) | CC0 1.0 | Not required | Yes. For a commercial release, swapping in files downloaded directly from kenney.nl is a sensible extra check. |
| Parlour decor: terrazzo floor, rug, curtains and lace, louvre windows with burglar bars, view outside, ceiling fan, standing fan, wall clock, family photos, calendar, Mama's pot, food flask, plates, cushions (Ankara prints), newspaper, fruit bowl, dining chairs | `homekit.js` (built in code) | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Materials applied to the Kenney models (wood grain, velvet, leather, Ankara, linen, metals, glass) | `kit.js` (textures drawn on canvas) | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Contact shadows, paved compound, interior backdrop | `kit.js`, `index.html` | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |
| Universal Animation Library 1 (Standard) — Walk_Formal_Loop, Idle_Loop, Sitting_Idle_Loop, Jog_Fwd_Loop | Retargeted offline to our MakeHuman rigs (`tools/anim/bake.py`, `export.py`) → `animdata.js` (rotations only, ~14 KB); played by `anims.js`. UAL 2 downloaded too, not used yet | quaternius.com | Quaternius | CC0 1.0 (`licenses/Quaternius-UAL-License.txt`) | None required; credited in 📜 Credits anyway | Yes |
| Clothing fabrics (Ankara, Adire, Aso-oke, lace, George, Kente, everyday prints) | Painted in code by `fabrics.js`; original designs in the style of each cloth | Damani Group / made in code | — | n/a (our own) | n/a | Yes |
| three.js r128 + GLTFLoader + SkeletonUtils | Bundled in `lib/` (from the npm package `three@0.128.0`); cdnjs/jsDelivr only as a fallback if `lib/` is missing | threejs.org | three.js authors | MIT (`lib/three.js-LICENSE.txt`, also `licenses/three.js-LICENSE.txt`) | Keep the MIT notice; shown in the game's 📜 Credits | Yes |
| Background music (Afrobeats-style songs) and street sounds | `music.js`, `street.js` (played live with WebAudio, no audio files) | Original, procedural | Built for Naija Hustle | Project-owned | None needed | Yes |

## Third-party asset libraries (Kenney, Quaternius, Poly Pizza, Sketchfab)

This workspace's network blocks kenney.nl, quaternius.com, poly.pizza and sketchfab.com directly. The Kenney Furniture Kit models above came through the public npm registry instead; see the retrieval note.

To add one later, download it (GLB/glTF) and put it in the project. Add a row to the table above with the original URL, creator, licence and attribution text. Only use files that are clearly CC0 or CC-BY with commercial use allowed.

## Performance notes (supermarket)

These were measured in a headless Chromium with **software rendering (SwiftShader, no GPU)** at 390×844, device pixel ratio 1.5. That is much slower than any real phone. Use the numbers to compare one setting against another, not as real phone frame rates.

| Version | Draw calls | Triangles | Frames/s (software) |
|---|---|---|---|
| Old box supermarket | 236 | 113k | 11.8 |
| FreshMart, Low | 168 | 271k | 11.0 |
| FreshMart, Medium (default) | 193 | 315k | 4.8 |
| FreshMart, High | 190 | 396k | 3.8 |

Optimisations already in place:

- One instanced mesh per product type.
- Static furniture merged by material, which cut draw calls by about 55%.
- Shared geometry, materials and textures.
- Matte surfaces use cheaper (Lambert) materials.
- Shelf depth, product density, shopper count, point lights, shadows and pixel ratio all scale with the graphics setting.
- Ceiling lights only appear in close view.
- The interior is built the first time you walk in, not at load time.

Still to do: test on a real budget Android phone and an iPhone.

## Performance notes (family parlour)

Same software-rendering test as above.

| Version | Draw calls | Triangles | Frames/s (software) |
|---|---|---|---|
| Old box parlour | 72 | 105k | 8.7 |
| New parlour | 116 | 107k | 5.7 |
