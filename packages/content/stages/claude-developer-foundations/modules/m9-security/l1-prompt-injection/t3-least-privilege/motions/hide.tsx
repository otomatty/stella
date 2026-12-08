// 文と動きの対応 (比べる 3。dont-ask の続き)
// 0 「そこで、disallowedTools に、Edit と Write を書きます。」4 行目が出る。
// 1 「この二つは、Claude から見えなくなります。」Edit・Write が点線の枠になり「消える」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SettingsScene } from "./lib/settings-scene";

export default function Hide({ beats }: MotionProps) {
  return <SettingsScene beats={beats} phase={3} />;
}
