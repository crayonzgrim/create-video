import { staticFile } from "remotion";
import scenesData from "../../data/jobs/job-006/scenes.json";

export type SceneData = {
  id: string;
  narration: string;
  textOverlay: string | null;
  duration: number;
  imageSrc: string | null;
  ttsSrc: string | null;
};

const ALL_SCENES = new Set(
  Array.from({ length: 44 }, (_, i) => `scene-${String(i + 1).padStart(2, "0")}`)
);

export function loadOverthinkingScenes(): SceneData[] {
  return scenesData.scenes.map((scene) => ({
    id: scene.id,
    narration: scene.narration,
    textOverlay: null,
    duration: scene.duration,
    imageSrc: ALL_SCENES.has(scene.id)
      ? staticFile(`scenes-overthinking/${scene.id}.png`)
      : null,
    ttsSrc: ALL_SCENES.has(scene.id)
      ? staticFile(`tts-overthinking/${scene.id}.mp3`)
      : null,
  }));
}

export function getOverthinkingTotalFrames(scenes: SceneData[], fps: number): number {
  return scenes.reduce((sum, s) => sum + Math.round(s.duration * fps), 0);
}
