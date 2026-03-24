/**
 * Generate images + TTS for scenes in batches.
 * Usage: pnpm tsx scripts/generate-assets.ts [startScene] [endScene]
 * Example: pnpm tsx scripts/generate-assets.ts 1 5
 */
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import path from "path";
import { generateImage } from "../modules/providers/image/openai-image-provider";
import { generateTTS } from "../modules/providers/tts/openai-tts-provider";
import scenesData from "../data/jobs/job-001/scenes.json";

const JOB_DIR = path.join(process.cwd(), "data/jobs/job-001");

const start = parseInt(process.argv[2] || "1", 10);
const end = parseInt(process.argv[3] || "5", 10);

async function main() {
  const scenes = scenesData.scenes.filter(
    (_, i) => i + 1 >= start && i + 1 <= end
  );

  console.log(`\nGenerating assets for scenes ${start}–${end} (${scenes.length} scenes)\n`);

  for (const scene of scenes) {
    const sceneNum = scene.order;

    // --- Image ---
    const imgPath = path.join(JOB_DIR, "images", `${scene.id}.png`);
    console.log(`[${sceneNum}/${end}] Image: ${scene.id}...`);
    try {
      await generateImage({
        prompt: scene.imagePrompt,
        outputPath: imgPath,
        size: "1536x1024",
        quality: "low",
      });
      console.log(`  ✓ Image saved`);
    } catch (err) {
      console.error(`  ✗ Image failed:`, err);
    }

    // --- TTS ---
    const ttsPath = path.join(JOB_DIR, "tts", `${scene.id}.mp3`);
    console.log(`[${sceneNum}/${end}] TTS: ${scene.id}...`);
    try {
      await generateTTS({
        text: scene.narration,
        outputPath: ttsPath,
        voice: "nova",
        speed: 0.95,
        instructions:
          "Speak in a calm, warm, and conversational tone. Like a thoughtful storyteller sharing wisdom with a friend. Pace should be relaxed and inviting.",
      });
      console.log(`  ✓ TTS saved`);
    } catch (err) {
      console.error(`  ✗ TTS failed:`, err);
    }

    // Brief delay between scenes
    await new Promise((r) => setTimeout(r, 1000));
  }

  console.log(`\nBatch ${start}–${end} complete!`);
}

main();
