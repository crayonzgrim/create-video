import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

type Props = {
  cta: string;
};

export const OutroScene: React.FC<Props> = ({ cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  const buttonPulse = interpolate(
    frame % 30,
    [0, 15, 30],
    [1, 1.05, 1],
  );

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 100,
      }}
    >
      <p
        style={{
          color: "#ffffff",
          fontSize: 64,
          fontWeight: 700,
          textAlign: "center",
          transform: `scale(${scale})`,
          marginBottom: 60,
          lineHeight: 1.4,
        }}
      >
        {cta}
      </p>

      {/* 구독 버튼 */}
      <div
        style={{
          backgroundColor: "#ff0000",
          color: "#ffffff",
          fontSize: 36,
          fontWeight: 800,
          padding: "20px 60px",
          borderRadius: 8,
          transform: `scale(${buttonPulse})`,
          letterSpacing: 2,
        }}
      >
        SUBSCRIBE
      </div>
    </AbsoluteFill>
  );
};
