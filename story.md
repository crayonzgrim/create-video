# AI 역사·신화·동화 자동 영상 생성 프로젝트 계획서

## 1. 프로젝트 개요

### 프로젝트 목표
웹 기반으로 반응형 관리 화면을 갖춘 **자동 영상 생성 시스템**을 구축한다. 이 시스템은 아래 카테고리의 콘텐츠를 하루 최소 2개 이상 안정적으로 생성하는 것을 목표로 한다.

- 한국 역사
- 한국 신화
- 한국 동화 / 전래동화 / 설화
- 세계 역사
- 세계 신화
- 세계 동화 / 민담

최종적으로는 **Claude Code가 기획, 생성, 검수, 렌더, 메타데이터 생성까지 전부 실행할 수 있는 구조**를 만든다.

---

## 2. 핵심 방향

### 무엇을 만드는가
이 프로젝트는 "직접 영상을 편집하는 도구"가 아니라,

> 주제를 입력하면 대본, 씬 분해, 이미지 프롬프트, 내레이션, 자막, 렌더까지 자동으로 처리하는 **영상 생산 파이프라인**

을 만드는 프로젝트다.

### 왜 이 구조가 맞는가
영상 생성 모델 하나에 전부 의존하면 다음 문제가 생긴다.

- 비용 예측이 어렵다
- 재시도가 비싸다
- 스타일 일관성이 깨지기 쉽다
- 하루 2개 이상 꾸준한 생산이 어렵다

반면 아래 구조는 생산성과 비용 통제가 좋다.

- Claude Code: 기획 / 대본 / 씬 분해 / 검수 / 메타데이터
- 이미지 생성 모델: 씬별 컷 생성
- TTS: 내레이션 생성
- Remotion: 컷 편집형 영상 렌더
- Next.js: 관리화면 / API / 작업 상태 추적

즉, **컷 이미지 기반의 스토리 영상 자동화 시스템**으로 가야 한다.

---

## 3. 최종 기술 스택

### 프론트엔드
- Next.js (App Router)
- TypeScript
- Tailwind CSS

### 영상 렌더링
- Remotion

### AI 오케스트레이션
- Claude Code

### 이미지 생성
- Nano Banana 2 또는 동일 역할의 이미지 생성 API

### 음성 생성
- ElevenLabs 또는 Azure TTS 또는 PlayHT

### DB / 저장소
- 초기 MVP: SQLite 또는 로컬 파일 저장
- 확장 시: Supabase DB + Supabase Storage

### 배포
- 웹앱: Vercel 또는 Node 서버
- 렌더: 로컬 / 서버 / 워커 분리 가능

---

## 4. 시스템 목표 지표

### 단기 목표
- 60초 Shorts 영상 하루 2개 자동 생산
- 카테고리별 영상 템플릿 1종 이상 확보
- 작업 실패 시 재시도 가능한 구조 확보

### 중기 목표
- 하루 4개까지 생산 가능하게 확장
- 한국/세계 카테고리별 주제 풀 확보
- 유튜브 업로드용 제목/설명/해시태그 자동 생성

### 장기 목표
- 완전 무인 파이프라인
- 배치 생성
- 채널별 스타일 분리
- 다국어 버전 확장

---

## 5. 콘텐츠 전략

### 우선 카테고리
1. 한국 신화
2. 한국 설화 / 전래동화
3. 세계 신화
4. 세계 역사
5. 한국 역사
6. 세계 동화

### 초기 콘텐츠 방향
처음부터 너무 넓게 가지 않는다. 아래 기준으로 시작한다.

- 대중성이 있는 주제
- 시각화가 쉬운 주제
- 저작권 리스크가 낮은 주제
- 반복 시리즈화가 가능한 주제

### 초기 12개 우선 제작 주제
- 단군 신화
- 바리공주
- 처용 설화
- 설문대할망
- 주몽 신화
- 심청전
- 로마 제국의 몰락
- 알렉산더 대왕
- 트로이 전쟁
- 스파르타
- 십자군 전쟁
- 히틀러 집권 과정

이 12개로 CTR, 시청 지속 시간, 댓글 반응, 재시청률을 보고 다음 방향을 좁힌다.

---

## 6. 영상 포맷 정의

### 기본 포맷: YouTube Shorts
- 비율: 9:16
- 길이: 45~60초
- 씬 수: 8~12개
- 씬 길이: 4~6초
- 내레이션 중심
- 자막 포함
- BGM은 낮은 볼륨

