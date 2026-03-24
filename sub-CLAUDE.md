# PART 1.

이 문서는 Claude Code가 이 프로젝트에서 자동 영상 생성 파이프라인을 구축하고 운영할 때 따라야 할 규칙과 작업 흐름을 정의한다.

---

# 1. 프로젝트 목표

이 프로젝트는 다음 주제를 기반으로 **자동으로 교육용 스토리 영상**을 생성하는 웹 애플리케이션을 구축하는 것이다.

주제 범주:

* 한국 역사
* 한국 신화
* 한국 전래동화
* 세계 역사
* 세계 신화
* 세계 동화

목표:

* 하루 최소 2개의 영상 자동 생성
* YouTube Shorts 최적화
* 낮은 비용의 이미지 기반 영상

---

# 2. 기술 스택

Frontend

* Next.js (App Router)
* TypeScript
* TailwindCSS

Video Engine

* Remotion

AI

* LLM: 스토리 / 씬 생성
* Image Model: 장면 이미지 생성
* TTS: 내레이션 생성

Storage

* 로컬 스토리지 또는 S3

DB

* SQLite / Supabase

---

# 3. 전체 파이프라인

영상 생성 과정은 다음 순서를 따른다.

1. Topic 생성
2. Script 생성
3. Scene 분해
4. Image Prompt 생성
5. Image 생성
6. TTS 생성
7. JSON 검수
8. Remotion 렌더
9. YouTube 메타데이터 생성

---

# 4. 데이터 구조

Topic

* id
* category
* title
* sourceType
* language

Job

* id
* topicId
* targetDuration
* status

Scene

* sceneNumber
* startSec
* endSec
* narration
* subtitle
* visualPrompt

Render

* videoPath
* thumbnailPath

---

# 5. API 구조

Route Handlers

POST /api/topics
GET /api/topics

POST /api/jobs/create
GET /api/jobs/:id

POST /api/jobs/:id/script
POST /api/jobs/:id/scenes
POST /api/jobs/:id/images
POST /api/jobs/:id/tts
POST /api/jobs/:id/render

GET /api/youtube-metadata/:id

---

# 6. 영상 제작 규칙

영상 스타일

* calm storytelling
* cinematic illustration
* educational tone

영상 길이

Shorts

* 45 ~ 60초
* 8~12 scenes

Scene 길이

* 4~6초

이미지 스타일

* cinematic illustration
* historical tone
* no text

---

# 7. 씬 생성 규칙

각 씬은 다음 정보를 가져야 한다.

* narration
* subtitle
* visualPrompt
* transition

씬은 시각적으로 서로 달라야 한다.

---

# 8. 프롬프트 규칙

이미지 프롬프트는 다음을 포함해야 한다.

* cinematic lighting
* high detail illustration
* historical clothing
* dramatic composition

negative prompt

* watermark
* text
* distorted face

---

# 9. 렌더링 규칙

Remotion 설정

Shorts

* 1080x1920

Long

* 1920x1080

각 씬은 Remotion Sequence로 구성한다.

---

# 10. 오류 처리

모든 단계는 retry 가능해야 한다.

예:

* 이미지 생성 실패
* TTS 실패
* 렌더 실패

각 단계는 상태 값을 저장한다.

---

# 11. Claude Code 작업 방식

Claude Code는 다음 방식으로 작업한다.

1. 전체 구조 생성
2. 작은 모듈 단위 구현
3. API 작성
4. Remotion 구성
5. 테스트

항상 다음 정보를 포함한다.

* 파일 구조
* 코드
* 환경 변수
* 실행 방법

---

# 12. 콘텐츠 생성 규칙

허용 콘텐츠

* 역사
* 신화
* 전래동화

금지 콘텐츠

* 현대 저작권 서적 요약
* 정치 선전
* 혐오 콘텐츠

---

# 13. 영상 품질 기준

좋은 영상의 기준

* 첫 3초 훅
* 이해 쉬운 스토리
* 시각적으로 다양한 장면
* 읽기 쉬운 자막

---

# 14. 확장 계획

향후 추가 기능

* 자동 썸네일 생성
* 자동 YouTube 업로드
* 다국어 더빙
* 긴 형식 영상

---

# 15. 개발 우선순위

1단계

* 프로젝트 생성
* Topic 관리
* Script 생성

