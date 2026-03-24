/**
 * Sync scene durations to TTS for any job.
 * Usage: pnpm tsx scripts/sync-durations-job.ts [jobId]
 */
import fs from "fs/promises";
import path from "path";
import { getAudioDurationInSeconds } from "get-audio-duration";

const jobId = process.argv[2] || "job-002";
const JOB_DIR = path.join(process.cwd(), "data/jobs", jobId);
const SCENES_PATH = path.join(JOB_DIR, "scenes.json");
const TTS_DIR = path.join(JOB_DIR, "tts");
const PADDING = 0;

async function main() {
  const scenesData = JSON.parse(await fs.readFile(SCENES_PATH, "utf-8"));
  let updated = 0;

  for (const scene of scenesData.scenes) {
    const ttsPath = path.join(TTS_DIR, `${scene.id}.mp3`);
    try { await fs.access(ttsPath); } catch { continue; }

    const audioDuration = await getAudioDurationInSeconds(ttsPath);
    const newDuration = Math.round((audioDuration + PADDING) * 10) / 10;

    if (newDuration !== scene.duration) {
      console.log(`[sync] ${scene.id}: ${scene.duration}s → ${newDuration}s (audio: ${audioDuration.toFixed(1)}s)`);
      scene.duration = newDuration;
      updated++;
    }
  }

  if (updated > 0) {
    await fs.writeFile(SCENES_PATH, JSON.stringify(scenesData, null, 2));
  }

  const total = scenesData.scenes.reduce((sum: number, s: { duration: number }) => sum + s.duration, 0);
  console.log(`\nUpdated ${updated} durations. Total: ${Math.floor(total / 60)}m ${Math.round(total % 60)}s`);
}

main();
