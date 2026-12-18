# Story video pipeline (example: "Swapped at First Sight")
Reusable code for the Roblox-style narrated story reels.
- `chars2.js` classic blocky R6 characters (2D faces, decal clothing, dog), `sets.js` props/sets/FX
- `video.html` three.js shots + 2D overlays + word captions (reads `lines.json`)
- `narrate.py` Kokoro TTS narrator "C3": 0.75 am_fenrir + 0.25 am_onyx, faster setup / slower beats; character voices am_michael, af_bella, am_puck
- `music.py` procedural score + SFX + ducked mix -> mix.wav
- `render.mjs` headless Chrome (swiftshader) -> per-shot mp4 at 1080x1920 30fps; `node render.mjs stills T...` for checks, `node render.mjs full [i,j]`
Setup: `npm i three puppeteer-core`; `pip install kokoro-onnx soundfile scipy --break-system-packages`;
model files from https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/ (kokoro-v1.0.onnx, voices-v1.0.bin) into ../tts/ (adjust paths in narrate.py).
Join: concat parts with `-c copy`, add mix.wav with `-map 0:v -map 1:a -c:v copy`.
Rules learned: characters face their walking direction (front is +z, faceTo()); prints only on front decals; check stills of every shot before full render; keep bloom threshold >1.1.
