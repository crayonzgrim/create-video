import { staticFile } from "remotion";
import scenesData from "../../data/jobs/job-002/scenes.json";

export type SceneData = {
  id: string;
  narration: string;
  textOverlay: string | null;
  duration: number;
  imageSrc: string | null;
  ttsSrc: string | null;
};

// All 40 scenes
const ALL_SCENES = new Set(
  Array.from({ length: 40 }, (_, i) => `scene-${String(i + 1).padStart(2, "0")}`)
);

export function loadDangunScenes(): SceneData[] {
  return scenesData.scenes.map((scene) => ({
    id: scene.id,
    narration: scene.narration,
    textOverlay: scene.textOverlay ?? null,
    duration: scene.duration,
    imageSrc: ALL_SCENES.has(scene.id)
      ? staticFile(`scenes-dangun/${scene.id}.png`)
      : null,
    ttsSrc: ALL_SCENES.has(scene.id)
      ? staticFile(`tts-dangun/${scene.id}.mp3`)
      : null,
  }));
}

export function getDangunTotalFrames(scenes: SceneData[], fps: number): number {
  return scenes.reduce((sum, s) => sum + Math.round(s.duration * fps), 0);
}