### 톤앤매너
- 차분함
- 교육적
- 약간의 영화적 분위기
- 과장된 유머보다는 몰입형 톤
- 잠들기 전에 들어도 어색하지 않은 안정적인 흐름

### 영상 구조
1. 첫 1~3초 훅
2. 핵심 사건/설정 소개
3. 이야기 전개
4. 짧은 여운 또는 반전
5. 다음 편 연결 가능 포인트

---

## 7. 전체 파이프라인

```text
주제 선택
→ Job 생성
→ Claude Code로 대본 생성
→ 씬 분해
→ 씬별 이미지 프롬프트 생성
→ 이미지 생성
→ TTS 생성
→ 패키지 검수
→ Remotion 렌더
→ 썸네일/메타데이터 생성
→ 업로드 준비 완료
```

### 세부 설명

#### 1) Topic 생성
주제, 카테고리, 언어, 목표 길이 등을 정한다.

#### 2) Job 생성
실행 단위다. 한 주제에 대해 하나의 영상 생산 작업을 만든다.

#### 3) Script 생성
Claude Code가 대본을 생성한다.

#### 4) Scene Split
대본을 8~12개 씬으로 나눈다.

#### 5) Image Prompt Generation
씬별 이미지 프롬프트를 만든다.

#### 6) Image Generation
각 씬 이미지를 생성한다.

#### 7) TTS Generation
전체 내레이션을 음성으로 만든다.

#### 8) Validation
훅, 반복 표현, 자막 길이, 시각 반복 등을 점검한다.

#### 9) Render
Remotion으로 최종 영상을 만든다.

#### 10) Metadata
유튜브 제목, 설명, 해시태그, 고정 댓글을 만든다.

---

## 8. Next.js 프로젝트 구조

```text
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
├─ lib/
├─ modules/
│  ├─ pipeline/
│  ├─ providers/
│  └─ remotion/
├─ data/
│  ├─ generated/
│  └─ seeds/
├─ prisma/
│  └─ schema.prisma
├─ remotion.config.ts
├─ package.json
└─ CLAUDE.md
```

---

## 9. 데이터 모델

### Topic
```ts
{
  id: string;
  category: 'korean-history' | 'korean-mythology' | 'korean-folktale' | 'world-history' | 'world-mythology' | 'world-folktale';
  title: string;
  language: 'ko' | 'en';
  sourceType: 'historical' | 'public-domain' | 'original';
  status: 'idea' | 'approved' | 'archived';
}
```

### Job
```ts
{
  id: string;
  topicId: string;
  targetFormat: 'shorts' | 'long';
  targetDurationSec: number;
  status: 'queued' | 'scripted' | 'scene_split' | 'images_done' | 'tts_done' | 'validated' | 'rendering' | 'done' | 'failed';
}
```

### Scene
```ts
{
  id: string;
  jobId: string;
  sceneNumber: number;
  startSec: number;
  endSec: number;
  narration: string;
  subtitle: string;
  visualPrompt: string;
  imagePath?: string;
}
```

### RenderAsset
```ts
{
  id: string;
  jobId: string;
  videoPath: string;
  thumbnailPath?: string;
  durationSec: number;
  aspectRatio: '9:16' | '16:9';
}
```

---

## 10. Claude Code 역할 정의

Claude Code는 아래 역할을 모두 수행한다.

### 1) 콘텐츠 기획자
- 주제 선정
- 카테고리 분류
- 제목 후보 생성
- 훅 설계

### 2) 대본 작가
- 60초 내레이션 대본 생성
- 한국어 우선
- 쉬운 문장으로 정리

### 3) 씬 디렉터
- 씬 단위로 나누기
- 각 씬 시각적 포인트 정의
- 장면 반복 방지

### 4) 프롬프트 엔지니어
- 이미지 생성용 프롬프트 제작
- negative prompt 생성
- 스타일 가이드 유지

### 5) 검수자
- 훅 약한지 검사
- 사실성 과장 여부 검사
- 자막 길이 검사
- 썸네일 포인트 추출

### 6) 메타데이터 생성기
- 유튜브 제목
- 설명
- 해시태그
- 고정 댓글

### 7) 코드 생성자
- API 라우트 생성
- 스키마 작성
- 렌더 코드 작성
- 에러 핸들링 추가

---

## 11. Claude Code용 핵심 프롬프트

