import type { QuizData } from "./kit";

export const quiz: QuizData = {
  situationLabel: "注文サポートのエージェント",
  situation: ["外から届いた文章も、読みます。", "Claude のキーの渡し方を決めます。"],
  codeLabel: "いまの設定",
  code: ['export ANTHROPIC_API_KEY="sk-ant-..."'],
  codeFont: 28,
  frameLine: 0,
  choices: [
    { id: "A", lines: ["キーを環境変数に置き、", "漏らさないよう指示する"] },
    { id: "B", lines: ["エージェントごとに、", "別のキーを環境変数に置く"] },
    { id: "C", lines: ["外のプロキシがキーを持ち、", "リクエストに付け足す"] },
  ],
  answer: 2,
};
