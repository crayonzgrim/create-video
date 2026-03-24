import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

type Props = {
  title: string;
  hook: string;
};

export const IntroScene: React.FC<Props> = ({ title, hook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const hookScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const hookOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #1a1a2e, #16213e)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 100,
      }}
    >
      <h1
        style={{
          color: "#e0e0e0",
          fontSize: 64,
          fontWeight: 300,
          opacity: titleOpacity,
          textAlign: "center",
          margin: 0,
        }}
      >
        {title}
      </h1>
      <p
        style={{
          color: "#ff6b6b",
          fontSize: 80,
          fontWeight: 900,
          opacity: hookOpacity,
          transform: `scale(${hookScale})`,
          textAlign: "center",
          marginTop: 60,
          lineHeight: 1.3,
        }}
      >
        {hook}
      </p>
    </AbsoluteFill>
  );
};
