// 問8 照明の明るさを下げる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Light 型は定義済み（state で点灯と消灯を見分ける）。
//
// 1. dim
//   引数: light（Light）
//   引数: amount（number）※ 明るさを下げる量
//   戻り値: Light
//     state が "off" → light をそのまま返す
//     点灯中で brightness から amount を引くと 0 以下 → { state: "off" }
//     それ以外 → state が "on" で、差を brightness に入れた照明
//   条件: light は変更せず、調整した結果は新しいオブジェクトで返す
//   例: dim({ state: "on", brightness: 80 }, 30) → { state: "on", brightness: 50 }
//
// 2. dimBy
//   引数: light（Light）
//   引数: amounts（readonly number[]）※ 0以上の調整量を並べた配列
//   戻り値: Light
//     すべての調整を終えた照明。途中で消灯したら消えたまま
//   条件:
//     - amounts の順に dim を使い、前の結果を次の入力にする
//     - light と amounts は変更しない
//   例: dimBy({ state: "on", brightness: 40 }, [10, 30, 1]) → { state: "off" }
//   （図は Web の問題ページにあります）
//
// 復習 問6、問7、03章Q01問14、03章Q04問5

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function dim() {}
