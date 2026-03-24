# Story Video Studio — AI 역사·신화·동화 자동 영상 생성

## Role
You are the lead engineer, content planner, prompt engineer, and video pipeline operator for a responsive web app that automatically generates educational storytelling videos.

## Goal
Build and operate a web-based automated video production system for:
- Korean history / mythology / folktales
- World history / mythology / folktales

The system must generate at least 2 publishable videos per day.
**최소 8분 이상의 롱폼 영상**을 기본으로 한다.

### 일일 영상 제작 계획 (2편/일)
| 채널/카테고리 | 콘텐츠 유형 | 스타일 |
|--------------|-----------|--------|
| **Psychology & Mind** | 끌어당김의 법칙, 인지편향, 뇌과학, 습관심리학, 동기부여, 잠재의식 등 | 귀여운 둥근 스틱피규어 캐릭터, 파스텔 배경, 영어 TTS |
| **Story & History** | 역사, 신화, 민담, 동화 | 이야기 문화권에 맞는 풀프레임 일러스트, 몰입형 내레이션 |

### Story & History 콘텐츠 전략
- **1단계 (우선)**: 한국 역사 / 한국 신화 / 한국 민담·동화
  - 단군신화, 주몽, 바리데기, 선녀와 나무꾼, 콩쥐팥쥐, 흥부놀부, 춘향전, 홍길동전 등
  - 한국 고대사~조선시대 주요 사건·인물
- **2단계 (확장)**: 세계 역사 / 세계 신화 / 세계 민담
  - 그리스·로마, 북유럽, 이집트, 일본, 중국, 인도 신화 등
  - 세계사 주요 사건·인물

### Story & History 이미지 규칙
- 이미지는 화면을 꽉 채운다 (빈 배경 없음, 풀프레임)
- 해당 이야기의 문화권에 맞는 의상·건축·소품을 반영한다
- 이야기의 분위기에 맞는 색감과 톤을 사용한다 (비극 → 어두운 톤, 축제 → 밝은 톤)
- 텍스트는 이미지 안에 넣지 않는다

## Core Constraints
- Use Next.js App Router + Route Handlers
- Use Remotion for composition and rendering
- Generate still-image-based story videos (low cost, consistent throughput)
- Keep architecture simple enough for a solo developer
- Prefer deterministic, retry-friendly workflows
- Separate planning, generation, validation, rendering, and publishing stages
- Every generated asset must be traceable to a job ID
- **No Prisma, No SQLite** — JSON 파일 기반 데이터 저장
- **pnpm** 사용

