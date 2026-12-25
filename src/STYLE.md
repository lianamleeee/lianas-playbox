# Liana’s Playbox style guide

Make choosing an activity feel like opening a toy box. A child should recognize the theme from the picture, understand the challenge in one sentence, and be able to open the activity by tapping anywhere on its card.

## Visual choices

| Element | How to use it |
| --- | --- |
| Warm paper `#FFFAF0` | Give the headline and main illustration room to breathe. |
| Ink `#20213D` | Use for text, rounded outlines and hard shadows that fall down and to the right. |
| Yellow `#FFD342` | Give both browse buttons equal size and weight. Use yellow for the selected collection and the next action on a card. |
| Pink `#FF93B9` | Highlight the surprise button and add playful accents. |
| Sky blue `#D9EFFF` | Use behind the collection with a light dot pattern and wavy paper edges. |
| Fredoka | Set bold headings and medium-weight button labels. Reserve the multicolored lettering for “play!” |
| Nunito | Use for the instructions and prompts. Keep the main text at least 16px. |

## A new activity

1. Add a cover to [Covers.tsx](shared/Covers.tsx) and its name to the `covers` object. Use the 360 × 200 drawing area, rounded ink outlines, one large subject and a few supporting details. Reuse [Toys.tsx](shared/Toys.tsx) for recurring shapes. Pick a silhouette that distinguishes the activity from its neighbors.
2. Set the cover name, pastel background color and invitation in [puzzles.ts](puzzles/puzzles.ts) or [games.ts](games/games.ts). A prompt like “Can you find all 21 flowers?” gives kids a small challenge. Put printing details in the preview.
3. Follow the [project guide](../README.md) for the actual print files. Check the unfiltered collection, the appropriate filter, search and the preview on a phone and desktop.

## Interaction

The opening illustration and “Surprise me!” both choose a category with equal probability, then pick one item from it. Cards lift when hovered and controls press down when activated. Keep motion brief and respect reduced motion preferences. All choices should work by touch and keyboard. A puzzle and its answer key should each print on a single US Letter page without site controls.
