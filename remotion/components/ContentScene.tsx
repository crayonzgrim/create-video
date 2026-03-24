import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

type Props = {
  heading: string;
  content: string;
  sectionIndex: number;
};

const COLORS = ["#4ecdc4", "#45b7d1", "#96ceb4", "#ffeaa7", "#dfe6e9"];

export const ContentScene: React.FC<Props> = ({
  heading,
  content,
  sectionIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const accentColor = COLORS[sectionIndex % COLORS.length];

  const headingSlide = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  const contentOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  const contentY = interpolate(frame, [15, 35], [30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 120,
      }}
    >
      {/* 섹션 번호 */}
      <span
        style={{
          color: accentColor,
          fontSize: 32,
          fontWeight: 700,
          opacity: headingSlide,
          letterSpacing: 4,
          textTransform: "uppercase",
        }}
      >
        Section {sectionIndex + 1}
      </span>

      {/* 제목 */}
      <h2
        style={{
          color: "#ffffff",
          fontSize: 72,
          fontWeight: 800,
          transform: `translateX(${interpolate(headingSlide, [0, 1], [-100, 0])}px)`,
          opacity: headingSlide,
          marginTop: 20,
          marginBottom: 40,
          lineHeight: 1.2,
        }}
      >
        {heading}
      </h2>

      {/* 구분선 */}
      <div
        style={{
          width: interpolate(headingSlide, [0, 1], [0, 200]),
          height: 4,
          backgroundColor: accentColor,
          marginBottom: 40,
        }}
      />

      {/* 본문 */}
      <p
        style={{
          color: "#cccccc",
          fontSize: 42,
          lineHeight: 1.6,
          opacity: contentOpacity,
          transform: `translateY(${contentY}px)`,
          maxWidth: 1400,
        }}
      >
        {content}
      </p>
    </AbsoluteFill>
  );
};
