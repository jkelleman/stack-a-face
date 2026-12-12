# Stack-a-Face: approach and plan

Stack-a-Face lets anyone pile several faces making the same expression into one animated reaction GIF, in the browser, in about a minute.

## The format

A stacked reaction GIF layers several faces making the same expression into one frame, so a single feeling gets louder with each face. The GIF that inspired the project stacks three cartoon characters and a real dog, all squinting with suspicion.

It works as a reply with no words. People get it in under a second, and the silly tone lets someone push back without starting a fight.

## What makes it work

| Principle | What it means | Why it works |
| --- | --- | --- |
| One expression, repeated | Every face shows the same reaction | Each new face makes the feeling stronger without adding anything new to read |
| Mixed media | Different art styles plus a real photo | The clash feels homemade and absurd; the real face (often a pet) is the surprise |
| Overlapping layers | Faces crowd and cut into each other | Reads as a crowd piling in |
| Scale sets the order | Biggest face first, smaller faces fill the gaps | The eye moves left to right and lands on the surprise last |
| Low-fi GIF look | Grainy, posterized colors | Feels like a shared internet joke |

Tight crops on the eyes and roughly level eye lines make the stack readable at a glance.

## Making one by hand

1. **Pick one expression.** A squint, slow blink, side-eye or jaw drop.
2. **Gather 3 to 5 faces.** Mix styles and include one real photo, such as a pet.
3. **Cut out and crop tight.** Remove backgrounds and crop close to the eyes.
4. **Layer by importance.** Biggest face left or center, surprise face last at lower right.
5. **Add simple motion.** Faces pop in one at a time; hold the full stack about 1 second.
6. **Export.** About 480 px wide, 10 to 15 frames per second, 2 to 4 seconds, under 8 MB.
7. **Share.** Upload to a GIF service and tag it with the expression.

Stack-a-Face automates steps 3 to 6.

## Product principles

- **Joy in under a minute.** The first finished GIF should take less than 60 seconds. Every screen moves people toward the laugh.
- **Safe by default.** No accounts, no uploads, no public gallery of faces, no chat and no tracking. A friendly nudge reminds people to only stack faces of people who are cool with it.
- **Good defaults.** Templates bake in the principles above, so the first result already looks right.
- **Accessible.** Full keyboard control, visible focus, reduced-motion support and suggested alt text with every export.

## Voice and tone

The app talks like the funniest person in the group chat: short, punchy and goofy, never mean. It borrows from sports and internet culture (hat tricks, penalty boxes, "full squad", "face acquired") and keeps everything clean. Privacy and consent messages stay playful, but the meaning always comes first. See [CONTRIBUTING.md](../CONTRIBUTING.md#voice-and-tone) for the full guide.

## Features

| Feature | What it does | Release |
| --- | --- | --- |
| Grab faces | Pick 2 to 6 images; status messages celebrate milestones like a hat trick at 3 faces | Done |
| Face bubbles | Auto-crops each face to a circle or rounded shape, with a manual erase brush | MVP |
| Stack templates | The Pile-On, The Crowd and The Sneak Peek | MVP |
| Layer editing | Drag, resize, rotate and reorder faces; snap guide for the eye line | MVP |
| Motion presets | Pop-In Party, Slow Zoom of Doom and The Head Tilt; hold-time slider | MVP |
| Retro look | Posterize and grain toggle | MVP |
| GIF export | Size presets for group chats and threads, live file-size readout, goal-horn celebration when it's done | MVP |
| Alt text | Suggests a description, such as "Four faces squinting with suspicion" | MVP |
| Whoopee Mode | Optional sound effects in the preview: whoopee cushion on pop-in, buzzer, goal horn | Later |
| Stickers | Original googly eyes, sweat drops, question marks and tiny helmets | Later |
| Meme captions | Big top and bottom text | Later |
| Chaos button | Shuffles the layout and motion for a surprise result | Later |
| Auto background removal | Clean cutouts instead of bubbles | Later |
| MP4 export | Smaller, sharper files, with Whoopee Mode sounds included | Later |
| Video clips as input | Trim a short clip so a face can move | Later |

## Technical approach

Stack-a-Face is a static web app. Every step runs in the browser, so there's no server, no account and no image upload.

```
Grab faces → Face bubbles → Arrange layers → Animate → Encode → Download
```

| Layer | Choice | Notes |
| --- | --- | --- |
| App shell | React, TypeScript, Vite | Scaffolded in this repo |
| Canvas and layers | Konva (react-konva) or plain Canvas 2D | Drag, scale, rotate and layer order |
| Animation | Small keyframe timeline rendering frames to an offscreen canvas | Presets are plain data, easy to contribute |
| GIF encoding | [gifenc](https://github.com/mattdesl/gifenc) | Pure JavaScript, MIT license |
| MP4 encoding (later) | Browser WebCodecs API | No extra dependency |
| Sounds (later) | Web Audio API with original or CC0 sound files | Off by default, with a clear toggle |
| Hosting | GitHub Pages via GitHub Actions | See `.github/workflows/deploy.yml` |

### Licensing note on background removal

The project is licensed Apache-2.0. The best-known in-browser background-removal library, [@imgly/background-removal](https://github.com/imgly/background-removal-js), is AGPL-3.0, which doesn't fit an Apache-licensed app. So the MVP uses face bubbles (crop plus erase brush), and automatic removal comes later with a permissively licensed model.

## Content rights and safety

- Sample art must be original or CC0, credited in [CREDITS.md](../CREDITS.md).
- No copyrighted characters, logos or screenshots in the repo or demos.
- No photos of real people in the repo.
- Templates and presets share layouts and motion only, never images.
- Features built to target or mock real people aren't accepted (see [CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md)).

## Roadmap

1. **MVP:** face bubbles, templates, layer editing, motion presets, GIF export with alt text and the goal-horn celebration.
2. **Polish:** retro look, size presets, accessibility review against WCAG 2.2 AA.
3. **Extra fun:** Whoopee Mode, stickers, meme captions, Chaos button, MP4 export.
