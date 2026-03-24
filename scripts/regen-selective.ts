/**
 * Regenerate specific assets selectively.
 * Usage: pnpm tsx scripts/regen-selective.ts
 */
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import path from "path";
import { generateImage } from "../modules/providers/image/openai-image-provider";
import { generateTTS } from "../modules/providers/tts/openai-tts-provider";
import scenesData from "../data/jobs/job-001/scenes.json";

const JOB_DIR = path.join(process.cwd(), "data/jobs/job-001");

async function main() {
  // Scene 06: regenerate TTS only
  const scene06 = scenesData.scenes.find((s) => s.id === "scene-06")!;
  console.log("[scene-06] Regenerating TTS...");
  await generateTTS({
    text: scene06.narration,
    outputPath: path.join(JOB_DIR, "tts/scene-06.mp3"),
    voice: "nova",
    speed: 0.95,
    instructions:
      "Speak in a calm, warm, and conversational tone. Like a thoughtful storyteller sharing wisdom with a friend. Pace should be relaxed and inviting. Maintain consistent volume throughout.",
  });
  console.log("[scene-06] TTS done");

  // Scene 07: regenerate image only
  const scene07 = scenesData.scenes.find((s) => s.id === "scene-07")!;
  console.log("[scene-07] Regenerating image...");
  await generateImage({
    prompt: scene07.imagePrompt,
    outputPath: path.join(JOB_DIR, "images/scene-07.png"),
    size: "1536x1024",
    quality: "low",
  });
  console.log("[scene-07] Image done");

  console.log("\nAll done!");
}

main();
