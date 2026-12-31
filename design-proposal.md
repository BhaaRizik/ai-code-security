# Design proposal

The design gate was delegated to the orchestrator, so this file records the choice and its reasons. The chosen concept is implemented in `source/styles/`.

## Analysis
| Question | Answer |
|---|---|
| Room | University lecture hall, technical audience. They trust precision, sources and readable code. |
| Display | Projector, 50 minutes. Strong value contrast, no thin weights, code at 24px or more. |
| Content | Source code, small diagrams, few charts, seven audience moments. |
| Brand | None. Must differ from `../extra-trees` (white, IBM Plex, black title rule, dark callout boxes). |
| Tone | Calm, exact, inviting. |

## Directions considered
**A. Trace (chosen).** Untrusted data enters from the left edge of the slide as a yellow line and can be followed through code, queries and checks. Cool light ground, white code sheets, Manrope and JetBrains Mono. When the talk addresses the room, the ground turns petrol. It gives the colour system one job: showing what a thing is. Risk: yellow has little contrast on a light ground, so it always carries a dark casing and dark text.

**B. Review copy.** The deck as a marked-up printout: serif text, hand-drawn proof marks, comments in the margin. It suits code review, but it cannot show data moving through a system, and it comes close to the cream-and-serif look we want to avoid.

**C. Test bench.** A dark ground with thin instrument lines and the code as the light source. Strong on a monitor, but in a lit hall a projector turns black into grey, thin coloured code loses contrast, and it leads towards the usual security imagery.

## Why a light ground
A projector can only add light. In a lit hall, dark slides lose their black and coloured text loses its contrast, while dark text on white keeps most of it. For 50 minutes of code, the light ground is safer. The petrol ground appears only on slides with large type.

## Chosen concept
| Token | Light | On ground #E9EFEF | On white code | Petrol ground #0D3B42 |
|---|---|---|---|---|
| ink | #12262B | 13.5 | 15.7 | #F2F8F7, 11.4 |
| muted | #47595E | 6.3 | 7.4 | #B7CDCF, 7.4 |
| input | #835600 | 5.5 | 6.4 | #FFD84A, 8.8 |
| command | #3B4A66 | 7.7 | 8.9 | #C3CFE3, 7.8 |
| weakness | #BE1622 | 5.4 | 6.3 | #FFA9A3, 6.7 |
| checked | #1D4FBF | 6.2 | 7.2 | #A9C4FF, 7.0 |
| tests pass | #2A6A0F | 5.7 | 6.6 | #A9DC84, 7.7 |
| neutral | #4E5D62 | 5.9 | 6.8 | #A6BDC0, 6.2 |
| accent | #0F5F66 | 6.3 | 7.4 | #8FD0D2, 7.0 |

Dark text on the yellow fill has 11.3:1. Red and green become similar for viewers with deuteranopia, so every meaning also has its own shape; checked with a simulation of the samples for slides 5 and 10.

- **Type:** Manrope (titles 750, body 500), JetBrains Mono for code and typed input.
- **Images:** none. Drawings are built from the same lines and squares.
- **Motion:** subtle, fade. Movement is used for the input travelling, not for decoration.

## Samples
- `design-concepts/chosen/previews/slide-01.png` (slide 1)
- `design-concepts/chosen/previews/slide-02.png` (slide 5)
- `design-concepts/chosen/previews/slide-03.png` (slide 10, build 6)
- `design-concepts/chosen/previews/slide-04.png` (slide 13)
- `design-concepts/layouts/previews/contact-sheet.png` (all other layouts)
