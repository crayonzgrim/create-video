import fs from "fs/promises";
import path from "path";
import { getOpenAIKey } from "@/lib/env";

type GenerateImageOptions = {
  prompt: string;
  outputPath: string;
  size?: "1024x1024" | "1536x1024" | "1024x1536";
  quality?: "low" | "medium" | "high";
};

export async function generateImage({
  prompt,
  outputPath,
  size = "1536x1024",
  quality = "medium",
}: GenerateImageOptions): Promise<string> {
  const apiKey = getOpenAIKey();

  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-image-1",
      prompt,
      n: 1,
      size,
      quality,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Image generation failed: ${response.status} ${error}`);
  }

  const data = await response.json();
  const base64 = data.data[0].b64_json;

  if (base64) {
    const buffer = Buffer.from(base64, "base64");
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);
  } else if (data.data[0].url) {
    const imgResponse = await fetch(data.data[0].url);
    const buffer = Buffer.from(await imgResponse.arrayBuffer());
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, buffer);
  }

  return outputPath;
}

export async function generateSceneImages(
  scenes: Array<{ id: string; imagePrompt: string }>,
  jobDir: string,
  options?: { delayMs?: number }
): Promise<Map<string, string>> {
  const results = new Map<string, string>();
  const imagesDir = path.join(jobDir, "images");
  const delayMs = options?.delayMs ?? 2000;

  for (const scene of scenes) {
    const outputPath = path.join(imagesDir, `${scene.id}.png`);

    // Skip if already generated
    try {
      await fs.access(outputPath);
      console.log(`[skip] ${scene.id} — image already exists`);
      results.set(scene.id, outputPath);
      continue;
    } catch {
      // File doesn't exist, generate it
    }

    console.log(`[gen] ${scene.id} — generating image...`);
    try {
      await generateImage({
        prompt: scene.imagePrompt,
        outputPath,
      });
      results.set(scene.id, outputPath);
      console.log(`[done] ${scene.id} — saved to ${outputPath}`);
    } catch (err) {
      console.error(`[error] ${scene.id} — ${err}`);
    }

    // Rate limit delay
    if (delayMs > 0) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }

  return results;
}
