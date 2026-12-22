# Wakeglass — Send a Mayday in Morse from a sinking ferry | 3 rooms, 9 locks, 46 steps, 4 sea stages, 2 endings and hints after 90 seconds

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/aree0704/wakeglass/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/aree0704/wakeglass/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

At 03:20 the ferry struck a reef. Every passenger is gone, the clock has stopped and a page is missing from the radio log. Who’s still listening?

## Play

Run `node serve.ts --port 8080` with Node 22 and open http://127.0.0.1:8080/ in desktop Chrome with WebGL 2. A static server can also serve `game/` directly. The game runs locally without a build or external resources.

- Hover to highlight an object. Click to investigate. Turn with A and D, arrow keys or the side buttons. Facing the radio, starboard is right, port left and aft behind you.
- Click an inventory icon to read a clue beside the mechanism. Drag the model to rotate it. Choose Combine, then another item. I cycles through the inventory. Esc steps back one layer.
- Click a locker wheel arrow to move one digit. Use the relay keypad or keyboard digits, Backspace and Enter.
- Drag or scroll on the radio dial, click + or − or use the up and down arrows. Tap the brass key or Space for a dot. Hold for at least 240 ms for a dash. The dot and dash buttons, period and hyphen also work. The tape previews each letter. NEXT or Enter seals it. Backspace clears the current group. Key MAYDAY, then the boat’s call sign, then click SEND.
- J opens the operator’s journal. Browse sketches, notes and three radio transmissions. The Sea log tracks changes in this room. Deductions connects the radio clues. The journal holds up to 64 entries on 16 pages plus these two reference pages. J or Esc returns to play.
- H becomes available after 90 seconds without progress. The journal selects a nudge, a pointer and finally an answer for each of 46 steps, with a fresh wait between requests. There are 138 hint texts. M toggles sound.
- The upper left button pauses the game and opens the chapter board. Options offers larger text, reduced motion and high-contrast outlines. Reduced motion stops the roll, swing, lightning and animated camera moves.
- Options → Save & Exit returns to the title. Continue restores the last checkpoint, including water level, items, journal and hints. New Game or chapter replay replaces that checkpoint. Persistence requires browser storage.

## The sea in the room

Each room starts dry. Every four minutes of play and every rejected code raises the water one stage. The ferry lists to starboard. The water stops rising at knee height and you can still finish.

| Stage | Radio room | Chart room | Cargo hold |
| --- | --- | --- | --- |
| Dry | Find the watch keeper | Locate the harbour chart | Listen for a bark |
| Ankle | A torn page floats out from under the locker into inventory | Salt washes off a correction plate | Oil beads on a crate |
| Shin | The swinging lamp exposes a tide mark by the porthole | The depth at Bell appears | Wet tracks point to a letter |
| Knee | The lower relay shorts. Switch to the upper circuit | A port-side lead appears at the hoist | A red mark shows the primer target |

If you open the locker while the room is dry, use **Open scupper** on the water gauge to float out the page immediately. In the hold, priming the pump drains the floor. The journal retains every water clue even if the sea comes back.

## Night crossing

**Radio Room** — A ship-time padlock leads to a relay keypad and one distress transmitter lock. The last order tells you whose call sign belongs after MAYDAY.

**Chart Room** — Carry the blacklight through to the harbour map. The UV beam follows the pointer. The course recorder, depth interlock and signal hoist guide the returning boat around the reef.

**Cargo Hold** — Take the brass key to the crates. Rescue Buoy, prime the bilge pump and balance the raft before releasing the davit brake. An optional letter changes the ending.

Finishing a room unlocks the next one. Three stars require no hints and at most ten minutes. Otherwise, finishing with zero or one hint earns two stars and more hints earn one. The board records the best time, best stars and latest hint count in this browser.

<details>
<summary>Solution route — 46 steps across three rooms, plus one optional letter</summary>

The count covers finds, clue readings, combinations and mechanism settings on the guided route. It excludes navigation, individual digits, individual Morse marks and conditional responses to flooding. Some readings can be skipped on replay.

### Radio Room · 17 steps

1. Read the stopped clock at 03:20.
2. Pick up the radio logbook.
3. Pick up the Morse card.
4. Read the crew board aft.
5. Sign out M. Vale’s watch tag. It matches the log, locker and 03.20 shift.
6. Inspect the starboard barometer. The pressure reading is a decoy.
7. Insert the tag and tap out the retaining pin.
8. Set 320 and pull the shackle to recover the torch.
9. Combine the floating page with the log to seat the relay fuse.
10. Read the starboard tide table for the impact time.
11. Enter east then west, 4726, on the relay keypad.
12. Fit the dry cell to the torch.
13. Find the boat roster to port.
14. Sweep it with UV. The forty survivors took boat 02, MOTH.
15. Tune to 2182 kHz.
16. Key MAYDAY as `-- / .- / -.-- / -.. / .- / -.--`. Seal each letter with NEXT.
17. Key MOTH as `-- / --- / - / ....`, sealing each letter, then send.

