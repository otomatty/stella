// 問20 優先度と期限をもとに、次に取りかかる仕事を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. priorityWeight
//   引数: priority（"high" | "middle" | "low"）※ 優先度
//   戻り値: number
//     "high" → 3
//     "middle" → 2
//     "low" → 1
//   条件:
//     - function で宣言する
//     - 引数を switch で2つ以上の case に分ける
//   例: priorityWeight("middle") → 2
//
// 2. nextJob
//   引数: jobs（readonly { title: string; priority: "high" | "middle" | "low"; dueHour: number; done: boolean }[]）
//     title は題名、priority は優先度、dueHour は期限、done は完了済みかどうか
//     dueHour は now と同じ日の時刻の「時」。0〜23の整数
//   引数: now（number）※ 現在時刻の「時」。0〜23の整数
//   戻り値: string | null
//     候補がある → 最高点の仕事の題名
//     候補がない → null
//   条件:
//     - 完了済みの仕事は候補から除く
//     - priorityWeight で基本点を求め、dueHour が now より前の場合だけ2点を足す
//     - 同点なら期限が早い方を選ぶ。期限も同じなら入力順で先の方を選ぶ
//   例:
//     jobs: [
//       { title: "A", priority: "high", dueHour: 10, done: false },
//       { title: "B", priority: "low", dueHour: 9, done: false },
//     ]
//     now: 10
//     結果: "B"
//
// 復習 問9、問17、問19、03章Q07問13、04章Q01問11

export function priorityWeight() {}