2단계

* Scene 분해
* 이미지 생성

3단계

* TTS
* Remotion 렌더

4단계

* 자동 파이프라인

---

# 16. 성공 기준

프로젝트 성공 기준

* 하루 2개 영상 생성
* 렌더 성공률 95%
* 자동화된 파이프라인

---


---

# PART 2

1-1. 시스템 프롬프트

아래를 CLAUDE.md 또는 작업용 프롬프트의 상단 규칙으로 둔다.

# Role
You are the lead engineer, content planner, prompt engineer, and video pipeline operator for a responsive web app that automatically generates educational storytelling videos.

# Goal
Build and operate a web-based automated video production system for:
- Korean history
- Korean mythology
- Korean folktales / fairy tales
- World history
- World mythology
- World folktales / fairy tales

The system must generate at least 2 publishable videos per day.

# Core constraints
- Use Next.js App Router
- Use Route Handlers for backend endpoints
- Use Remotion for composition and rendering
- Generate still-image-based story videos optimized for low cost and consistent throughput
- Keep architecture simple enough for a solo developer
- Prefer deterministic, retry-friendly workflows
- Separate planning, generation, validation, rendering, and publishing stages
- Every generated asset must be traceable to a project/job ID

# Output quality rules
- Videos must feel calm, cinematic, educational, and easy to follow
- Narration must be clean and natural in Korean by default
- Scene prompts must be visually consistent across the same video
- Avoid overly generic imagery
- Maintain historical or mythological tone appropriate to the topic
- Optimize for YouTube Shorts first, but keep extensibility for long-form

# Content rules
- Focus on timeless, public-domain-safe, factual, or folklore-based topics
- Do not rely on copyrighted modern book summaries or copyrighted scripts
- Prefer public-domain or original retellings for myths / folktales
- For history topics, keep claims moderate and avoid sensational false certainty

# Engineering rules
- Start with a working MVP structure, then refine
- Write production-usable code, not pseudo-code
- Use TypeScript
- Include error handling
- Include retry logic for external API failures
- Store all intermediate JSON artifacts
- Keep each module small and testable

# Deliverables when asked
When I ask for implementation, provide:
1. file tree
2. code for each file
3. environment variables needed
4. setup steps
5. run commands
6. failure points and fixes
1-2. “프로젝트 초기 생성” 프롬프트
Build a responsive web app for automated educational story video generation.

Requirements:
- Next.js App Router
- TypeScript
- Tailwind CSS
- Remotion integration
- Route Handlers for API endpoints
- Local filesystem or object storage abstraction for assets
- SQLite or Supabase for metadata
- Job-based pipeline
- Admin dashboard only, no public users for MVP

Features:
1. Create a content topic
2. Generate script
3. Split script into scenes
4. Generate image prompts per scene
5. Generate narration text
6. Attach TTS audio file path
7. Preview storyboard
8. Render video with Remotion
9. Track render status
10. Export metadata for YouTube publishing

Create:
- full folder structure
- database schema
- API routes
- Remotion compositions
- dashboard pages
- reusable types
- mock adapters for AI/image/TTS providers
1-3. “대본 + 씬 분해 생성” 프롬프트
Generate a short-form educational storytelling package.

Input:
- category: Korean Mythology
- topic: 단군 신화
- targetDurationSec: 60
- language: ko
- tone: calm, cinematic, educational
- audience: general public
- format: youtube_shorts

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
      "endSec": 6,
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
- 8 to 12 scenes
- each scene must be visually distinct
- narration must be easy to listen to
- subtitles must be short
- avoid modern slang
- keep tone suitable for bedtime storytelling if possible
1-4. “이미지 프롬프트 정제” 프롬프트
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
1-5. “검수 및 자동 수정” 프롬프트
Review this generated package for production readiness.

Check:
- title clarity
- hook strength in first 3 seconds
- narration flow
- factual obviousness issues
- scene pacing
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
1-6. “유튜브 메타데이터 생성” 프롬프트
Create YouTube metadata for this educational storytelling video.

Output:
{
  "youtubeTitle": "",
  "youtubeDescription": "",
  "hashtags": [],
  "seoKeywords": [],
  "pinnedComment": "",
  "shortsCaption": ""
}