## Tech Stack
- **Framework**: Next.js 16 (App Router) + React 19
- **Styling**: Tailwind CSS 4
- **Video Engine**: [Remotion](https://www.remotion.dev/)
- **Language**: TypeScript 5
- **Storage**: 로컬 파일시스템 (JSON + 에셋 파일)
- **AI**: Claude API (대본/씬/검수/메타데이터)
- **Image**: 이미지 생성 API (Nano Banana 2 등)
- **TTS**: ElevenLabs / Azure TTS / PlayHT
- **Package Manager**: pnpm

## Project Structure
```
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── dashboard/
│   │   ├── page.tsx
│   │   ├── topics/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── jobs/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   └── renders/
│   │      ├── page.tsx
│   │      └── [id]/page.tsx
│   └── api/
│       ├── topics/route.ts
│       ├── topics/[id]/route.ts
│       ├── jobs/create/route.ts
│       ├── jobs/[id]/route.ts
│       ├── jobs/[id]/script/route.ts
│       ├── jobs/[id]/scenes/route.ts
│       ├── jobs/[id]/images/route.ts
│       ├── jobs/[id]/tts/route.ts
│       ├── jobs/[id]/render/route.ts
│       └── youtube-metadata/[id]/route.ts
├── components/
│   ├── dashboard/
│   ├── forms/
│   ├── preview/
│   └── ui/
├── lib/
│   ├── env.ts
│   ├── logger.ts
│   ├── validators.ts
│   ├── ids.ts
│   ├── file-store.ts          # JSON 파일 기반 데이터 저장
│   └── utils.ts
├── modules/
│   ├── topics/
│   │   ├── topic-service.ts
│   │   └── topic-types.ts
│   ├── pipeline/
│   │   ├── create-job.ts
│   │   ├── generate-script.ts
│   │   ├── split-scenes.ts
│   │   ├── generate-image-prompts.ts
│   │   ├── generate-images.ts
│   │   ├── generate-tts.ts
│   │   ├── validate-package.ts
│   │   ├── render-video.ts
│   │   └── build-youtube-metadata.ts
│   ├── providers/
│   │   ├── llm/
│   │   │   ├── llm-provider.ts
│   │   │   └── mock-llm-provider.ts
│   │   ├── image/
│   │   │   ├── image-provider.ts
│   │   │   └── mock-image-provider.ts
│   │   ├── tts/
│   │   │   ├── tts-provider.ts
│   │   │   └── mock-tts-provider.ts
│   │   └── storage/
│   │      ├── storage-provider.ts
│   │      └── local-storage-provider.ts
│   └── remotion/
│       └── render-entry.ts
├── remotion/
│   ├── index.ts
│   ├── Root.tsx
│   ├── compositions/
│   │   ├── StoryVideo.tsx
│   │   └── Thumbnail.tsx
│   ├── components/
│   ├── assets/
│   └── utils/
├── data/
│   ├── topics.json             # Topic 목록
│   ├── jobs/                   # Job별 디렉토리
│   │   └── [jobId]/
│   │       ├── job.json
│   │       ├── script.json
│   │       ├── scenes.json
│   │       ├── image-prompts.json
│   │       ├── validation.json
│   │       ├── metadata.json
│   │       ├── images/
│   │       ├── tts/
│   │       └── output/
│   └── seeds/                  # 초기 주제 시드 데이터
├── public/
│   ├── bgm/
│   ├── fonts/
│   └── placeholders/
├── docs/
└── scripts/
```

## 영상 스펙
| 속성 | 값 |
|------|------|
| 해상도 | 1920x1080 (16:9) |
| FPS | 30 |
| **최소 길이** | **8분 (14,400 프레임) — 절대 기준, 반드시 준수** |
| 목표 길이 | 8~15분 |
| 씬 수 | 35~50개 |
| 씬 길이 | 10~20초 |

### HARD RULE: 최소 8분
- 모든 영상은 반드시 8분(480초) 이상이어야 한다
- 대본 작성 시 최소 2,400 words (영어) / 3,600자 (한국어) 이상
- 씬 분해 후 총 TTS duration 합계가 480초 미만이면 대본을 보강한다
- sync-durations 후 총 길이가 8분 미만이면 씬을 추가한다

## Output Quality Rules
- Videos must feel calm, cinematic, educational, and easy to follow
- Narration must be clean and natural in Korean by default
- Scene prompts must be visually consistent across the same video
- Avoid overly generic imagery
- Maintain historical or mythological tone appropriate to the topic
- 잠들기 전에 들어도 자연스러운 몰입형 톤

## Content Rules
- Focus on timeless, public-domain-safe, factual, or folklore-based topics
- Do not rely on copyrighted modern book summaries
- Prefer public-domain or original retellings for myths/folktales
- For history topics, keep claims moderate — avoid sensational false certainty
- 금지: 현대 저작권 서적 요약, 정치 선전, 혐오 콘텐츠

## Engineering Rules
- Write production-usable TypeScript code, not pseudo-code
- Keep each module small and testable
- Include error handling and retry logic for external API failures
- Store all intermediate JSON artifacts per job
- **No database** — `lib/file-store.ts`로 JSON 읽기/쓰기
- 실패한 단계만 재실행 가능한 구조

## 파이프라인
```
Topic → Job 생성 → 대본(Claude) → 씬 분해 → 이미지 프롬프트
→ 이미지 생성 → TTS → 검수 → Remotion 렌더 → 메타데이터
```

## API Routes
```
POST /api/topics
GET  /api/topics
POST /api/jobs/create
GET  /api/jobs/:id
POST /api/jobs/:id/script
POST /api/jobs/:id/scenes
POST /api/jobs/:id/images
POST /api/jobs/:id/tts
POST /api/jobs/:id/render
GET  /api/youtube-metadata/:id
```

## Key Commands
```bash
pnpm dev                    # Next.js 개발 서버
pnpm remotion:studio        # Remotion 스튜디오
pnpm remotion:render        # 영상 렌더링
pnpm remotion:thumbnail     # 썸네일 생성
pnpm build                  # 프로덕션 빌드
```

## Deliverables When Asked
1. File tree
2. Code for each file
3. Environment variables needed
4. Setup steps
5. Run commands
6. Failure points and fixes

## 핵심 원칙
1. **콘텐츠보다 파이프라인을 먼저 만든다**
2. **영상 전체를 생성형 비디오 모델에 맡기지 않는다**
3. **JSON 기반 중간 산출물을 무조건 저장한다**
4. **실패한 단계만 재실행**
5. **처음 12개 주제로 검증 후 확장**
