// 文と動きの対応 (比べる 1。左にコード、右にツールの札)
// 0 「まず、allowedTools に、読むツールだけを書きます。」2 行目を明るくする。札 6 枚が出て、上の 3 枚が緑の枠。
// 1 「書いたツールは、確認なしで使えます。」上の 3 枚に ○。
// 2 「でも、書いていない Edit や Bash は、消えません。」下の 3 枚の下に「消えない」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SettingsScene } from "./lib/settings-scene";

export default function Allow({ beats }: MotionProps) {
  return <SettingsScene beats={beats} phase={1} />;
}