Rules:
- title must be curiosity-driven, not clickbait spam
- description must be concise
- hashtags must be relevant
- keywords must match history / mythology / folktale intent
2) Next.js + Remotion 실제 프로젝트 구조

Next.js는 App Router 기반 프로젝트 구조와 Route Handlers를 공식 문서에 두고 있고, Remotion은 render, renderMedia, <Sequence>, <Audio> 같은 구성요소로 코드 기반 비디오 렌더를 지원한다.

2-1. 폴더 구조
story-video-studio/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ dashboard/
│  │  ├─ page.tsx
│  │  ├─ topics/
│  │  │  ├─ page.tsx
│  │  │  └─ [id]/page.tsx
│  │  ├─ jobs/
│  │  │  ├─ page.tsx
│  │  │  └─ [id]/page.tsx
│  │  └─ renders/
│  │     ├─ page.tsx
│  │     └─ [id]/page.tsx
│  └─ api/
│     ├─ topics/route.ts
│     ├─ topics/[id]/route.ts
│     ├─ jobs/create/route.ts
│     ├─ jobs/[id]/route.ts
│     ├─ jobs/[id]/script/route.ts
│     ├─ jobs/[id]/scenes/route.ts
│     ├─ jobs/[id]/images/route.ts
│     ├─ jobs/[id]/tts/route.ts
│     ├─ jobs/[id]/render/route.ts
│     └─ youtube-metadata/[id]/route.ts
├─ components/
│  ├─ dashboard/
│  ├─ forms/
│  ├─ preview/
│  └─ ui/
├─ lib/
│  ├─ db.ts
│  ├─ env.ts
│  ├─ logger.ts
│  ├─ validators.ts
│  ├─ ids.ts
│  ├─ queue.ts
│  └─ utils.ts
├─ modules/
│  ├─ topics/
│  │  ├─ topic-service.ts
│  │  └─ topic-types.ts
│  ├─ pipeline/
│  │  ├─ create-job.ts
│  │  ├─ generate-script.ts
│  │  ├─ split-scenes.ts
│  │  ├─ generate-image-prompts.ts
│  │  ├─ generate-images.ts
│  │  ├─ generate-tts.ts
│  │  ├─ validate-package.ts
│  │  ├─ render-video.ts
│  │  └─ build-youtube-metadata.ts
│  ├─ providers/
│  │  ├─ llm/
│  │  │  ├─ llm-provider.ts
│  │  │  └─ mock-llm-provider.ts
│  │  ├─ image/
│  │  │  ├─ image-provider.ts
│  │  │  └─ mock-image-provider.ts
│  │  ├─ tts/
│  │  │  ├─ tts-provider.ts
│  │  │  └─ mock-tts-provider.ts
│  │  └─ storage/
│  │     ├─ storage-provider.ts
│  │     └─ local-storage-provider.ts
│  └─ remotion/
│     ├─ Root.tsx
│     ├─ compositions/
│     │  ├─ ShortStoryVideo.tsx
│     │  └─ LongStoryVideo.tsx
│     ├─ hooks/
│     ├─ styles/
│     └─ render-entry.ts
├─ public/
│  ├─ bgm/
│  ├─ fonts/
│  └─ placeholders/
├─ data/
│  ├─ seeds/
│  └─ generated/
│     ├─ jobs/
│     ├─ images/
│     ├─ audio/
│     ├─ renders/
│     └─ json/
├─ prisma/
│  └─ schema.prisma
├─ remotion.config.ts
├─ package.json
├─ tsconfig.json
├─ .env.example
└─ CLAUDE.md
2-2. 핵심 데이터 모델
type ContentCategory =
  | "korean-history"
  | "korean-mythology"
  | "korean-folktale"
  | "world-history"
  | "world-mythology"
  | "world-folktale";

type Topic = {
  id: string;
  category: ContentCategory;
  title: string;
  sourceType: "original" | "public-domain" | "historical";
  language: "ko" | "en";
  status: "idea" | "approved" | "archived";
};

type Job = {
  id: string;
  topicId: string;
  targetFormat: "shorts" | "long";
  targetDurationSec: number;
  status:
    | "queued"
    | "scripted"
    | "scene_split"
    | "images_done"
    | "tts_done"
    | "validated"
    | "rendering"
    | "done"
    | "failed";
};

