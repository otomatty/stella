import { colors, Slip } from "./parts";

export const choiceItems = [
  {
    id: "A",
    lines: ["返金の tool_use を受けたら", "画面に出し、承認のあとで", "返金の処理を呼ぶ"],
  },
  { id: "B", lines: ["system に承認待ちと書き、", "アプリは今までどおり", "すぐ実行する"] },
  { id: "C", lines: ["返金のツールを外し、", "すべて担当者の手作業に", "変える"] },
];

/** 問題と答えで共通の、左側の状況。 */
export function CaseView({ frame = 0, sheet = 1 }: { frame?: number; sheet?: number }) {
  return (
    <g>
      <Slip
        x={630}
        y={290}
        width={980}
        title="アプリの処理の順"
        rows={[
          { text: "1 返金を実行する (取り消せない)", color: colors.error },
          { text: "2 そのあとで確認画面を出す", color: colors.ink },
        ]}
        fontSize={30}
        border={colors.app}
        frame={frame}
      />
      <Slip
        x={630}
        y={560}
        width={980}
        title="担当者の選択"
        rows={[{ text: "確認画面で「拒否」を選んだ", color: colors.claude }]}
        fontSize={30}
        border={colors.claude}
        amount={sheet}
      />
    </g>
  );
}
