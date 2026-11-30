import { colors, type Message, MessageCard } from "./objects";

export const ROLE_TEXT = "あなたは書店のサポート担当です";
export const ROLE_WIDTH = 720;
// 天板 x=850..1850。左手の左端 x≈1209 から39px空ける。
export const DESK_CARD = { x: 1020, width: 300 };
export const ROLE_LINES = ["あなたは書店の", "サポート担当です。"];
export const QUESTION_LINES = ["注文した本が", "まだ届きません"];
export const question: Message = {
  id: "question-only",
  role: "user",
  lines: ["注文した本がまだ届きません"],
};

/** 前の動画のカードと同じ高さ84・角丸14・左の白い札。 */
export function RoleCard({ badge = 0, contentY = 0 }: { badge?: number; contentY?: number }) {
  const width = ROLE_WIDTH + (200 - ROLE_WIDTH) * badge;
  const height = 84 + (48 - 84) * badge;
  return (
    <g>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={14 - badge * 8}
        fill={colors.ink}
      />
      <g opacity={1 - badge} transform={`translate(0 ${contentY}) scale(${width / ROLE_WIDTH})`}>
        <rect x={-346} y={-16} width={86} height={32} rx={8} fill="white" />
        <text x={-303} y={7} textAnchor="middle" fontSize={20} fontWeight={600} fill={colors.ink}>
          system
        </text>
        <text x={50} y={10} textAnchor="middle" fontSize={26} fontWeight={600} fill="white">
          {ROLE_TEXT}
        </text>
      </g>
      <text y={9} textAnchor="middle" fontSize={26} fontWeight={600} fill="white" opacity={badge}>
        サポート担当
      </text>
    </g>
  );
}

/** 文が離れる間も、利用者が書いた行は同じカードの上に残す。 */
export function MixedCard({
  split = 0,
  highlight = 0,
  fontSize = 22,
  roleOpacity = 1 - split,
}: {
  split?: number;
  highlight?: number;
  fontSize?: number;
  roleOpacity?: number;
}) {
  return (
    <g>
      <rect
        x={-150}
        y={-84 + split * 42}
        width={DESK_CARD.width}
        height={168 - split * 84}
        rx={14}
        fill={colors.user}
      />
      <MessageCard message={{ ...question, lines: [] }} width={DESK_CARD.width} />
      {ROLE_LINES.map((line, row) => (
        <text
          key={line}
          x={30}
          y={-48 + row * 28}
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight={600}
          fill="white"
          opacity={roleOpacity}
        >
          {line}
        </text>
      ))}
      {QUESTION_LINES.map((line, row) => (
        <text
          key={line}
          x={38}
          y={24 + row * 28 - split * 31}
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight={600}
          fill="white"
        >
          {line}
        </text>
      ))}
      <rect
        x={-74}
        y={-74}
        width={216}
        height={64}
        rx={8}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={highlight * (1 - split)}
      />
    </g>
  );
}

export const FOLDER = { x: 140, y: 190, width: 960, height: 550, cx: 620, cy: 465 };
export const SYSTEM_SLOT = { x: 560, y: 344 };
export const MESSAGES_SLOT = { x: 560, y: 566 };

export function FolderBack() {
  return (
    <g>
      <rect x={140} y={190} width={960} height={550} rx={22} fill="#F1F1F4" />
      <text x={190} y={242} fontSize={26} fill={colors.ink}>
        リクエスト
      </text>
    </g>
  );
}

/** カードの中心から下半分を帯で隠す。ラベルは帯より手前に描く。 */
export function FolderPockets({
  systemMark = 0,
  messagesMark = 0,
}: {
  systemMark?: number;
  messagesMark?: number;
}) {
  return (
    <g fontFamily='"JetBrains Mono", monospace' fontSize={24} fill={colors.ink}>
      <rect x={180} y={SYSTEM_SLOT.y} width={740} height={96} rx={12} fill={colors.gray} />
      <text x={202} y={422}>
        system
      </text>
      <rect x={180} y={MESSAGES_SLOT.y} width={740} height={142} rx={12} fill={colors.gray} />
      <text x={202} y={683}>
        messages
      </text>
      <rect
        x={190}
        y={394}
        width={112}
        height={38}
        rx={8}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={systemMark}
      />
      <rect
        x={190}
        y={655}
        width={142}
        height={38}
        rx={8}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={messagesMark}
      />
    </g>
  );
}