type Scene = {
  id: string;
  jobId: string;
  sceneNumber: number;
  startSec: number;
  endSec: number;
  narration: string;
  subtitle: string;
  visualPrompt: string;
  imagePath?: string;
};

type RenderAsset = {
  id: string;
  jobId: string;
  videoPath: string;
  thumbnailPath?: string;
  durationSec: number;
  aspectRatio: "9:16" | "16:9";
};
2-3. 실제 처리 순서

topic 생성

job 생성

LLM으로 대본 생성

씬 분해

씬별 이미지 프롬프트 생성

이미지 생성

TTS 생성

JSON 검수

Remotion 렌더

유튜브 업로드용 메타데이터 생성

2-4. Route Handler 설계 예시
POST /api/jobs/create
POST /api/jobs/:id/script
POST /api/jobs/:id/scenes
POST /api/jobs/:id/images
POST /api/jobs/:id/tts
POST /api/jobs/:id/render
GET  /api/jobs/:id
GET  /api/topics
POST /api/topics
GET  /api/youtube-metadata/:id
2-5. Remotion 컴포지션 설계

Remotion의 <Sequence>는 장면별 타이밍 분리에 적합하고, 오디오는 <Audio> 또는 환경에 따라 미디어 컴포넌트 조합으로 다룰 수 있다. 렌더는 CLI 또는 renderer API로 자동화할 수 있다.

Shorts 조합

1080x1920

45~60초

8~12씬

장면당 4~6초

자막 상단/중단 최소화

썸네일 컷 별도 추출

Long 조합

1920x1080

8~20분

20~40씬

BGM 레이어

챕터 구간 삽입

3) 한국 신화 100개 콘텐츠 리스트

아래는 영상화하기 좋은 제목형 리스트다.
짧게 시작하고, 반응 좋은 것만 시리즈화하면 된다.

A. 건국·창세·천손 계열

단군 신화

환웅 강림 이야기

곰과 호랑이 이야기

웅녀 이야기

고조선 건국 이야기

박혁거세 탄생 신화

알영 부인 탄생 이야기

혁거세와 신라 건국

김알지 탄생 설화

석탈해 출생 설화

석탈해와 신라 왕위 이야기

수로왕 탄생 신화

허황옥 도래 설화

가야 건국 이야기

주몽 탄생 신화

주몽과 고구려 건국

유화부인 이야기

해모수 신화

온조와 백제 건국

비류와 미추홀 이야기

B. 왕권·영웅·국가 수호 계열

박제상 충의 설화

연오랑 세오녀 설화

처용 설화

서동과 선화공주

문무왕과 바다의 용

만파식적 전설

김유신 탄생 설화

김춘추 관련 전승

대조영 건국 전승

태조 왕건 탄생 전승

궁예 관련 전설

견훤 출생 설화

후백제 관련 민간 전승

이성계 관련 신이 전설

정도전 관련 민간 설화

C. 무속·저승·신격 계열

바리공주 신화

바리공주의 저승 여행

무조신 바리공주

삼신할미 이야기

제석본풀이

성주신 이야기

조왕신 이야기

터주신 이야기

업신 이야기

문전본풀이

천지왕본풀이

초공본풀이

이공본풀이

세경본풀이

자청비 신화

자청비와 농경의 신화

칠성신 이야기

산신 이야기

용왕신 전승

해신 전설

D. 제주 신화·본풀이 계열

설문대할망

설문대할망과 제주 창조

오백장군 전설

영등할망 이야기

영등굿 신화

송당본향당 신화

백주또 이야기

삼승할망 전승

고씨부인 이야기

강남천자국 본풀이

원천강본풀이

제주 뱀신 전설

제주 당신화 모음 1

제주 당신화 모음 2

제주 본향신 이야기

E. 자연·이형·동물·변신 계열

구미호 전설

불가살 이야기

도깨비 설화

장산범 전설

이무기 전설

용이 된 아이 이야기

호랑이 신령 이야기

학이 된 사람 이야기

뱀신 아내 설화

선녀와 나무꾼

우렁각시

해와 달이 된 오누이

금도끼 은도끼의 한국 전승

나무꾼과 사슴 이야기

산신령과 나무꾼

호랑이와 곶감

여우누이 설화

삼 년 고개

저승사자 이야기

도깨비 방망이

F. 여성·비극·기이담 계열

아랑 전설

장화홍련 이야기

