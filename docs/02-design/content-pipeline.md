# 콘텐츠 제작 파이프라인 설계

## 1. 전체 파이프라인

```
[1. 주제 선택] → [2. Job 생성] → [3. 대본 생성] → [4. 씬 분해]
→ [5. 이미지 프롬프트] → [6. 이미지 생성] → [7. TTS 생성]
→ [8. 패키지 검수] → [9. Remotion 렌더] → [10. 메타데이터 생성]
```

## 2. 단계별 상세

### 2.1 주제 선택 (Topic)
- 카테고리, 제목, 언어, 소스타입 지정
- 상태: idea → approved → archived

### 2.2 Job 생성
- Topic에 대해 하나의 영상 생산 작업 생성
- 상태 추적: `queued → scripted → scene_split → images_done → tts_done → validated → rendering → done → failed`

### 2.3 대본 생성 (Claude API)
- 8분+ 내레이션 대본
- 한국어 우선, 교육적이고 차분한 톤
- 출력: JSON
```json
{
  "title": "단군 신화 - 하늘의 아들이 인간 세상을 열다",
  "hook": "5천 년 전, 하늘에서 내려온 신이 곰과 호랑이에게 제안을 합니다",
  "summary": "단군 신화의 전체 이야기",
  "narrationScript": "전체 내레이션 텍스트...",
  "scenes": [...],
  "tags": ["단군", "한국신화", "고조선"],
  "thumbnailIdeas": ["하늘에서 내려오는 환웅의 모습"]
}
```

### 2.4 씬 분해
- 대본을 20~40개 씬으로 분할
- 씬당 15~30초, 내레이션 + 자막 + 시각 포인트
```json
{
  "sceneNumber": 1,
  "startSec": 0,
  "endSec": 20,
  "narration": "5천 년 전, 하늘의 신 환인에게는...",
  "subtitle": "5천 년 전, 하늘의 신 환인",
  "visualPrompt": "ancient Korean heaven, ethereal clouds..."
}
```

### 2.5 이미지 프롬프트 생성
- 씬별 시각 프롬프트 정제
- 일관된 스타일 가이드 유지
- no text, no watermark, no deformed faces

### 2.6 이미지 생성
- 이미지 생성 API로 씬별 컷 이미지 생성
- 1920x1080 해상도
- 스타일 일관성 검증

### 2.7 TTS 생성
- 전체 내레이션을 음성으로 변환
- 차분한 톤, 적절한 속도
- MP3 출력

### 2.8 패키지 검수 (Claude API)
- 훅 강도, 내레이션 흐름, 씬 페이싱 검사
- 반복 시각 요소, 자막 가독성, 썸네일 매력도 검사
- 점수 + 문제점 + 수정안 반환

### 2.9 Remotion 렌더
- 씬 이미지 + TTS + 자막 + BGM → 최종 영상
- Ken Burns 효과, 페이드 전환
- MP4 (H.264) 출력

### 2.10 메타데이터 생성
- 유튜브 제목, 설명, 해시태그
- SEO 키워드, 고정 댓글
- 썸네일 이미지

## 3. JSON 산출물 저장 구조
```
data/generated/
└── [jobId]/
    ├── script.json          # 대본
    ├── scenes.json          # 씬 분해 결과
    ├── image-prompts.json   # 이미지 프롬프트
    ├── images/              # 씬 이미지 파일
    │   ├── scene-01.png
    │   └── ...
    ├── tts/                 # TTS 음성 파일
    │   └── narration.mp3
    ├── validation.json      # 검수 결과
    ├── metadata.json        # 유튜브 메타데이터
    └── output/              # 최종 산출물
        ├── video.mp4
        └── thumbnail.png
```

## 4. 에러 처리
- 각 단계 결과를 JSON/파일로 저장 → 실패 단계만 재실행
- 외부 API (이미지, TTS)는 retry 2~3회
- Job 상태와 실패 원인 로깅
- **"전체 재실행"이 아니라 실패한 단계만 재실행**

## 5. 비용 전략
- 생성형 비디오 모델 의존 X → 씬별 정적 이미지만 생성
- 렌더는 Remotion으로 직접 합성 (무료)
- BGM은 로열티 프리 에셋 반복 사용
- 자막/전환은 코드로 생성
- 동일 스타일 가이드 재사용
