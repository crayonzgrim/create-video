import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type StorySceneProps = {
  narration: string;
  textOverlay: string | null;
  imageSrc: string | null;
  sceneIndex: number;
  totalScenes: number;
};

export const StoryScene: React.FC<StorySceneProps> = ({
  narration,
  imageSrc,
  sceneIndex,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Ken Burns: slow zoom in over the scene duration
  const scale = interpolate(frame, [0, durationInFrames], [1, 1.08], {
    extrapolateRight: "clamp",
  });

  // Fade in
  const fadeInOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Fade out near the end
  const fadeOutOpacity = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const opacity = fadeInOpacity * fadeOutOpacity;

  return (
    <AbsoluteFill style={{ opacity }}>
      {/* Background */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, #f5e6d0, #f0dcc5, #f5e6d0)",
        }}
      />

      {/* Scene image with Ken Burns */}
      {imageSrc && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${scale})`,
          }}
        >
          <Img
            src={imageSrc}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Placeholder when no image */}
      {!imageSrc && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontSize: 200,
              opacity: 0.15,
              color: "#333",
            }}
          >
            {sceneIndex + 1}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
