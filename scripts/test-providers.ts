/**
 * Test script: generates 1 image + 1 TTS to verify API connectivity.
 * Usage: pnpm tsx scripts/test-providers.ts
 */
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import path from "path";
import { generateImage } from "../modules/providers/image/openai-image-provider";
import { generateTTS } from "../modules/providers/tts/openai-tts-provider";

const JOB_DIR = path.join(process.cwd(), "data/jobs/job-001");

async function testImage() {
  console.log("\n=== Testing gpt-image-1 ===");
  const outputPath = path.join(JOB_DIR, "images/test-scene.png");

  await generateImage({
    prompt:
      "Simple black line-art stick figure sitting cross-legged meditating, thought bubble above head with brain icon, soft pink gradient background, minimal clean style, 1920x1080",
    outputPath,
    size: "1536x1024",
    quality: "low",
  });

  console.log(`Image saved: ${outputPath}`);
}

async function testTTS() {
  console.log("\n=== Testing gpt-4o-mini-tts ===");
  const outputPath = path.join(JOB_DIR, "tts/test-scene.mp3");

  await generateTTS({
    text: "Attraction is not imagination. It's memory. And today, I'm going to show you why that changes everything.",
    outputPath,
    voice: "nova",
    speed: 0.95,
    instructions:
      "Speak in a calm, warm, and conversational tone. Like a thoughtful storyteller sharing wisdom with a friend.",
  });

  console.log(`TTS saved: ${outputPath}`);
}

async function main() {
  console.log("Testing OpenAI providers...");
  console.log(`Job dir: ${JOB_DIR}`);

  try {
    await testImage();
  } catch (err) {
    console.error("Image test failed:", err);
  }

  try {
    await testTTS();
  } catch (err) {
    console.error("TTS test failed:", err);
  }

  console.log("\nDone!");
}

main();
