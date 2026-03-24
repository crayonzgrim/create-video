# 데이터 모델 설계 (JSON 파일 기반)

> DB 없이 JSON 파일로 모든 데이터를 관리한다.

## 저장 구조
```
data/
├── topics.json                 # Topic[] 배열
└── jobs/
    └── [jobId]/
        ├── job.json            # Job 상태 + 메타
        ├── script.json         # 대본
        ├── scenes.json         # 씬 분해 결과
        ├── image-prompts.json  # 정제된 이미지 프롬프트
        ├── validation.json     # 검수 결과
        ├── metadata.json       # 유튜브 메타데이터
        ├── images/             # 씬 이미지 파일 (scene-01.png, ...)
        ├── tts/                # TTS 음성 (narration.mp3)
        └── output/             # 최종 산출물 (video.mp4, thumbnail.png)
```

## 1. ContentCategory
```typescript
type ContentCategory =
  | "korean-history"
  | "korean-mythology"
  | "korean-folktale"
  | "world-history"
  | "world-mythology"
  | "world-folktale";
```

## 2. Topic
```typescript
type Topic = {
  id: string;
  category: ContentCategory;
  title: string;
  sourceType: "original" | "public-domain" | "historical";
  language: "ko" | "en";
  status: "idea" | "approved" | "archived";
  createdAt: string;   // ISO 8601
  updatedAt: string;
};
```
저장: `data/topics.json` (배열)

## 3. JobStatus
```typescript
type JobStatus =
  | "queued"
  | "scripted"
  | "scene_split"
  | "images_done"
  | "tts_done"
  | "validated"
  | "rendering"
  | "done"
  | "failed";
```

## 4. Job
```typescript
type Job = {
  id: string;
  topicId: string;
  targetFormat: "long";
  targetDurationSec: number;    // 최소 480 (8분)
  status: JobStatus;
  errorMessage?: string;
  failedStage?: string;
  createdAt: string;
  updatedAt: string;
};
```
저장: `data/jobs/[jobId]/job.json`

## 5. Scene
```typescript
type Scene = {
  id: string;
  jobId: string;
  sceneNumber: number;
  startSec: number;
  endSec: number;
  narration: string;
  subtitle: string;
  visualPrompt: string;
  transition: "fade" | "cut" | "zoom";
  musicMood?: string;
  visualNotes?: string;
  imagePath?: string;
};
```
저장: `data/jobs/[jobId]/scenes.json` (배열)

## 6. RenderAsset
```typescript
type RenderAsset = {
  id: string;
  jobId: string;
  videoPath: string;
  thumbnailPath?: string;
  durationSec: number;
  aspectRatio: "16:9";
  createdAt: string;
};
```
저장: `data/jobs/[jobId]/job.json` 내 `renderAsset` 필드

## 7. YouTubeMetadata
```typescript
type YouTubeMetadata = {
  jobId: string;
  youtubeTitle: string;
  youtubeDescription: string;
  hashtags: string[];
  seoKeywords: string[];
  pinnedComment: string;
  createdAt: string;
};
```
저장: `data/jobs/[jobId]/metadata.json`

## 8. 관계도
```
topics.json
  └── Topic (1) ──→ (N) Job (data/jobs/[jobId]/)
                          ├── job.json (Job + RenderAsset)
                          ├── script.json
                          ├── scenes.json (Scene[])
                          ├── image-prompts.json
                          ├── validation.json
                          └── metadata.json (YouTubeMetadata)
```

## 9. file-store.ts 인터페이스 (예상)
```typescript
// Topic CRUD
getTopics(): Promise<Topic[]>
getTopic(id: string): Promise<Topic | null>
saveTopic(topic: Topic): Promise<void>
deleteTopic(id: string): Promise<void>

// Job CRUD
getJob(jobId: string): Promise<Job | null>
saveJob(job: Job): Promise<void>
listJobs(): Promise<Job[]>

// Pipeline artifacts
saveScript(jobId: string, script: object): Promise<void>
getScript(jobId: string): Promise<object | null>
saveScenes(jobId: string, scenes: Scene[]): Promise<void>
getScenes(jobId: string): Promise<Scene[]>
// ... 나머지 단계도 동일 패턴
```
