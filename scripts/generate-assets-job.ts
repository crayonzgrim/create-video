/**
 * Generate images + TTS for any job.
 * Usage: pnpm tsx scripts/generate-assets-job.ts [jobId] [startScene] [endScene]
 * Example: pnpm tsx scripts/generate-assets-job.ts job-002 1 5
 */
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import fs from "fs/promises";
import path from "path";
import { generateImage } from "../modules/providers/image/openai-image-provider";
import { generateTTS } from "../modules/providers/tts/openai-tts-provider";

const jobId = process.argv[2] || "job-002";
const start = parseInt(process.argv[3] || "1", 10);
const end = parseInt(process.argv[4] || "5", 10);

const JOB_DIR = path.join(process.cwd(), "data/jobs", jobId);

async function main() {
  const scenesData = JSON.parse(
    await fs.readFile(path.join(JOB_DIR, "scenes.json"), "utf-8")
  );
  const jobData = JSON.parse(
    await fs.readFile(path.join(JOB_DIR, "job.json"), "utf-8")
  );

  const scenes = scenesData.scenes.filter(
    (_: unknown, i: number) => i + 1 >= start && i + 1 <= end
  );

  // Determine TTS voice/style from job category
  const isStory = jobData.category === "story-history";
  const ttsVoice = isStory ? "onyx" : "nova";
  const ttsInstructions = isStory
    ? "You are a dramatic storyteller narrating an ancient myth. Speak with gravitas, emotion, and cinematic pacing. Slow down for dramatic moments. Let key sentences breathe. Your voice should feel like a campfire storyteller captivating an audience."
    : "Speak in a calm, warm, and conversational tone. Like a thoughtful storyteller sharing wisdom with a friend. Pace should be relaxed and inviting.";

  console.log(`\n[${jobId}] Generating scenes ${start}–${end} (${scenes.length} scenes)`);
  console.log(`Voice: ${ttsVoice}, Style: ${isStory ? "dramatic" : "conversational"}\n`);

  for (const scene of scenes) {
    const sceneNum = scene.order;

    // --- Image ---
    const imgPath = path.join(JOB_DIR, "images", `${scene.id}.png`);
    try {
      await fs.access(imgPath);
      console.log(`[${sceneNum}] Image: skip (exists)`);
    } catch {
      console.log(`[${sceneNum}] Image: generating...`);
      try {
        await generateImage({
          prompt: scene.imagePrompt,
          outputPath: imgPath,
          size: "1536x1024",
          quality: "medium",
        });
        console.log(`  ✓ Image saved`);
      } catch (err) {
        console.error(`  ✗ Image failed:`, err);
      }
    }

    // --- TTS ---
    const ttsPath = path.join(JOB_DIR, "tts", `${scene.id}.mp3`);
    try {
      await fs.access(ttsPath);
      console.log(`[${sceneNum}] TTS: skip (exists)`);
    } catch {
      console.log(`[${sceneNum}] TTS: generating...`);
      try {
        await generateTTS({
          text: scene.narration,
          outputPath: ttsPath,
          voice: ttsVoice as any,
          speed: 0.95,
          instructions: ttsInstructions,
        });
        console.log(`  ✓ TTS saved`);
      } catch (err) {
        console.error(`  ✗ TTS failed:`, err);
      }
    }

    await new Promise((r) => setTimeout(r, 1000));
  }

  console.log(`\nBatch ${start}–${end} complete!`);
}

main();
