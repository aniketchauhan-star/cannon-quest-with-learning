<div align="center">

# 💥 Cannon Quest, with its learning section

**Balance crowns and gold bars with Zippy first, then load operation orbs into a cannon, fire at the
equation, and free x from its cage.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black)

<img src="art/start_screen/start_mockup.png" width="100%" alt="Cannon Quest title screen: the Cannon Quest logo above a wooden deck, with a teal and gold cannon on the left, a round Play button in the middle and a purple x locked in a golden cage on the right">

</div>

## About

This folder joins two games into one. **Zippy's Crown Quest**
([github.com/aniketchauhan-star/crown-quest](https://github.com/aniketchauhan-star/crown-quest)) is
the learning section, and **Cannon Quest** is the game that follows it. The game opens on the
learning section's own start screen. Tap its **Play** and the learning section plays first: Zippy
swaps crowns for gold bars on a balance, the balance becomes an equation, and the practice
equations follow. When its finale is over, x's question board says two lines, one after the other:
*"We’ve balanced equations to collect crowns."* and *"Now, let’s use what we’ve learned to free x!"*.
Both are voiced from your recording (`recordings/3.mp3`). Then the cannon game starts.

Cannon Quest is a 2D algebra game about solving linear equations. A purple **x** is locked in a
golden cage, inside an equation such as **x + 5 = 7**. The player loads operation orbs (+5, −5, ×3,
÷3 …) into a cannon and fires. Each shot applies its operation to **both whole sides** of the
equation, and when x stands alone the cage bursts open. It is designed for learners aged about
11–15. The learning goal is simple: whatever you do to one side, you do to the other, and you
undo operations in reverse order to isolate x.

## The flow

1. **Start screen:** Zippy's Crown Quest's own. Its opening brings in Zippy, Grumble, the crown
   and the title sign, then its wooden **Play** button. Tap it.
2. **The learning section** plays: Zippy's intro, Levels 1–9 on the balance, the practice
   equations and the finale (Zippy dancing with the crown).
3. When the finale is over, the learning section fades out onto the empty deck. The question board
   says the two lines above, one by one, in your recorded voice.
4. **The cannon game** starts as before: "Welcome to Cannon Quest!", the scene builds itself, the
   spotlight tutorial, then six rounds.
5. **The end screen:** "Quest complete.", x dancing, then three buttons: **Play again**,
   **Replay** and **Home**.

The learning section plays once per visit, like the tutorial: after **Play again** on the end
screen the next game starts straight away, and **Home** opens the Cannon Quest start screen, whose
**Play** goes straight to the cannon game. That start screen is also what shows if the `learning/`
folder is missing. **Replay** brings the learning section back: the screen fades out and the page
starts again on Zippy's start screen, as on the first visit, with only the cannon tutorial left
out. (Without `learning/`, the end screen has no Replay.)

| Shortcut | What it does |
|---|---|
| `index.html?learn=0` | Leaves the learning section out and opens the Cannon Quest start screen (for testing the cannon game) |
| `index.html#L5` | The learning section's Play starts it at a chapter: `intro`, `L1`–`L3`, `L4a`, `L4c`, `L4e`, `L4g`, `L5`–`L9`, `P` (practice), `finale` |

## Highlights

- **Six rounds, easy to hard:** one step (x + 5 = 7, 3x = 18), two steps (2x + 3 = 11,
  x/3 + 2 = 6), then a challenge (2x + 7 = 1, 3(x + 2) = 21)
- **Real algebra on screen.** Each orb splits into two identical terms that land on both sides,
  cancelling terms vanish, and bracket steps are shown simplified. Exact fractions and negatives
  are used, and any route that isolates x is accepted
- **Orbs colour-coded by operation:** + orange, − cyan, × green, ÷ violet, with high-contrast labels
- **Gentle feedback.** A miss is never called "wrong". The first miss gets a retry, and a second
  miss shows the solution step by step
- **A big win moment.** The cage cracks slowly, x bursts out and dances, and the cloud explodes into
  puffs before the next equation forms
- **Spotlight tutorial** on the first screen (equation, cannon, orbs, tap −5, tap FIRE), with a
  hand to show each step and an idle hint after a few seconds
- **Recorded voice-over** with captions that appear word by word, plus recorded CC0 sound effects
  and background music
- **Game feel:** camera lean-ins, screen shake and cannon-blast particles, all built from GSAP
  timelines. Reduced-motion is supported, and slower devices automatically get fewer particles
- **Works offline** from `index.html`, with fonts and sound effects embedded. Every string is
  looked up by key, so the game is ready for translation (`?lan=xx`)

## How to play

1. Press **Play** on Zippy's start screen, play through the learning section, then read the
   equation on the cloud.
2. Tap or drag an orb from the tray into the cannon. Two-socket cannons take two orbs, fired in order.
3. Tap **FIRE**. The orb's operation is applied to both sides of the equation.
4. Get **x** alone to free it from the cage. After six rounds, the quest is complete.

Keyboard: `1`–`8` load an orb, `Backspace` removes the last one, `Enter` fires. In the learning
section, `Enter` or `Space` presses Play and `Esc` pauses it.

## Tech stack

- **HTML5, CSS3 and vanilla JavaScript**, written as source files in `src/` and joined by `build.sh`
- **GSAP 3.15.0**, bundled locally in `libs/` for all animation
- **Web Audio** playback of Opus (`.webm`) sound effects, music and voice clips
- **WebP** sprites and a key-based i18n layer (`js/i18n.js`, `locales/locales.json`)
- **The learning section** runs in a frame over the page (`#learn`, `src/38_learn.js`) and talks to
  the cannon game with `postMessage`. It is its own vanilla JavaScript game, with no build step and
  its own voice clips and sounds
- **Tooling:** Node.js for the build, and Python (Pillow, NumPy, SciPy, OpenCV) with FFmpeg for
  cutting art, voice clips and music

## Run locally

Double-click `index.html`, or in this folder run:

```bash
npx serve .
```

Then open the address it prints. The game is already built. After editing anything in `src/` or
`locales/locales.json`, rebuild with:

```bash
./build.sh
```

The learning section (`learning/`) has no build step: edit it in place (see
[learning/README.md](learning/README.md)).

## Project structure

```
cannon quest with learning/
├── index.html      # the built game page (open this to play)
├── learning/       # the learning section, Zippy's Crown Quest: its own game, played first in a frame
├── js/             # built game script, embedded sound effects, i18n helper
├── libs/           # GSAP, bundled locally
├── locales/        # every on-screen and spoken line, by key (English)
├── assets/         # sprites (WebP), sound effects, music, voice clips and fonts
├── src/            # game source; build.sh joins it into index.html and js/script.js
├── tools/          # scripts that cut sprites, voice clips and the music loop
├── art/            # source art sheets and mockups (not loaded by the game)
├── docs/           # voice-over scripts, design review notes, developer notes
├── recordings/     # the voice recordings the clips are cut from (not loaded by the game)
├── build.sh        # rebuilds the game from src/ and locales/
└── CREDITS.md      # music, sound effect, font and library credits
```

For the full behaviour of every screen, editing tables and asset pipelines, see
[docs/DEVELOPER-NOTES.md](docs/DEVELOPER-NOTES.md). The design review and what changed for each
point are in [docs/DESIGN_REVIEW.md](docs/DESIGN_REVIEW.md).

## Credits

- Design & development: **Aniket Chauhan**, UI/UX Designer & Developer
- Design review feedback: Karan
- Music: "War on Water: Chapter 1" by yd (CC0), mixed with CC0 nature and cannon recordings by
  Joseph Sardin (BigSoundBank)
- Sound effects: CC0 and public-domain recordings from Kenney, rubberduck, BigSoundBank and
  Wikimedia Commons
- Fonts: Poppins and Trig Text (SIL Open Font License), Swifty Math (GUST Font License)
- Animation: GSAP by GreenSock

Full sources and licences are listed in [CREDITS.md](CREDITS.md). The learning section's credits
are in [learning/README.md](learning/README.md).
