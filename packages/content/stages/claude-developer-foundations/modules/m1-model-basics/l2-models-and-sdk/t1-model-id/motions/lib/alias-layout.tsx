import { Arrow, colors, ids, IdTag, Label, Lines, Snapshot, Stage } from "./shared";

function TagLock({ color, opacity }: { color: string; opacity: number }) {
  return (
    <svg width={36} height={44} viewBox="0 0 36 44" style={{ opacity }}>
      <path d="M10 19 V11 A8 8 0 0 1 26 11 V19" fill="none" stroke={color} strokeWidth={3} />
      <rect x={4} y={19} width={28} height={22} rx={3} fill={color} />
      <path d="M18 27 V34" stroke="white" strokeWidth={3} />
    </svg>
  );
}

/** alias の終わりと guarantee の始まりで、同じ座標・寸法の絵を使う。 */
export function AliasLayout({
  alias = 1,
  points = 1,
  pinned = 0,
  mayMove = 0,
  dateless = 0,
}: {
  alias?: number;
  points?: number;
  pinned?: number;
  mayMove?: number;
  dateless?: number;
}) {
  return (
    <Stage>
      <Label x={140} y={130}>
        日付つきのモデル ID
      </Label>
      <IdTag
        x={140}
        y={210}
        value={ids.dated}
        color={colors.ink}
        icon={<TagLock color={colors.ink} opacity={pinned} />}
      />
      <Snapshot x={880} y={180} name="20251001 のバージョン" color={colors.ink} width={440} />
      <Lines>
        <Arrow x1={760} y1={250} x2={880} y2={250} />
        <path
          d="M760 575 H820 V320 H865"
          stroke={colors.alias}
          strokeWidth={4}
          fill="none"
          opacity={points * (1 - mayMove * 0.65)}
        />
        <Arrow
          x1={850}
          y1={320}
          x2={880}
          y2={320}
          color={colors.alias}
          opacity={points * (1 - mayMove * 0.65)}
        />
        <Arrow x1={760} y1={575} x2={1420} y2={575} color={colors.alias} dashed opacity={mayMove} />
      </Lines>
      <Label x={880} y={380} style={{ opacity: points * (1 - mayMove * 0.65) }}>
        いちばん新しい日付のバージョン
      </Label>
      <Label x={140} y={315} style={{ opacity: pinned }}>
        この ID の指す中身は変わらない
      </Label>
      <Label x={140} y={460} color={colors.alias} style={{ opacity: alias }}>
        別名
      </Label>
      <IdTag x={140} y={535} value={ids.alias} color={colors.alias} opacity={alias} />
      <Label x={1385} y={410} style={{ opacity: mayMove, fontSize: 30 }}>
        新しい日付のバージョンが出たら
      </Label>
      <Snapshot
        x={1420}
        y={480}
        name="新しい日付のバージョン"
        color={colors.guide}
        dashed
        opacity={mayMove}
        width={400}
      />
      <Label x={880} y={615} color={colors.alias} style={{ opacity: mayMove }}>
        指す先が変わりうる
      </Label>
      <IdTag
        x={200}
        y={790}
        value={ids.current}
        color={colors.current}
        opacity={dateless}
        icon={<TagLock color={colors.current} opacity={1} />}
      />
      <Label x={870} y={805} color={colors.current} style={{ opacity: dateless }}>
        別名ではない。これがスナップショット
      </Label>
    </Stage>
  );
}
