# Stack-a-Face

**Squish a bunch of faces into one legendary reaction GIF.**

Grab 2 to 6 pics of faces making the same expression (the squint, the side-eye, the jaw drop, the "bro what"), and Stack-a-Face piles them into one animated GIF. Every face makes the reaction louder. The last face is usually the dog.

> Demo GIF coming soon. It'll be made from original art only, so the repo stays copyright-clean.

## Why it's fun

- **One face, many faces.** Same expression, stacked up. Each new face hits harder than the last.
- **Pop-in timing.** Faces drop in one at a time, so the joke lands in under 3 seconds.
- **Hat tricks count.** Hit three faces and the app notices.
- **Whoopee Mode (coming soon).** Optional sound effects in the preview. Yes, the sound effects are exactly what you think.

## Your pics stay yours

Everything runs in your browser. No uploads, no accounts, no tracking. Your images never leave your device unless you download the GIF and share it yourself.

Only stack people who are cool with it. Pets always say yes.

## Run it locally

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
git clone https://github.com/jkelleman/stack-a-face.git
cd stack-a-face
npm install
npm run dev
```

Then open the local address Vite prints (it ends in `/stack-a-face/`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run lint` | Checks the code with oxlint |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## What's built and what's next

**Working now:** adding 2 to 6 faces, a rough stacked preview, and benching faces you don't want.

**Up next (MVP):**

- Face bubbles: each face gets cropped tight, with an erase brush for cleanup
- Stack templates: The Pile-On, The Crowd and The Sneak Peek
- Drag, resize, rotate and reorder faces, with an eye-line guide
- Motion presets: Pop-In Party, Slow Zoom of Doom and The Head Tilt
- GIF export sized for group chats and threads, plus suggested alt text and a goal horn when it's done

**Later:** Whoopee Mode, googly-eye and sweat-drop stickers, meme captions, a Chaos button that shuffles your stack, automatic background removal, MP4 export and video clips as input.

See [docs/approach.md](docs/approach.md) for the full plan.

## Contributing

Pull requests are welcome, especially new motion presets, stickers and silly status messages. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md).

## License

[Apache License 2.0](LICENSE). Sample art and third-party credits are in [CREDITS.md](CREDITS.md).