### 시스템 규칙
```md
You are the lead engineer, content planner, prompt engineer, and video pipeline operator for a responsive web app that automatically generates educational storytelling videos.

Build a low-cost, retry-friendly, job-based system using:
- Next.js App Router
- TypeScript
- Remotion
- small modular services
- JSON artifacts for each stage

The system must generate at least 2 publishable videos per day.
```

### 대본 생성 프롬프트
```md
Generate a short-form educational storytelling package.

Input:
- category: Korean Mythology
- topic: 단군 신화
- targetDurationSec: 60
- language: ko
- tone: calm, cinematic, educational
- audience: general public
- format: youtube_shorts

Return JSON with:
- title
- hook
- summary
- narrationScript
- scenes (8 to 12)
- tags
- thumbnailIdeas
```

### 이미지 프롬프트 정제 프롬프트
```md
Refine the following scene prompts for still-image generation.

Goals:
- consistent visual style across all scenes
- cinematic illustration look
- historically or culturally respectful styling
- no text in image
- no watermark
- no deformed faces or hands

Return:
- styleGuide
- scenePrompts
```

### 검수 프롬프트
```md
Review this generated package for production readiness.

Check:
- hook strength
- narration flow
- scene pacing
- repetitive visuals
- subtitle readability
- thumbnail attractiveness

Return:
- score
- problems
- fixes
- revisedTitle
- revisedHook
- revisedScenes
```

### 유튜브 메타데이터 프롬프트
```md
Create YouTube metadata for this educational storytelling video.

Return:
- youtubeTitle
- youtubeDescription
- hashtags
- seoKeywords
- pinnedComment
- shortsCaption
```

---

## 12. Remotion 설계 원칙

### Shorts 컴포지션
- 1080x1920
- 씬별 `<Sequence>` 사용
- 이미지 줌 인/아웃
- 페이드 전환
- 자막 오버레이
- 음성 + 배경음 분리

### 장면 연출 요소
- 느린 줌
- 패럴랙스 느낌의 가벼운 이동
- 장면 전환 fade/cut 혼합
- 중요 단어 강조 자막
- 마지막 2초 다음 편 유도 가능

### 자막 원칙
- 너무 길지 않게
- 한 장면에 1~2문장 이하
- 모바일에서 잘 읽히게

---

## 13. 작업 흐름 상세

### API 흐름
```text
POST /api/topics
POST /api/jobs/create
POST /api/jobs/:id/script
POST /api/jobs/:id/scenes
POST /api/jobs/:id/images
POST /api/jobs/:id/tts
POST /api/jobs/:id/render
GET  /api/jobs/:id
GET  /api/youtube-metadata/:id
```

### 대시보드 기능
- Topic 생성
- Job 생성
- 생성 단계별 상태 확인
- 씬 미리보기
- 이미지 교체
- 렌더 실행
- 결과물 확인
- 메타데이터 복사

---

## 14. 에러 처리 전략

### 실패 가능 지점
1. 대본 JSON 파싱 실패
2. 이미지 생성 API 실패
3. TTS 생성 실패
4. 렌더 중 파일 누락
5. 자막 길이 초과
6. 장면 수 부족

### 대응 방식
- 각 단계 결과를 JSON 파일로 저장
- 단계별 재실행 가능 구조
- Job 상태 저장
- 실패 원인 로깅
- 외부 API는 retry 2~3회

### 중요한 원칙
"전체 재실행"이 아니라 **실패한 단계만 재실행**할 수 있어야 한다.

---

## 15. 비용 전략

### 저비용 원칙
- 영상 전체를 비디오 생성 모델에 맡기지 않는다
- 씬별 이미지만 생성한다
- 렌더는 Remotion으로 직접 합성한다
- 배경음은 반복 사용 가능한 에셋 사용
- 자막/전환은 코드로 만든다

### 비용 절감 포인트
- 동일 스타일 가이드 재사용
- 유사 장면 재생성 최소화
- 긴 영상보다 Shorts 우선
- 하루 2개 기준으로 시작

---

## 16. 개발 단계별 실행 계획

### Phase 1. 프로젝트 초기화
목표: 골격 완성

할 일:
- Next.js 프로젝트 생성
- Tailwind 세팅
- Remotion 연동
- Prisma + SQLite 세팅
- 기본 대시보드 생성

완료 조건:
- 앱 실행 가능
- 대시보드 페이지 접근 가능
- 기본 DB 연결 완료

### Phase 2. Topic / Job 시스템
목표: 작업 단위 관리

할 일:
- Topic CRUD
- Job 생성
- Job 상태 추적
- Scene 저장 구조 작성

완료 조건:
- 주제를 만들고 job 생성 가능
- 상태 변화 확인 가능

