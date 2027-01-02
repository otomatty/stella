// 問10 百分率を読み取り、割引後の価格を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. parseRatio
//   引数: text（string）※ "50%" のような百分率の文字列
//   戻り値: number
//     "%" の前に有限の数がある → その数を 100 で割った値
//     形式が不正 → "割合ではありません: <text>" の Error を投げる
//   条件:
//     - "%" は末尾。slice で数値部分を取り出す
//     - 数値部分が空文字か空白だけなら不正
//     - Number で変換し、Number.isFinite で有限か確かめる
//     - <text> には元の text を入れる
//   例: parseRatio("12.5%") → 0.125
//
// 2. applyPercent
//   引数: price（number）※ 割引前の価格
//   引数: text（string）※ 割引率
//   戻り値: number
//     割引率が0〜100%の範囲外 → RangeError を投げる（メッセージは自由）
//     それ以外 → 値引額を引いた価格
//   条件:
//     - parseRatio で割引率を読み取る。失敗したらその Error をそのまま投げる
//     - price に割引率を掛け、1円未満を切り捨てた値を値引額にする
//   例: applyPercent(105, "10%") → 95
//   例: applyPercent(20, "101%") → RangeError を投げる
//
// 復習 問2、問7、04章Q01問9、04章Q05問3

export function parseRatio() {}
