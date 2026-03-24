# AI 프롬프트 템플릿

## 1. 대본 + 씬 분해 생성 프롬프트

```
Generate a long-form educational storytelling package.

Input:
- category: {category}
- topic: {topic}
- targetDurationSec: 480~900 (8~15분)
- language: ko
- tone: calm, cinematic, educational
- audience: general public
- format: youtube_long

Output JSON schema:
{
  "title": "",
  "hook": "",
  "summary": "",
  "narrationScript": "",
  "scenes": [
    {
      "sceneNumber": 1,
      "startSec": 0,
      "endSec": 20,
      "narration": "",
      "visualPrompt": "",
      "subtitle": "",
      "transition": "fade|cut|zoom",
      "musicMood": "",
      "visualNotes": ""
    }
  ],
  "tags": [],
  "thumbnailIdeas": []
}

Rules:
- 20 to 40 scenes for 8~15 min video
- each scene 15~30 seconds
- each scene must be visually distinct
- narration must be easy to listen to
- subtitles must be short (1~2 sentences)
- avoid modern slang
- keep tone suitable for bedtime storytelling
- structure: hook → background → main story (3~5 parts) → climax → epilogue + CTA
```

## 2. 이미지 프롬프트 정제 프롬프트

```
Refine the following scene prompts for still-image generation.

Goals:
- consistent visual style across all scenes
- cinematic illustration look
- high detail
- strong composition
- no text in image
- no watermark
- no deformed faces/hands
- historically or culturally respectful styling when relevant

Return JSON:
{
  "styleGuide": {
    "artDirection": "",
    "lighting": "",
    "colorPalette": "",
    "cameraLanguage": "",
    "negativePrompt": ""
  },
  "scenePrompts": [
    {
      "sceneNumber": 1,
      "finalPrompt": "",
      "negativePrompt": ""
    }
  ]
}
```

## 3. 검수 및 자동 수정 프롬프트

```
Review this generated package for production readiness.

Check:
- title clarity
- hook strength in first 15~30 seconds
- narration flow and pacing for 8+ minutes
- factual obviousness issues
- scene pacing (20~40 scenes)
- repetitive visuals
- subtitle readability
- thumbnail attractiveness

Return:
{
  "score": 0,
  "problems": [],
  "fixes": [],
  "revisedTitle": "",
  "revisedHook": "",
  "revisedScenes": []
}
```

## 4. 유튜브 메타데이터 생성 프롬프트

```
Create YouTube metadata for this educational storytelling video.

Output:
{
  "youtubeTitle": "",
  "youtubeDescription": "",
  "hashtags": [],
  "seoKeywords": [],
  "pinnedComment": ""
}

Rules:
- title must be curiosity-driven, not clickbait spam
- description must be concise
- hashtags must be relevant
- keywords must match history / mythology / folktale intent
```