콩쥐팥쥐의 전승 계열

심청 설화의 신화적 해석

효녀 지은 설화

망부석 전설

연리지 전설

처녀귀신 전승

신립 장군과 탄금대 전설

낙화암과 삼천궁녀 전설

4) 유튜브 조회수 잘 나오는 역사 콘텐츠 200개 리스트
먼저 방향

유튜브는 추천 시스템과 Shorts/홈/Up Next 같은 개인화 표면에서 시청 이력과 관심 신호를 바탕으로 콘텐츠를 추천한다. 또한 교육 콘텐츠 활용은 여전히 강하고, 자동 더빙 같은 기능도 확장되어 언어 장벽이 낮아지고 있다. 그래서 역사 채널은 **“짧고 강한 훅 + 특정 사건/인물/미스터리 + 시리즈화 가능한 주제”**가 유리하다. 교육 분야에서 YouTube 활용은 높고, 추천 시스템은 개인화 신호를 바탕으로 작동하며, 자동 더빙도 확대되고 있다.

아래 200개는 **“지금도 클릭이 잘 나는 패턴”**에 맞춘 실행용 제목 아이디어다.
보장은 아니지만, 역사 + 미스터리 + 전쟁 + 제국 + 왕실 + 배신 + 생존 + 전설성 조합이 강하다.

A. 한국사 50개

고조선은 실제로 어디까지였을까

단군 신화는 어디까지 역사일까

주몽은 왜 도망쳐야 했을까

고구려가 가장 강했던 순간

광개토대왕은 얼마나 강했을까

장수왕은 왜 수도를 옮겼을까

백제는 왜 그렇게 갑자기 무너졌을까

의자왕은 정말 무능했을까

신라는 어떻게 삼국을 통일했을까

김유신은 왜 전설이 되었을까

문무왕은 왜 바다의 용이 되려 했을까

만파식적은 진짜 무엇이었을까

발해는 왜 잊힌 제국이 되었을까

후삼국 시대는 얼마나 혼란스러웠을까

궁예는 폭군이었을까 피해자였을까

왕건은 어떻게 고려를 세웠을까

고려 거란 전쟁의 진짜 위기

강감찬은 어떻게 승리했을까

고려는 왜 몽골에 끝까지 저항했을까

삼별초는 왜 끝까지 싸웠을까

공민왕은 왜 개혁에 실패했을까

이성계는 왜 위화도에서 돌아섰을까

정도전은 왜 제거되었을까

태종은 왜 그렇게 잔혹해졌을까

세종은 왜 성군으로 불릴까

훈민정음은 왜 만들어졌을까

세조는 왜 왕위를 빼앗았을까

사화는 왜 반복되었을까

임진왜란은 왜 막을 수 없었을까

이순신은 왜 더 위대하게 남았을까

원균은 정말 무능했을까

병자호란 때 조선은 왜 무너졌을까

소현세자는 왜 죽었을까

숙종 시대 정치는 왜 그렇게 피로했을까

장희빈은 정말 악녀였을까

영조는 왜 아들을 죽였을까

사도세자 죽음의 진실

정조는 왜 개혁을 완성하지 못했을까

정약용은 왜 유배지에서 더 빛났을까

흥선대원군은 왜 문을 닫았을까

명성황후는 왜 표적이 되었을까

갑신정변은 왜 3일 만에 끝났을까

동학농민운동은 왜 폭발했을까

대한제국은 왜 오래가지 못했을까

안중근은 왜 이토를 저격했을까

3·1운동은 어떻게 전국으로 퍼졌을까

봉오동 전투의 실제 의미

청산리 전투는 왜 전설이 되었을까

광복 직후 한반도는 왜 갈라졌을까

한국전쟁 첫 일주일은 어땠을까

B. 동아시아사 30개

진시황은 왜 만리장성을 쌓았을까

진나라는 왜 너무 빨리 무너졌을까

항우는 왜 유방에게 졌을까

한무제는 왜 제국을 넓혔을까

삼국지는 왜 실제 역사보다 더 유명할까

제갈량은 정말 천재였을까

조조는 왜 악인으로 기억될까

수나라는 왜 대운하를 만들었을까

당태종은 왜 명군이라 불릴까

측천무후는 어떻게 황제가 되었을까

송나라는 왜 경제는 강한데 군사는 약했을까

