/**
 * Reads actual TTS audio durations and updates scenes.json to match.
 * Usage: pnpm tsx scripts/sync-durations.ts
 */
import fs from "fs/promises";
import path from "path";
import { getAudioDurationInSeconds } from "get-audio-duration";

const JOB_DIR = path.join(process.cwd(), "data/jobs/job-001");
const SCENES_PATH = path.join(JOB_DIR, "scenes.json");
const TTS_DIR = path.join(JOB_DIR, "tts");

// No padding — scene duration exactly matches TTS length
const PADDING = 0;

async function main() {
  const scenesData = JSON.parse(await fs.readFile(SCENES_PATH, "utf-8"));
  let updated = 0;

  for (const scene of scenesData.scenes) {
    const ttsPath = path.join(TTS_DIR, `${scene.id}.mp3`);

    try {
      await fs.access(ttsPath);
    } catch {
      console.log(`[skip] ${scene.id} — no TTS file`);
      continue;
    }

    const audioDuration = await getAudioDurationInSeconds(ttsPath);
    // Store exact duration rounded to 1 decimal for frame-accurate timing
    const newDuration = Math.round((audioDuration + PADDING) * 10) / 10;

    if (newDuration !== scene.duration) {
      console.log(
        `[sync] ${scene.id}: ${scene.duration}s → ${newDuration}s (audio: ${audioDuration.toFixed(1)}s)`
      );
      scene.duration = newDuration;
      updated++;
    } else {
      console.log(`[ok]   ${scene.id}: ${scene.duration}s matches`);
    }
  }

  if (updated > 0) {
    await fs.writeFile(SCENES_PATH, JSON.stringify(scenesData, null, 2));
    console.log(`\nUpdated ${updated} scene durations.`);
  } else {
    console.log(`\nAll durations already match.`);
  }

  // Print total duration
  const total = scenesData.scenes.reduce(
    (sum: number, s: { duration: number }) => sum + s.duration,
    0
  );
  console.log(`Total video duration: ${Math.floor(total / 60)}m ${total % 60}s`);
}

main();
