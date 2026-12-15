// Entry gate: 1-1000 characters.
// Verified locally: entry.txt matches the line above.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "FACE LOCK: \"Mara, 28, oval face, warm olive skin, dark brown almond eyes, straight brows, small mole left cheek, chin-length black bob, gold hoop earrings\" — paste verbatim every time, never paraphrase. STYLE+LIGHT LOCK: \"soft 2D storybook, muted teal/amber palette, clean ink outlines, warm window key light from left, cool rim light, gentle grain.\" TEMPLATE: [FACE LOCK], [outfit slot], [pose slot], [scene slot], [camera slot: close-up/medium/wide], [STYLE+LIGHT LOCK], same character sheet reference. SCENES: 1) Mara in yellow raincoat, laughing, rainy market, medium shot. 2) Mara in chef whites, tasting soup, cozy kitchen, close-up. 3) Mara in astronaut suit, floating, teal cabin, wide shot. CHECKLIST: mole side correct? bob length same? earrings present? palette teal/amber? key light left? If any fails, regenerate with locks first in prompt.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
