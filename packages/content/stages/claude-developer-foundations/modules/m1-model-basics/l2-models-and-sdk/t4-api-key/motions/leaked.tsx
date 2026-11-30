import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, KeyTag, Repository } from "./lib/key-parts";
import { Arrow, colors, Label, Lines, progress, Stage, useBeats } from "./lib/shared";

export default function Leaked({ beats }: MotionProps) {
  const at = useBeats(beats);
  const found = progress(at(0));
  const notified = progress(at(1));
  const disabled = progress(at(2));
  const revoke = progress(at(3));
  return (
    <Stage>
      {/* 図の範囲 x=650〜1810、y=310〜871 を、字幕を除く画面の中央へ平行移動する。 */}
      <div style={{ position: "absolute", left: -270, top: -110 }}>
        <Repository x={650} y={500} danger={1} />
        <Box x={1160} y={515} width={220} text="GitHub" />
        <Box x={1550} y={515} width={260} text="Anthropic" color={colors.sdk} />
        <Lines>
          <g opacity={found} stroke={colors.ink} strokeWidth={3} fill="none">
            <path d="M 1270 490 V 380 H 840 V 470" strokeDasharray="9 8" />
            <path d="M 832 458 L 840 470 L 848 458" />
          </g>
          <Arrow x1={1400} y1={575} x2={1400 + 120 * notified} y2={575} opacity={notified} />
        </Lines>
        <Label x={970} y={310} style={{ opacity: found }}>
          見つける
        </Label>
        <Label x={1400} y={450} style={{ opacity: notified }}>
          知らせる
        </Label>
        <div style={{ opacity: disabled }}>
          <KeyTag x={1490} y={700} crossed={disabled} />
          <Label x={1490} y={775} color={colors.error}>
            自動で無効
          </Label>
        </div>
        <div style={{ opacity: revoke }}>
          <Label x={650} y={750}>
            自分で気付いたとき
          </Label>
          <KeyTag x={650} y={825} crossed={revoke} />
          <Label x={990} y={825} color={colors.error}>
            すぐ削除
          </Label>
        </div>
      </div>
    </Stage>
  );
}
