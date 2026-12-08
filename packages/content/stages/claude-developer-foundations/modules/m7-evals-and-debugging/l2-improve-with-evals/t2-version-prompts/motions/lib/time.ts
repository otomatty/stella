import { useCurrentFrame, useVideoConfig } from "remotion";

/** 絵を決める時刻 (秒)。コードの枠の強調や下線に渡す。 */
export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}
