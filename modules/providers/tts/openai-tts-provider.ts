import fs from "fs/promises";
import path from "path";
import { getOpenAIKey } from "@/lib/env";

type TTSOptions = {
  text: string;
  outputPath: string;
  voice?: "alloy" | "ash" | "ballad" | "coral" | "echo" | "fable" | "onyx" | "nova" | "sage" | "shimmer";
  speed?: number;
  instructions?: string;
};

export async function generateTTS({
  text,
  outputPath,
  voice = "nova",
  speed = 1.0,
  instructions,
}: TTSOptions): Promise<string> {
  const apiKey = getOpenAIKey();

  const body: Record<string, unknown> = {
    model: "gpt-4o-mini-tts",
    input: text,
    voice,
    speed,
  };

  if (instructions) {
    body.instructions = instructions;
  }

  const response = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`TTS generation failed: ${response.status} ${error}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, buffer);

  return outputPath;
}

export async function generateSceneTTS(
  scenes: Array<{ id: string; narration: string }>,
  jobDir: string,
  options?: {
    voice?: TTSOptions["voice"];
    speed?: number;
    instructions?: string;
  }
): Promise<Map<string, string>> {
  const results = new Map<string, string>();
  const ttsDir = path.join(jobDir, "tts");

  for (const scene of scenes) {
    const outputPath = path.join(ttsDir, `${scene.id}.mp3`);

    // Skip if already generated
    try {
      await fs.access(outputPath);
      console.log(`[skip] ${scene.id} — TTS already exists`);
      results.set(scene.id, outputPath);
      continue;
    } catch {
      // File doesn't exist, generate it
    }

    console.log(`[tts] ${scene.id} — generating narration...`);
    try {
      await generateTTS({
        text: scene.narration,
        outputPath,
        voice: options?.voice ?? "nova",
        speed: options?.speed ?? 0.95,
        instructions:
          options?.instructions ??
          "Speak in a calm, warm, and conversational tone. Like a thoughtful storyteller sharing wisdom with a friend. Pace should be relaxed and inviting.",
      });
      results.set(scene.id, outputPath);
      console.log(`[done] ${scene.id} — saved`);
    } catch (err) {
      console.error(`[error] ${scene.id} — ${err}`);
    }
  }

  return results;
}

export async function generateFullNarration(
  fullText: string,
  outputPath: string,
  options?: {
    voice?: TTSOptions["voice"];
    speed?: number;
  }
): Promise<string> {
  return generateTTS({
    text: fullText,
    outputPath,
    voice: options?.voice ?? "nova",
    speed: options?.speed ?? 0.95,
    instructions:
      "Speak in a calm, warm, and conversational tone. Like a thoughtful storyteller sharing wisdom with a friend. Pace should be relaxed and inviting. Pause naturally between sections.",
  });
}
