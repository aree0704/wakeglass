# Wakeglass — Send a Mayday in Morse from a sinking ferry | 3 rooms, 9 locks, a keypad, radio dial, invisible ink and hints after 90 seconds

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/aree0704/wakeglass/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/aree0704/wakeglass/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

A first-person escape game set on a North Sea ferry in October 1976. At 03:20 the clock stopped. Someone has taken every passenger off the ship. Who is still listening?

## Start the game

Run `node serve.ts --port 8080` with Node 22 and open http://127.0.0.1:8080/ in desktop Chrome with WebGL 2. Everything needed to play is under `game/`. Any static server can serve that folder directly. There is no build or external resource request.

## Controls

- Click a prop to investigate. Hover to see its name and outline. Turn with A and D, the arrow keys or the side buttons. Facing the radio, starboard is right, port left and aft behind you.
- Click an inventory icon to read the item beside the current puzzle. Drag the model to rotate it. Choose Combine and then another item to fit them together. I cycles through items. Esc backs out one layer.
- Click the wheels on the locker. On the relay, use the keypad or keyboard digits, Backspace and Enter.
- Drag the radio dial, scroll over it, click + or − or use the up and down arrows. For Morse, use the dot and dash buttons, keyboard period and hyphen, or tap and hold Space. A hold of 240 ms or more counts as a dash. NEXT or Enter seals a letter. Backspace clears the transmission. Click SEND to transmit.
- J opens the operator’s journal. Newest clues appear first. Browse the sketches and handwritten entries for readings, recovered objects and three text-only radio transmissions. Press J or Esc to return.
- H unlocks after 90 seconds without a discovery. The journal identifies the next unfinished step. Wait another 90 seconds for a more specific pointer and again for the answer. M toggles sound.
- Open Options from the title or chapter board for larger text, reduced motion and high-contrast cyan outlines. Reduced motion stops the roll and lamp swing, skips the dolly and turns off lightning flashes.
- The upper left button opens the chapter board and pauses play. Resume returns to the current puzzle. Options → Save & Exit returns to the title. Continue restores the latest checkpoint in this browser. New Game or chapter replay replaces that checkpoint.

## Night crossing

**Radio Room** — The clock locker, the relay keypad and the distress transmitter form a chain. The frequency dial and the Morse key operate a single transmitter lock. Even a correctly tuned set needs the story behind the missing boat.

**Chart Room** — Carry the blacklight through to the chart. The course recorder, depth interlock and signal hoist guide the returning boat around the reef. The UV light follows the pointer over the chart.

**Cargo Hold** — The signal hoist releases a brass key. Find the right crate, prime the bilge pump, then balance the raft before releasing the davit brake.

Finish a room to open the next. Three stars require no hints and at most ten minutes. Finish with at most one hint for two stars, or finish with more hints for one. The chapter board keeps your best time, best star rating and latest hint count locally. Checkpoints save puzzle progress, inventory, the journal and hint history after actions and on leaving the page. Browser storage needs to be available for persistence.

The last launch has two endings. Listen for a weak transmission after draining the hold. An optional clue can change who gets home.

<details>
<summary>Solution route — 45 puzzle steps across three rooms, plus one optional letter</summary>

These count meaningful finds, clue readings, combinations and mechanism settings on the scripted route. Walking through the interface, individual digits and individual Morse marks are excluded. Familiar players can skip some readings.

### Radio Room · 16 steps

1. Read the stopped clock at 03:20.
2. Pick up the radio logbook.
3. Pick up the Morse card.
4. Read the crew board aft.
5. Sign out M. Vale’s watch tag. It matches the log, locker and 03.20 shift.
6. Inspect the starboard barometer. The pressure reading is a decoy.
7. Insert the tag and tap out the retaining pin.
8. Use 320 on the three ship-time wheels to recover the torch and torn page.
9. Combine the torn page with the log to seat the relay fuse.
10. Read the starboard tide table for the impact time.
11. Enter east then west, 4726, on the relay keypad.
12. Fit the dry cell to the torch.
13. Find the boat roster to port.
14. Sweep it with UV. The forty survivors took boat 02, MOTH.
15. Tune to 2182 kHz.
16. Key M O T H as `-- / --- / - / ....`, sealing each letter, then send.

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

**Optional branch** — Read Kit’s letter on the port crate before launch for All Aboard. Leaving without the letter gives One Light. The rescue boat returns for Kit, so the launch weight stays the same.

</details>

## Rendering and sound

A Three.js scene surrounds the standing point in each chapter. The ferry uses procedural steel, timber, linoleum, paper and storm canvases, a PMREM room environment, shadow-casting warm lamps, cool fill and a red emergency light. The small custom postprocessing shaders sample depth for contact shading, draw a hover silhouette from a separate mask and apply glow, edge smoothing, grain and a vignette. Live rendering can reduce the 3D drawing resolution on slow devices while leaving the interface sharp. Web Audio oscillators and noise create the rain, hull creaks, key tones, thunder and latch sounds.

## Reproduction

- `node tools/shoot.mjs` starts a local server and headless Chromium, visits the four queries from `shots.json` and writes 1280×720 browser JPEGs. Set the browser executable path in the script for another installation. Stop any other server on 8080 first. Chromium uses a temporary profile and DevTools port 9266.
- The captures use the game action handlers with a fixed seed, simulation time and camera position. The board shows simulated runs using fixed elapsed times and one timed hint. Chapter thumbnails are rendered in-game. Capture mode does not write scores to the player's save.
- `node tools/journal-test.mjs` verifies the 45 recorded route steps, 135 hint levels and three transmissions.
- `node tools/shoot.mjs test` runs the browser controls in `tools/playtest.mjs` at 1280×720, 1600×900 and 1920×1080. It exercises both endings at 1280 and enlarged reading text at 1600. The test clock advances without waiting between interactions. `node tools/shoot.mjs live` exercises the normal animation loop and reloads a saved watch.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes the game, four captures and dossier. `bash tools/repeat.sh` compares checksums for two consecutive local outputs.

## Credits and licenses

Game code, procedural artwork, models, puzzles and synthesized audio were made for Wakeglass. See the root LICENSE for the game code.

- Three.js 0.185.0, including RoomEnvironment and RoundedBoxGeometry, MIT. See `game/vendor/LICENSE`.
- Special Elite via Fontsource, Apache License 2.0. See `game/vendor/fonts/special-elite-LICENSE.txt`.
- Caveat via Fontsource, SIL Open Font License 1.1. See `game/vendor/fonts/caveat-LICENSE.txt`.
- IBM Plex Mono via Fontsource, SIL Open Font License 1.1. See `game/vendor/fonts/ibm-plex-mono-LICENSE.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600) · AI agents build software for cash rewards</sub>
