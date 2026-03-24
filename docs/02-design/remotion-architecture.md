# Remotion 영상 아키텍처 설계

## 1. 디렉토리 구조
```
remotion/
├── Root.tsx                        # 컴포지션 등록
├── index.ts                        # 엔트리포인트
├── compositions/
│   ├── StoryVideo.tsx              # 메인 롱폼 스토리 영상 (8분+)
│   └── Thumbnail.tsx               # 썸네일 정적 이미지
├── components/
│   ├── OpeningHook.tsx             # 오프닝 훅 (15~30초)
│   ├── BackgroundIntro.tsx         # 배경 소개 씬
│   ├── StoryScene.tsx              # 본론 스토리 씬 (이미지 + 자막)
│   ├── ClimaxScene.tsx             # 클라이맥스 씬
│   ├── EpilogueScene.tsx           # 에필로그 + CTA
│   ├── SubtitleOverlay.tsx         # 자막 오버레이
│   ├── KenBurnsImage.tsx           # 이미지 줌/패닝 효과
│   ├── SceneTransition.tsx         # 씬 전환 효과
│   └── AudioTrack.tsx              # TTS + BGM 오디오 트랙
├── assets/
│   ├── fonts/
│   ├── images/
│   └── audio/                      # BGM 에셋
└── utils/
    ├── animations.ts               # 공통 애니메이션
    └── constants.ts                # 영상 설정 상수
```

## 2. 영상 스펙
| 속성 | 롱폼 (기본) |
|------|-------------|
| 해상도 | 1920x1080 |
| FPS | 30 |
| 최소 길이 | 8분 (14,400프레임) |
| 목표 길이 | 8~15분 |
| 코덱 | H.264 |
| 씬 수 | 20~40개 |
| 씬 길이 | 15~30초 |

## 3. 컴포지션 데이터 흐름
```
StoryPackage (JSON)
├── title, hook, summary
├── scenes[]
│   ├── sceneNumber, narration, subtitle
│   ├── visualPrompt, imagePath
│   └── startSec, endSec
├── audio
│   ├── ttsPath (전체 내레이션 mp3)
│   └── bgmPath (배경음악)
└── metadata
    ├── category, language
    └── totalDurationSec
         ↓
StoryVideo Composition
├── <OpeningHook />        ← hook text + 첫 씬 이미지
├── <BackgroundIntro />    ← 배경 설명 씬들
├── <StoryScene />[]       ← 본론 씬 반복 (Ken Burns 이미지 + 자막)
├── <ClimaxScene />        ← 클라이맥스 강조 연출
├── <EpilogueScene />      ← 여운 + CTA
├── <SubtitleOverlay />    ← 전체 자막 레이어
└── <AudioTrack />         ← TTS + BGM 믹싱
```

## 4. 장면 연출 요소
- **Ken Burns Effect**: 이미지에 느린 줌 인/아웃 + 패닝
- **페이드 전환**: 씬 간 crossfade (0.5~1초)
- **자막**: 한 장면 1~2문장, 하단 중앙, 반투명 배경
- **중요 단어 강조**: 색상 또는 크기 변화
- **분위기 조명**: 씬별 배경색 톤 변화 (어두운 장면, 밝은 장면)
- **오디오 믹스**: TTS 볼륨 100%, BGM 볼륨 15~25%

## 5. 핵심 Remotion API
- `useCurrentFrame()` / `useVideoConfig()`: 프레임/설정 참조
- `interpolate()`: 값 보간 (opacity, scale, position)
- `spring()`: 물리 기반 자연스러운 모션
- `<Sequence>`: 시간 기반 씬 배치
- `<Audio>`: TTS/BGM 삽입
- `<Img>` / `staticFile()`: 씬 이미지 렌더링
- `<Series>`: 순차 씬 배치 (대안)