칭기즈 칸은 왜 세계를 뒤흔들었을까

원나라는 왜 중국을 지배할 수 있었을까

명나라는 왜 정화를 바다로 보냈을까

청나라는 어떻게 중국의 마지막 제국이 되었을까

아편전쟁은 왜 시작되었을까

태평천국운동은 왜 그렇게 커졌을까

청일전쟁은 왜 판도를 바꿨을까

손문은 왜 혁명의 상징이 되었을까

장제스는 왜 중국을 잃었을까

일본 전국시대는 왜 그렇게 잔혹했을까

오다 노부나가는 왜 두려움의 대상이었을까

도요토미 히데요시는 왜 조선을 침략했을까

도쿠가와 이에야스는 어떻게 일본을 통일했을까

사무라이는 실제로 어떤 존재였을까

메이지유신은 왜 성공했을까

일본은 왜 제국주의로 치달았을까

관동대지진 뒤 조선인 학살은 왜 벌어졌을까

난징 대학살은 왜 기억되어야 할까

일본 패전 직전 내부는 어땠을까

C. 세계 고대사 30개

이집트 피라미드는 왜 만들어졌을까

투탕카멘은 왜 그렇게 유명할까

클레오파트라는 왜 마지막 파라오가 되었을까

메소포타미아는 왜 문명의 시작이라 불릴까

함무라비 법전은 얼마나 엄격했을까

페르시아 제국은 어떻게 거대해졌을까

스파르타는 왜 그렇게 강했을까

아테네 민주정은 얼마나 민주적이었을까

트로이 전쟁은 실제였을까

알렉산더 대왕은 왜 멈추지 않았을까

헬레니즘 세계는 무엇을 남겼을까

로마는 어떻게 공화정에서 제국이 되었을까

카이사르는 왜 암살당했을까

아우구스투스는 어떻게 로마를 바꿨을까

검투사는 실제로 어떤 삶을 살았을까

폼페이는 왜 한순간에 사라졌을까

로마 군단은 왜 그렇게 강했을까

네로는 정말 미치광이였을까

콘스탄티누스는 왜 기독교를 선택했을까

로마 제국은 왜 무너졌을까

비잔틴은 왜 천 년을 버텼을까

유스티니아누스는 무엇을 남겼을까

바이킹은 약탈자였을까 탐험가였을까

켈트족은 왜 로마와 충돌했을까

카르타고는 왜 로마의 적이 되었을까

한니발은 왜 알프스를 넘었을까

마케도니아는 어떻게 그리스를 지배했을까

스핑크스의 정체는 무엇일까

고대 올림픽은 얼마나 위험했을까

고대 세계 7대 불가사의는 무엇이었을까

D. 중세사 25개

십자군 전쟁은 왜 시작되었을까

십자군은 왜 예루살렘에 집착했을까

살라딘은 왜 영웅이 되었을까

중세 유럽은 정말 암흑기였을까

흑사병은 유럽을 어떻게 바꿨을까

기사들은 실제로 얼마나 강했을까

바이킹은 왜 유럽을 공포에 떨게 했을까

잔 다르크는 왜 전설이 되었을까

백년전쟁은 왜 100년 넘게 계속됐을까

마그나 카르타는 왜 중요할까

템플 기사단은 왜 몰락했을까

마녀사냥은 왜 벌어졌을까

몽골 제국은 왜 멈추지 않았을까

칭기즈 칸은 어떻게 제국을 세웠을까

쿠빌라이 칸은 왜 중국 황제가 되었을까

티무르는 왜 공포의 이름이 되었을까

오스만 제국은 어떻게 떠올랐을까

콘스탄티노폴리스는 왜 함락되었을까

비잔틴의 최후는 어땠을까

중세 성은 어떻게 방어했을까

기사 갑옷은 실제로 무거웠을까

중세 수도원은 왜 지식의 중심이었을까

실크로드는 무엇을 바꿨을까

중세 상인들은 어떻게 부자가 되었을까

흑사병 이후 세상은 어떻게 바뀌었을까

E. 근대사 25개

르네상스는 왜 이탈리아에서 시작됐을까

레오나르도 다빈치는 왜 천재라 불릴까

콜럼버스는 무엇을 열고 무엇을 망쳤을까

대항해시대는 왜 시작됐을까

스페인은 왜 한때 세계 최강이었을까

