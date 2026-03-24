import { AbsoluteFill } from "remotion";
import { z } from "zod";

export const thumbnailSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
});

type Props = z.infer<typeof thumbnailSchema>;

export const Thumbnail: React.FC<Props> = ({ title, subtitle }) => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <h1
        style={{
          color: "#ffffff",
          fontSize: 96,
          fontWeight: 900,
          textAlign: "center",
          lineHeight: 1.2,
          textShadow: "4px 4px 12px rgba(0,0,0,0.8)",
          margin: 0,
        }}
      >
        {title}
      </h1>
      <p
        style={{
          color: "#ffd700",
          fontSize: 48,
          fontWeight: 700,
          textAlign: "center",
          marginTop: 40,
        }}
      >
        {subtitle}
      </p>
    </AbsoluteFill>
  );
};
