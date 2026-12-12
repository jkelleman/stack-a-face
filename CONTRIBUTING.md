# Contributing to Stack-a-Face

Thanks for helping make the internet's best reaction GIFs. Here's how to jump in.

## Ways to help

- **Motion presets.** New ways for faces to enter, wobble or zoom.
- **Stickers.** Original art only: googly eyes, sweat drops, question marks, tiny hockey helmets.
- **Status messages.** Funnier things for the app to say when faces join or get benched.
- **Bugs and accessibility fixes.** Always welcome.

Look for issues labeled `good first issue` if you're new.

## Getting set up

1. Fork the repo and clone your fork.
2. Run `npm install`, then `npm run dev`.
3. Create a branch: `git checkout -b my-change`.
4. Before you open a pull request, run `npm run lint` and `npm run build`. Both should pass.

## Voice and tone

Stack-a-Face talks like the funniest person in the group chat.

- **Short and punchy.** One line beats two. Status messages fit on a phone without wrapping twice.
- **Goofy, never mean.** Jokes are about the situation, never about a person's looks, body or identity.
- **Keep it clean.** Silly sound effects and whoopee cushions are fine. Swearing and gross-out insults aren't.
- **Sports and internet references are welcome.** Hat tricks, penalty boxes, "full squad", "face acquired".
- **Plain words.** Say "pics", "faces" and "stack". Skip technical terms in the interface.
- **Clear when it counts.** Privacy, consent and error messages can be playful, but the meaning comes first.

All interface text lives in the `copy` object in `src/App.tsx`, so you can change words without touching logic.

## Ground rules for art and images

- Only add images you made yourself or that are CC0 (public domain).
- Never add copyrighted characters, logos or screenshots from shows, games or videos.
- Credit every image in [CREDITS.md](CREDITS.md).
- Never add photos of real people to the repo.

## Accessibility checklist

- Every control works with a keyboard and has a visible focus ring.
- Text meets WCAG 2.2 AA contrast in light and dark mode.
- Motion respects `prefers-reduced-motion`.
- Status updates are announced to screen readers through the live region.

## Pull requests

Keep each pull request focused on one change, describe what it does, and add a screenshot or short GIF for anything visual. By contributing, you agree your work is licensed under the [Apache License 2.0](LICENSE).