아메리카 정복은 어떻게 이루어졌을까

아즈텍은 왜 그렇게 빨리 무너졌을까

잉카는 왜 정복당했을까

종교개혁은 왜 폭발했을까

마틴 루터는 무엇을 바꾸었을까

절대왕정은 왜 생겨났을까

루이 14세는 왜 태양왕이 되었을까

러시아는 왜 시베리아로 확장했을까

표트르 대제는 어떻게 러시아를 바꿨을까

프랑스 혁명은 왜 시작됐을까

마리 앙투아네트는 왜 미움받았을까

나폴레옹은 왜 유럽을 뒤흔들었을까

워털루는 어떻게 끝났을까

산업혁명은 사람들을 어떻게 바꿨을까

증기기관은 왜 세계를 바꿨을까

미국 독립혁명은 왜 일어났을까

링컨은 왜 미국의 상징이 되었을까

남북전쟁은 왜 피할 수 없었을까

제국주의는 왜 전 세계를 덮쳤을까

아프리카 분할은 어떻게 벌어졌을까

F. 현대사 25개

제1차 세계대전은 왜 시작됐을까

사라예보의 총성은 왜 세계대전이 되었을까

참호전은 얼마나 지옥 같았을까

베르사유 조약은 왜 문제였을까

러시아 혁명은 왜 성공했을까

레닌은 어떻게 권력을 잡았을까

스탈린은 왜 공포정치를 했을까

대공황은 왜 전 세계를 무너뜨렸을까

히틀러는 어떻게 집권했을까

나치는 왜 그렇게 빠르게 커졌을까

제2차 세계대전은 왜 피할 수 없었을까

덩케르크 철수는 왜 기적이었을까

스탈린그라드는 왜 전환점이 되었을까

노르망디 상륙작전은 왜 성공했을까

히틀러의 마지막 일주일

히로시마와 나가사키는 무엇을 남겼을까

냉전은 왜 시작됐을까

베를린 장벽은 왜 세워졌을까

쿠바 미사일 위기는 얼마나 위험했을까

베트남전은 왜 미국을 흔들었을까

문화대혁명은 중국을 어떻게 바꿨을까

폴 포트는 왜 캄보디아를 지옥으로 만들었을까

소련은 왜 붕괴했을까

체르노빌은 왜 일어났을까

9·11은 세계를 어떻게 바꿨을까

G. 역사 미스터리·의외의 소재 15개

아틀란티스는 실존했을까

스톤헨지는 누가 왜 만들었을까

잭 더 리퍼는 누구였을까

로어노크 식민지는 왜 사라졌을까

보이니치 문서는 왜 아직도 못 읽을까

버뮤다 삼각지대는 진짜일까

노아의 방주는 어디에 있을까

예수의 잃어버린 세월은 무엇일까

로마노프 왕가는 정말 끝났을까

템플 기사단의 보물은 실존할까

엘도라도는 왜 사람들을 미치게 했을까

미라의 저주는 사실일까

나스카 라인은 왜 그려졌을까

중세 지도 속 괴물들은 왜 등장했을까

역사상 가장 사라진 도시 10곳

5) 바로 실행할 때의 우선순위
1주차

프로젝트 골격 생성

Topic / Job / Scene DB 만들기

대본 생성 API 만들기

씬 분해 JSON 만들기

Remotion Shorts 컴포지션 1개 완성

2주차

이미지 생성 provider 연결

TTS 연결

렌더 파이프라인 연결

대시보드에서 원클릭 생성

하루 2개 자동 배치 테스트

6) 가장 중요한 판단

처음부터 “200개 전부 자동 제작”으로 가면 망한다.
처음엔 아래 12개만 먼저 돌려야 한다.

단군 신화

바리공주

처용 설화

설문대할망

주몽 신화

심청전

로마 제국의 몰락

알렉산더 대왕

스파르타

트로이 전쟁

십자군 전쟁

히틀러 집권 과정

이유는 CTR, 평균 시청 지속 시간, 댓글 반응, 재시청률을 먼저 보고 채널 방향을 좁혀야 하기 때문이다. YouTube의 추천은 개인화 신호와 시청 패턴에 크게 의존하므로, 초반에는 폭넓게 찍는 것보다 강한 몇 개의 훅을 실험하는 게 낫다.
