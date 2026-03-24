/**
 * Upgrade all image prompts to a cuter, more universal style.
 * Usage: pnpm tsx scripts/upgrade-prompts.ts
 */
import fs from "fs/promises";
import path from "path";

const SCENES_PATH = path.join(process.cwd(), "data/jobs/job-001/scenes.json");

// Consistent style suffix for all prompts
const STYLE = "cute rounded stick figure characters with big expressive eyes, simple black outlines, soft warm pastel background, friendly and approachable illustration style, clean minimal design, no text in image, 1920x1080";

const UPGRADED_PROMPTS: Record<string, string> = {
  "scene-01": `A cute stick figure sitting cross-legged meditating peacefully, a glowing thought bubble above their head with a small brain icon inside, gentle sparkles around them, ${STYLE}`,
  "scene-02": `A cute stick figure looking up confused at a dream cloud, inside the cloud is a blurry faded version of a successful person, a big friendly red X over the cloud, ${STYLE}`,
  "scene-03": `Split scene with a dotted line in the middle, left side a pale ghost-like figure scratching their head looking confused, right side a bright happy stick figure holding a photo album and smiling, ${STYLE}`,
  "scene-04": `A cute stick figure with closed happy eyes and hands clasped together, colorful speech bubbles floating around them with sparkle symbols, dreamy wishful expression, ${STYLE}`,
  "scene-05": `A cute stick figure split by a horizontal wavy line, top half is smiling and giving a thumbs up with a sunny background, bottom half looks worried with hands on cheeks and a darker cloudy background, ${STYLE}`,
  "scene-06": `Close-up of a cute stick figure's face looking sad, surrounded by dark gray whisper clouds, small rain drops falling, gloomy but still adorable expression, ${STYLE}`,
  "scene-07": `A tiny cute stick figure arm-wrestling with a giant friendly stick figure at a small table, the tiny one is sweating and struggling while the giant one smiles effortlessly, ${STYLE}`,
  "scene-08": `A cute stick figure pulling a rope in tug of war, one end tied to a shiny star flag, the other end tied to a heavy anchor on the ground, the figure is being pulled toward the anchor, ${STYLE}`,
  "scene-09": `A large friendly brain shape in the center with cute gear wheels turning inside, arrows coming in from the left with small memory icons, arrows going out to the right with lightbulb icons, ${STYLE}`,
  "scene-10": `A cute nervous stick figure standing behind a podium sweating with wobbly knees, a small audience of round-headed stick figures watching with curious eyes, a spotlight shining down, ${STYLE}`,
  "scene-11": `A cute stick figure looking shocked at a calendar on the wall, the calendar has a big star on one date, alarm bells and warning symbols floating around the figure's head, ${STYLE}`,
  "scene-12": `A cute computer monitor showing a simple interface with a loading bar, a small brain icon as the logo, the screen displays a simple equation with an equals sign between two icons, ${STYLE}`,
  "scene-13": `A cute stick figure standing at a fork in the road, left path is foggy and dark, right path is bright with flowers and sunshine, the figure is pointing toward the bright path, ${STYLE}`,
  "scene-14": `Split scene, left side a cute stick figure struggling to stack blocks that keep falling over with sweat drops, right side the same figure relaxing in a cozy chair flipping through a photo album happily, ${STYLE}`,
  "scene-15": `A cute stick figure with eyes squeezed shut trying hard to think, above their head transparent flickering outlines of a house and car and money that look like fading ghosts, ${STYLE}`,
  "scene-16": `A cute stick figure opening one eye skeptically with a raised eyebrow, the imaginary objects above their head are cracking and falling apart like glass, a small question mark appears, ${STYLE}`,
  "scene-17": `A cute stick figure holding an envelope with both hands and beaming with the biggest smile, warm golden glow surrounding them, tiny hearts and stars floating around, pure joy expression, ${STYLE}`,
  "scene-18": `Split comparison scene, left side a faded pale ghost figure looking uncertain, right side a bright vivid happy stick figure holding a glowing photo, a big checkmark next to the right side, ${STYLE}`,
  "scene-19": `A cute horizontal timeline with an arrow, a stick figure standing at the far right end waving back happily at a smaller version of themselves standing in the middle of the timeline, ${STYLE}`,
  "scene-20": `A cute stick figure sitting on top of a small mountain peak looking down peacefully at a valley below, warm sunset colors in the sky, feeling of accomplishment and calm, ${STYLE}`,
  "scene-21": `A cute stick figure with a gentle smile and a warm-toned thought bubble, inside the bubble is a tiny version of themselves at a desk looking stressed but the bubble has a cozy golden border like a fond memory, ${STYLE}`,
  "scene-22": `A cute stick figure relaxing in a big cozy armchair with eyes closed and a peaceful smile, soft glowing memory bubbles floating around them like soap bubbles, everything feels calm and safe, ${STYLE}`,
  "scene-23": `A cute stick figure holding a big pencil, editing a large page, erasing dark scribbles on one side and drawing bright sunny doodles on the other side, creative and empowering feeling, ${STYLE}`,
  "scene-24": `Three cute floating book icons in a row, a small stick figure wearing round glasses pointing at them with a pointer stick like a friendly teacher, ${STYLE}`,
  "scene-25": `Two panels side by side, left panel shows a small sad stick figure being pointed at by shadows, right panel shows the same scene but now everyone is smiling and hugging with hearts above, an arrow connects the two panels, ${STYLE}`,
  "scene-26": `A cute brain outline with small wires inside being replaced, old dark tangled wires on one side turning into bright glowing neat wires on the other side, transformation feeling, ${STYLE}`,
  "scene-27": `A cute stick figure who has walked past a large wall, now far away looking back at the tiny wall in the distance with a relaxed happy wave, the wall looks small and insignificant, flowers growing on this side, ${STYLE}`,
  "scene-28": `A cute confident stick figure walking toward a bright glowing horizon with arms slightly raised in triumph, behind them a warm path, ahead a beautiful sunrise, feeling of hope and new beginning, ${STYLE}`,
};

async function main() {
  const data = JSON.parse(await fs.readFile(SCENES_PATH, "utf-8"));

  let updated = 0;
  for (const scene of data.scenes) {
    if (UPGRADED_PROMPTS[scene.id]) {
      scene.imagePrompt = UPGRADED_PROMPTS[scene.id];
      updated++;
    }
  }

  await fs.writeFile(SCENES_PATH, JSON.stringify(data, null, 2));
  console.log(`Updated ${updated} image prompts.`);
}

main();
