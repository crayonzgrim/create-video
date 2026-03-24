# Today Plan — 2026-03-18

## Topic: Law of Attraction — Animated Explainer Video (English)

### Goal
- Build pipeline & produce 1 animation video (8+ minutes)
- "Law of Attraction" self-improvement/educational content
- **Language: English** (narration + on-screen text)

---

## 레퍼런스 분석

### 영상 구조 (레퍼런스 스크립트 기준)
| 구간 | 시간 | 내용 | 역할 |
|------|------|------|------|
| 후킹 | 0:00~0:30 | "끌어당김은 상상이 아니라 기억" — 핵심 명제 제시 | 시청자 주의 끌기 |
| 문제 제기 | 0:30~2:00 | 기존 확언/상상 방식의 한계, 뇌의 예측 기계 개념 | 공감 유도 |
| 핵심 이론 | 2:00~3:30 | 뇌는 일관성 추구, 상상 vs 회상 비교 | 논리 전개 |
| 실습 1 | 3:30~4:30 | 수천억 자산가 상상 → 첫 월급 회상 비교 체험 | 체감 유도 |
| 심화 | 4:30~6:00 | "미래의 시점에서 현재를 회상" 기법 설명 | 핵심 메서드 |
| 실습 2 | 5:40~6:10 | 꿈을 이룬 시점에서 현재를 회상하는 실습 | 직접 참여 |
| 확장 | 6:50~8:30 | 과거 재설계, Remember When 기법, 심리치료 근거 | 깊이 확보 |
| 클로징 | 8:30~9:40 | 핵심 문장 요약 + CTA | 마무리 |

### 레퍼런스 강점
- 뇌과학 근거를 활용한 논리적 전개
- 중간중간 실습으로 시청자 참여 유도
- "상상 vs 회상" 이라는 명확한 대비 구조
- 약 9분 40초 분량

---

## 영상 기획

### Concept
- **Title**: "The Law of Attraction — Imagination Is Weak, but Memory Is Powerful"
- **Tone**: Calm, warm, conversational narration + friendly stick-figure animation
- **Target**: English-speaking audience interested in self-improvement, mindset, manifestation (20~40s)

### Visual Style (CONFIRMED)
- **Simple 2D stick-figure characters** (see `example-images/`)
- Round heads, simple facial expressions, black line art
- **Soft pink/cream gradient backgrounds**
- On-screen text overlays for key points
- Simple props & environments (desk, mirror, brain icon, etc.)
- Warm, approachable, educational feel

### Audio (CONFIRMED)
- **TTS narration required** (English, calm male/female voice)
- BGM: Soft ambient / lo-fi (non-distracting)

### Video Specs
| Item | Value |
|------|-------|
| Resolution | 1920x1080 (16:9) |
| FPS | 30 |
| Target Length | 8~10 min |
| Scenes | 25~35 |
| Scene Duration | 15~25 sec |

### Script Structure (English)
1. **Hook (0:00~0:30)** — "Attraction isn't imagination — it's memory"
2. **The Problem (0:30~2:00)** — Why affirmations & visualization often fail
3. **Neuroscience (2:00~3:30)** — Brain as prediction machine, consistency over accuracy
4. **Core Method: Recall (3:30~5:00)** — Why recollection beats imagination
5. **Exercise (5:00~6:30)** — Guided practice: imagine vs. recall comparison
6. **Redesign Your Past (6:30~8:00)** — Rewriting past narratives, image rescripting
7. **Closing (8:00~8:30+)** — Key takeaway + subscribe CTA

---

## 제작 파이프라인 (오늘 할 일)

### Phase 1: English Script
- [ ] Write full English narration script (~1,800+ words for 8 min)
- [ ] Follow reference structure but create original content
- [ ] Include neuroscience backing + guided exercises

### Phase 2: Scene Breakdown
- [ ] Split script into 25~35 scenes
- [ ] Define narration text + visual description per scene
- [ ] Tag each scene with stick-figure character actions & props

### Phase 3: Image Prompts
- [ ] Generate consistent stick-figure style prompts per scene
- [ ] Style ref: "simple black line art stick figure, soft pink gradient background, minimal props"
- [ ] Include text overlay instructions where needed

### Phase 4: Asset Generation
- [ ] Generate scene images via image API (stick-figure style)
- [ ] Generate English TTS narration per scene
- [ ] Source/select BGM track (soft ambient)

### Phase 5: Remotion Rendering
- [ ] Wire scene data into StoryVideo composition
- [ ] Add subtitles, transitions, Ken Burns effect on images
- [ ] Apply BGM + render final video (1920x1080, 30fps)

---

## Decisions Made
- [x] Visual style: **Stick-figure 2D animation** (black line art, pink/cream BG)
- [x] Language: **English**
- [x] Narration: **TTS required** (engine TBD — ElevenLabs recommended)
- [x] Tone: **Warm, conversational, educational** (like the reference)
- [x] CTA: Subscribe only (no external promotions)

## Remaining Decisions
- [ ] TTS engine & voice selection (ElevenLabs / Azure / PlayHT)
- [ ] BGM track selection
- [ ] Exact scene count after script finalization
