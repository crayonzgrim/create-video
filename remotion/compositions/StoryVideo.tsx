import { AbsoluteFill, Audio, Sequence } from "remotion";
import { z } from "zod";
import { StoryScene } from "../components/StoryScene";

const sceneSchema = z.object({
  id: z.string(),
  narration: z.string(),
  textOverlay: z.string().nullable(),
  duration: z.number(),
  imageSrc: z.string().nullable(),
  ttsSrc: z.string().nullable(),
});

export const storyVideoSchema = z.object({
  title: z.string(),
  scenes: z.array(sceneSchema),
  bgmSrc: z.string().nullable().optional(),
  bgColor: z.string().optional(),
});

type Props = z.infer<typeof storyVideoSchema>;

const FPS = 30;

export const StoryVideo: React.FC<Props> = ({
  title,
  scenes,
  bgmSrc,
  bgColor,
}) => {
  let currentFrame = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor ?? "#f5e6d0" }}>
      {/* BGM audio layer */}
      {bgmSrc && (
        <Audio src={bgmSrc} volume={0.15} />
      )}

      {/* Scene sequences — each with its own image + TTS */}
      {scenes.map((scene, index) => {
        const durationInFrames = Math.round(scene.duration * FPS);
        const from = currentFrame;
        currentFrame += durationInFrames;

        return (
          <Sequence
            key={scene.id}
            from={from}
            durationInFrames={durationInFrames}
          >
            {/* Per-scene TTS audio */}
            {scene.ttsSrc && (
              <Audio src={scene.ttsSrc} volume={1} />
            )}
            <StoryScene
              narration={scene.narration}
              textOverlay={scene.textOverlay}
              imageSrc={scene.imageSrc}
              sceneIndex={index}
              totalScenes={scenes.length}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
