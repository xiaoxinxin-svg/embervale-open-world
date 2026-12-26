# Screenshots — TODO (not yet captured)

Real screenshots could not be captured in the build environment: the system
Chromium refuses to start headless (WebGL domain policy) and downloading a
Playwright Chromium was blocked by the proxy. No placeholder/fake images were
created. Capture these from the real running game before submitting:

01-cover.png — village + quest HUD (cover, sorts first)
02-explore.png — exploration / NPC dialogue
03-combat.png — combat (night or Slime King if reachable)

Spec: PNG or JPEG, each <= 256 KiB, long side <= 1280 px, short side >= 480 px.
Suggested: open `game/index.html` in desktop Chrome at 1280x800, screenshot,
then compress/resize to spec and save with the filenames above in this folder.
Then re-run `node main.ts` so `output/dossier.json` lists them.