### Phase 3. LLM 파이프라인
목표: 대본 자동 생성

할 일:
- 대본 생성 모듈
- 씬 분해 모듈
- JSON 검증 로직
- 검수 모듈

완료 조건:
- 단군 신화 1개 대본 자동 생성 성공

### Phase 4. 이미지 / TTS 연결
목표: 실제 자산 생성

할 일:
- 이미지 provider 연결
- TTS provider 연결
- 파일 저장 구조 만들기

완료 조건:
- 씬 이미지와 mp3 생성 가능

### Phase 5. Remotion 렌더
목표: 실제 영상 생성

할 일:
- Shorts 컴포지션 구현
- 이미지/자막/오디오 싱크
- 썸네일 추출

완료 조건:
- 60초 Shorts mp4 생성 성공

### Phase 6. 자동화 정리
목표: 버튼 한 번으로 전체 실행

할 일:
- pipeline runner 만들기
- 실패 단계 재시도
- 메타데이터 생성

완료 조건:
- 주제 하나 선택 후 전체 생성 가능

---

## 17. 2주 실행 계획

### 1주차
- Day 1: 프로젝트 초기 세팅
- Day 2: DB / 스키마 / 대시보드 틀 만들기
- Day 3: Topic / Job CRUD
- Day 4: 대본 생성 API
- Day 5: 씬 분해 + JSON 저장
- Day 6: Remotion 기본 컴포지션
- Day 7: 테스트 및 정리

### 2주차
- Day 8: 이미지 provider 연결
- Day 9: TTS 연결
- Day 10: 렌더 API 연결
- Day 11: 검수 모듈 연결
- Day 12: 유튜브 메타데이터 생성
- Day 13: 원클릭 파이프라인 완성
- Day 14: 실제 영상 2개 생성 테스트

---

## 18. 초기 성공 기준

다음 4개를 만족하면 MVP 성공으로 본다.

1. 하루 2개 영상 생성 가능
2. 단군 신화 / 로마제국 몰락 등 서로 다른 카테고리 영상 생성 가능
3. 실패 단계만 재실행 가능
4. 최종 mp4 + 제목 + 설명 + 해시태그까지 산출 가능

---

## 19. 절대 놓치면 안 되는 핵심 포인트

### 1) 콘텐츠보다 파이프라인을 먼저 만든다
좋은 아이디어보다 **반복 생산 가능 구조**가 중요하다.

### 2) 영상 전체를 생성형 비디오 모델에 맡기지 않는다
비용과 실패율이 너무 커진다.

### 3) JSON 기반 중간 산출물을 무조건 저장한다
그래야 Claude Code가 다시 이어서 작업할 수 있다.

### 4) 처음엔 Shorts만 집중한다
긴 영상은 나중 문제다.

### 5) 채널 방향은 데이터로 좁힌다
처음부터 감으로 모든 카테고리를 밀지 않는다.

---

## 20. Claude Code에게 바로 줄 최종 작업 지시문

```md
Build this project step by step.

Project:
A responsive web-based automated educational story video generator for:
- Korean history
- Korean mythology
- Korean folktales
- World history
- World mythology
- World folktales

Tech stack:
- Next.js App Router
- TypeScript
- Tailwind CSS
- Remotion
- Prisma + SQLite for MVP
- modular provider architecture for LLM, image, and TTS

Requirements:
- Admin dashboard only
- job-based pipeline
- JSON artifacts for each pipeline stage
- retriable stages
- Shorts-first rendering
- produce at least 2 videos per day

Please do the work in this exact order:
1. generate full project folder structure
2. create database schema
3. create reusable types
4. implement topic and job CRUD
5. implement script generation module
6. implement scene split and validation
7. implement image provider interface
8. implement TTS provider interface
9. implement Remotion shorts composition
10. implement render pipeline
11. implement metadata generation
12. add error handling and retry strategy
13. provide setup commands and environment variables

When writing code:
- keep files small
- use TypeScript
- include comments only when necessary
- avoid overengineering
- prefer production-usable code
- show file-by-file output
```

---

## 21. 다음 작업 추천
이 plan.md 다음 단계는 아래 순서가 가장 좋다.

1. Claude Code용 `CLAUDE.md` 생성
2. 실제 `package.json` / `prisma/schema.prisma` / `app/api/*` 코드 생성
3. Remotion Shorts 템플릿 생성
4. 초기 12개 주제 seed 데이터 생성
5. Job 실행 플로우 완성

