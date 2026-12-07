// 文と動きの対応 (比べる 2。allow の続き)
// 0 「次に、permissionMode を dontAsk にします。」3 行目が出る。
// 1 「確認が要る呼び出しは、すべて断られます。」下の 3 枚に ✕ と「断られる」。
// 2 「ただし、Edit と Write は、Claude から見えたままです。」Edit・Write の下に「見えている」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SettingsScene } from "./lib/settings-scene";

export default function DontAsk({ beats }: MotionProps) {
  return <SettingsScene beats={beats} phase={2} />;
}
