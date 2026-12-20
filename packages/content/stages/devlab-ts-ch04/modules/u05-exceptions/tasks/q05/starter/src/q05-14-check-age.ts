// 問14 0〜150 でなければ RangeError（throw new RangeError("…")）を投げる。問題なければ何も返さない
//     例: checkAge(200) → RangeError
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// readAge(text: string): number
// 前後の空白を除いた文字列が空か整数に変換できなければ TypeError、
// 範囲外なら checkAge による RangeError とします。
// 例 readAge(" 0 ") → 0
// checkAge は NaN や無限大も範囲外とします。readAge の文字列は Number で数値に変換してください。
//
// 復習 問1、問3、問13、03章Q05問8、04章Q01問5

export function checkAge() {}