### Chart Room · 15 steps

1. Take the sounding book.
2. Reveal the harbour route with UV.
3. Read the North Pass correction on the starboard pilot board.
4. Examine the compass rose on the port wall.
5. Choose East. The West card belongs to the retired South Pass route.
6. Record north, east and south on the compass.
7. Combine the amber filter with the soundings.
8. Set depths 3, 1 and 2 for Bell, Reef and Light in that order.
9. Read the pilot order in your inventory.
10. Examine the signal bell to starboard.
11. Ring three times for the depth at Bell, then pull to trip the line.
12. Search the port flare case.
13. Rig the spare halyard. The pistol is empty.
14. Read the flag dictionary on the aft wall.
15. Translate the pilot order and hoist Red, Gold, Blue.

### Cargo Hold · 14 steps

1. Read the starboard salvage plan.
2. Take the damp waybill aft.
3. Inspect the galley kettle to port.
4. Steam the carbon copies to reconstruct the order of the three front crates.
5. Open the starboard first-aid box.
6. Take the sling for Buoy.
7. Turn the brass key in FOG, the crate between oil and mail. Ignore the spare cases on the side walls.
8. Check Buoy’s collar for the dog’s weight.
9. Read the pump lever instructions.
10. Pack the lever seal with the gauze at first aid.
11. Fill 5, pour into 3, drain 3, transfer the remaining 2, refill 5 and top up 3. Prime with the 4 left in the large tank.
12. Read the raft’s tare plate.
13. Check the crew scales to port for the operator’s weight.
14. Balance 68 + 11 + 24 kg with 64, 32, 4, 2 and 1 kg. Release the raft.

Read Kit’s letter on the port crate before launch for All Aboard. Leaving without the letter gives One Light. The rescue boat returns for Kit, so the launch weight stays the same.

</details>

## Rendering and sound

Three.js surrounds the standing point with procedural steel, timber, linoleum, paper and storm canvases. The room environment, shadow-casting lamps, cool porthole fill and red emergency light illuminate the ferry. The water shader intersects camera rays with the sloping surface, compares the result with scene depth and adds moving ripples, refraction, foam and reflected light. The renderer also draws contact shading, hover outlines, glow, edge smoothing, grain and a vignette. It can lower the 3D resolution on slow devices while keeping the controls sharp. Web Audio oscillators and noise generate rain, hull creaks, key tones, thunder and mechanical clicks.

## Reproduction

- `node tools/shoot.mjs` launches a temporary headless Chromium profile, starts the local server and writes four 1280×800 JPEGs from `shots.json`. Stop other servers on ports 8080 and 9266 first. Adjust the Chromium executable path in the script for another installation.
- The four queries replay real game actions with a fixed seed, simulation time and camera. In order they show shin-deep water, the relay with its watch log, the final dash of MAYDAY with the deduction page and the blacklight chart. The last two filenames are retained from the previous revision. Shot mode leaves saved progress intact.
- `node tools/journal-test.mjs` checks the route, all hint tiers, transmissions, journal capacity, water thresholds, wrong settings and the immediate scupper route.
- `node tools/shoot.mjs test` runs the browser controls in `tools/playtest.mjs` at 1280×720, 1280×800, 1600×900 and 1920×1080. It exercises both endings at 1280 and enlarged text at 1600. The test clock can advance without waiting between interactions.
- `node tools/shoot.mjs live` checks the live animation loop, pause, reload and controls.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes the game, captures and dossier. `bash tools/repeat.sh` compares checksums for two consecutive local outputs.

## Credits and licenses

Game code, procedural artwork, models, puzzles and synthesized audio were made for Wakeglass. See the root LICENSE for the game code.

- Three.js 0.185.0, including RoomEnvironment and RoundedBoxGeometry, MIT. See `game/vendor/LICENSE`.
- Special Elite via Fontsource, Apache License 2.0. See `game/vendor/fonts/special-elite-LICENSE.txt`.
- Caveat via Fontsource, SIL Open Font License 1.1. See `game/vendor/fonts/caveat-LICENSE.txt`.
- IBM Plex Mono via Fontsource, SIL Open Font License 1.1. See `game/vendor/fonts/ibm-plex-mono-LICENSE.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
