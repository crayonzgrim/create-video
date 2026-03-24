# Remotion 설정 가이드

## 1. 설치 (완료)
```bash
pnpm add remotion @remotion/cli @remotion/player @remotion/renderer @remotion/media-utils zod
```

## 2. 프로젝트 스크립트
```bash
pnpm remotion:studio        # 브라우저에서 영상 미리보기
pnpm remotion:render         # 영상 렌더링 → out/video.mp4
pnpm remotion:thumbnail      # 썸네일 → out/thumbnail.png
```

## 3. 엔트리포인트
- `remotion/index.ts` → `registerRoot(RemotionRoot)`
- `remotion/Root.tsx` → 모든 Composition 등록

## 4. Next.js와 공존
- Remotion과 Next.js는 별도 엔트리포인트
- 웹 UI에서 `@remotion/player`로 미리보기 가능
- 렌더링은 `@remotion/renderer` (서버 사이드)

## 5. 롱폼 영상 설정 (8분+)
```typescript
<Composition
  id="StoryVideo"
  component={StoryVideo}
  durationInFrames={30 * 60 * 10}  // 10분 기본
  fps={30}
  width={1920}
  height={1080}
/>
```

## 6. 참고
- Remotion 공식 문서: https://www.remotion.dev/docs
- Ken Burns Effect 구현: interpolate()로 scale/translateX/Y 애니메이션
- Audio 동기화: <Audio> + <Sequence>로 TTS/BGM 배치
