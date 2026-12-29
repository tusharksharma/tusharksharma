# Animated graphics for full-screen films

Tushar said "i loved the new animations" on December 28, 2026, after the chili onion chicken film. Use this style for long-form films that have any landscape footage. Presentation-style films (portrait footage only) keep their own rules.

The look, motion, sounds and joke approach below are what he liked. The exact numbers are what that film used. Treat them as starting points, not limits he set.

## The idea

Each graphic reacts to the words being said at that moment. It adds a label, a number or a joke. It does not repeat the sentence. Think of a funny friend adding notes to the video.

- That film had 102 graphics in 8:11, about one every 4 to 5 seconds, including the five film clip labels.
- Most stayed up 2 to 4 seconds. The average was about 3.
- Mix useful graphics (timer, temperature, checklist) with jokes. Don't use the same kind several times in a row.
- Leave gaps. Let the first sizzle, the pan toss and the bite play with little or nothing on screen.

## Which graphic to use

| When the narration has | Use | Example from the film |
| --- | --- | --- |
| A name or tip | `tag` | DAN-O'S OUTLAW, FLAT = MORE CRUST |
| Something to point at | `arrow` | TONIGHT, pointing at the big bowl |
| A number | `count` | 0 to 70 LB LOST |
| A list | `lst` | Salt, onion powder and garlic powder, each checked off as it is said |
| Short steps | `steps` | SNIP, MELT, TOSS |
| Cooking or resting time | `ring` | 4:30 MINUTES |
| A temperature | `thermo` | Climbs to 165 and gets a check mark |
| Time passing | `clock` | Spins from 2:49 PM to 6:09 PM |
| A correction or comeback | `strike` | SPRINKLE crossed out, LANDSCAPE pops in |
| A punchline | `stamp` | STILL ASKED, DO NOT WASH |
| Food or a person "talking" | `bubble` | "Excuse me, I'm the pie." |
| A question typed or spoken | `search` | The real "Okay Google" question |
| Right way and wrong way | `pans` | SPACE and TOO TIGHT |
| A real sound | `wave` | REAL SIZZLE |
| A level going up or down | `meter` | PATIENCE drops to 0% |
| Jobs or roles | `badges` | NAPKIN BOSS, WATER POURER, FORK INSPECTOR |
| The adult plate at the end | `nutri` | Calories and macros count up |

One-off jokes are in the code too: `cal`, `flash`, `poke`, `school`, `split`, `boxes` and `eq`. Use them as models for new ones. Write new jokes for every recipe. Don't reuse the last film's lines.

## Look

- Cream cards `#FFFAF0`, lime `#D8F36A` for the good or main point, red `#C83A2C` for numbers and stamps, warm black text, soft shadow, rounded corners.
- Barlow Condensed ExtraBold in capitals. Usually 1 to 4 words.
- Compact cards over the moving food. No side panels and no full-screen text pages.

## Motion

- Start about 0.08 seconds before the matching words. List items and second jokes wait for their own words.
- Cards spring in with a small bounce and tilt, float slightly while they are up, then shrink away in 0.2 seconds.
- Stamps slam in from large to small.
- Something inside the card should move too: the number counts, the ring fills, the check draws itself, the line crosses out.

## Sound

- One soft, original sound per graphic: pop for cards, ticks for counting and lists, thud for stamps and cross-outs, ding for search and nutrition, clicking for the clock.
- Keep every effect well under the voice. Film clip labels are silent.

## Placement

- Look at the real frame before choosing a spot. Keep food, hands and faces clear for the whole time the graphic is up, not only on its first frame.
- Check for overlaps with other graphics and with the subscribe and save graphics.
- After the render, view one frame for every graphic. In the chili onion film this caught cards sitting on food, hands and faces.

## Truth rules

- Use numbers from the narration, the footage or the published recipe only. Obvious jokes such as "99+ corners" are fine.
- No calories or protein on the kids' side.
- Don't show a temperature as a real reading if the footage doesn't show it. In the film, 165 was the target from the recipe.

## Color

- Keep the camera footage as filmed. No added warmth or red.
- In an HDR film, convert only the graphics. White cards were set to 400 nits. The pot pie film's 203 looked gray.
- Label the finished file correctly and compare it with the camera originals in a player that reads color labels.

## Using the code

The scripts are in [`../scripts/animated-graphics/`](../scripts/animated-graphics/) in this skill.

1. Get word times for the approved narration and save them as `timeline.json`.
2. Write a new plan like `example-plan.py`. It has all 102 lines from the chili onion film.
3. Make a preview set:

```bash
python3 animated_graphics.py timeline.json plan.py OUTDIR 1280 30
```

4. After approval, use `3840 60` for the final. For an 8-minute film the 4K set takes about 3.4 GB of temporary space.

5. Make the matching sound track. The number is the film's length in seconds:

```bash
python3 graphic_sounds.py OUTDIR/overlays.json 491.09 sounds.wav
```

6. Lay each graphic over the film at the time and position in `overlays.json`, then mix `sounds.wav` under the voice.

`animated_graphics.py` writes one see-through video per graphic, plus `overlays.json` with each one's start time, position and sound. It warns about graphics that overlap or run off screen. It does not know where the food is, so still check the frames.
