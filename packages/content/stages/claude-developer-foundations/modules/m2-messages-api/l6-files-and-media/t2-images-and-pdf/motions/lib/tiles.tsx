import { Appear, colors, MONO, PdfSheet, PhotoCard } from "./kit";

export type TileKind = "image" | "document" | "text";
export const tileColor = { image: colors.blue, document: colors.violet, text: colors.ink } as const;

/** 右側のブロックの札。x, y は中心、幅 600、高さ 170。 */
export function BlockTile({
  kind,
  x,
  y,
  amount = 1,
  opacity = 1,
  frame = 0,
  children,
}: {
  kind: TileKind;
  x: number;
  y: number;
  amount?: number;
  opacity?: number;
  frame?: number;
  children?: React.ReactNode;
}) {
  const color = tileColor[kind];
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-300}
        y={-85}
        width={600}
        height={170}
        rx={20}
        fill="white"
        stroke={color}
        strokeWidth={6}
      />
      <text x={-268} y={-24} fontSize={36} fontWeight={700} fontFamily={MONO} fill={color}>
        {kind}
      </text>
      {kind === "text" ? (
        <text x={-268} y={36} fontSize={30} fontWeight={600} fill={colors.ink}>
          この傷は返品できますか
        </text>
      ) : null}
      {children}
      <rect
        x={-310}
        y={-95}
        width={620}
        height={190}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

export { PdfSheet, PhotoCard };
