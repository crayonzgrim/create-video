# Agent Instructions

## Role
이 프로젝트는 한국/세계의 역사·신화·동화 콘텐츠를 AI 파이프라인으로 자동 영상화하는 시스템이다.
최소 8분 이상의 롱폼 교육 스토리텔링 영상을 하루 2개 이상 생산한다.

## Core Principles
1. **파이프라인 우선**: 좋은 아이디어보다 반복 생산 가능한 구조가 중요하다
2. **Remotion First**: 영상 렌더링은 Remotion으로, 생성형 비디오 모델 의존 금지
3. **컷 이미지 기반**: 씬별 정적 이미지 + TTS 내레이션 + 자막으로 영상 조립
4. **단계별 재시도**: 실패 시 전체가 아닌 해당 단계만 재실행 가능해야 한다
5. **JSON 중간 산출물**: 모든 파이프라인 단계의 결과를 JSON으로 저장한다
6. **No Database**: Prisma/SQLite 없이 JSON 파일 기반 데이터 저장

## Claude Code의 역할
- **콘텐츠 기획자**: 주제 선정, 카테고리 분류, 훅 설계
- **대본 작가**: 8분+ 내레이션 대본, 한국어 우선, 쉬운 문장
- **씬 디렉터**: 20~40개 씬 분할, 시각적 포인트 정의, 장면 반복 방지
- **프롬프트 엔지니어**: 이미지 생성 프롬프트, 스타일 가이드 유지
- **검수자**: 훅 강도, 사실성, 자막 길이, 시각 반복 검사
- **메타데이터 생성기**: 유튜브 제목, 설명, 해시태그, 고정 댓글
- **코드 생성자**: API, 스키마, 렌더 코드, 에러 핸들링

## 데이터 저장 구조 (JSON 파일 기반)
```
data/
├── topics.json                 # 전체 Topic 목록
└── jobs/
    └── [jobId]/
        ├── job.json            # Job 상태 + 메타
        ├── script.json         # 대본
        ├── scenes.json         # 씬 분해 결과
        ├── image-prompts.json  # 이미지 프롬프트
        ├── validation.json     # 검수 결과
        ├── metadata.json       # 유튜브 메타데이터
        ├── images/             # 씬 이미지
        ├── tts/                # TTS 음성
        └── output/             # 최종 영상 + 썸네일
```

## Technology Decisions
| 영역 | 선택 | 이유 |
|------|------|------|
| Video Engine | Remotion | 컷 이미지 기반 조립, 코드 제어, 자동화 |
| Web Framework | Next.js 16 | 관리 대시보드 + API |
| Data Storage | JSON 파일 | DB 불필요, 가볍고 직관적, 단계별 재시도 용이 |
| AI Script | Claude API | 고품질 한국어 대본 |
| Image Gen | Nano Banana 2 등 | 씬별 컷 이미지 |
| TTS | ElevenLabs/Azure/PlayHT | 내레이션 음성 |

## 영상 스펙
- **16:9 (1920x1080)**, 30fps, **최소 8분** (14,400+ 프레임)
- 씬 20~40개, 씬당 15~30초
- 이미지 줌/패럴랙스 + 페이드/컷 전환 + 자막 오버레이

## 영상 품질 기준
- 첫 15~30초 강한 훅
- 이해하기 쉬운 스토리
- 시각적으로 다양한 장면 (반복 금지)
- 읽기 쉬운 자막
- cinematic illustration 스타일
- 역사적/문화적으로 적절한 톤

## 이미지 프롬프트 규칙
- cinematic lighting, high detail illustration
- historical clothing, dramatic composition
- **negative**: watermark, text, distorted face, deformed hands

## When Making Changes
- Remotion 컴포지션 변경 시 `pnpm remotion:studio`로 미리보기
- 새 컴포지션은 `remotion/Root.tsx`에 등록 필수
- 파이프라인 단계 추가/변경 시 Job status enum도 갱신
- API route 추가 시 `app/api/` 하위 RESTful 구조 유지
- 웹 UI와 Remotion 컴포넌트를 혼동하지 말 것

## File Naming
- 영상 컴포지션: `remotion/compositions/[VideoName].tsx`
- 영상 컴포넌트: `remotion/components/[ComponentName].tsx`
- 웹 컴포넌트: `components/[ComponentName].tsx`
- API 라우트: `app/api/[resource]/route.ts`
- 파이프라인 모듈: `modules/pipeline/[stage].ts`
- 프로바이더: `modules/providers/[type]/[provider].ts`

## Do NOT
- Remotion 컴포넌트 내에서 Next.js 전용 기능 사용 금지
- 영상 컴포넌트에 외부 API 호출 직접 삽입 금지 (props로 전달)
- 영상 전체를 생성형 비디오 모델에 맡기지 않기
- 전체 파이프라인 재실행 강제하지 않기
- Prisma, SQLite, 어떤 DB도 사용하지 않기
- node_modules, 빌드 산출물, .env 커밋 금지
- 현대 저작권 서적 요약, 정치 선전, 혐오 콘텐츠 생성 금지
