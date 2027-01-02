// 問題
// 関数を2つと定数を1つ書く。すべて export する。
// 関数は function で宣言し、引数と戻り値に型注釈を付ける。
//
// 1. move
//   引数: position（number）※ 今の位置
//   引数: direction（"up" | "down"）※ 移動する向き
//   戻り値: number
//     direction が "up" → position を1増やした値
//     direction が "down" → position を1減らした値
//   条件: direction の型はリテラル型を | でつなぐ
//   補足:
//     - | でつなぐと、そのどれかの値だけを受け付ける型になる
//     - | の詳しい使い方は03章で扱う
//   例: move(5, "up") → 6
//   例: move(0, "down") → -1
//
// 2. 定数 START_POSITION
//   値: 0
//   条件:
//     - q01 で学んだ、再代入しない宣言を使う
//     - 型注釈は書かない。推論される型は0
//
// 3. elevator
//   引数: floor（number）※ 今いる階。整数
//   引数: input（string）※ 移動する向きの入力
//   引数: locked（boolean）※ ロック中なら true
//   戻り値: "上昇" | "下降" | "停止" | "入力エラー"
//     入力が "up" でも "down" でもない → "入力エラー"
//     今いる階が0〜5の範囲外 → "入力エラー"
//     入力も階も正しく、ロック中か行き先が範囲外 → "停止"
//     移動できて "up" → "上昇"
//     移動できて "down" → "下降"
//   条件:
//     - input の前後の空白と英字の大小を無視する
//     - ロック中でも、範囲外の階や無効な入力は "入力エラー"
//     - 行き先は move で求め、START_POSITION から5までを範囲とする
//   例: elevator(0, " UP ", false) → "上昇"
//   例: elevator(0, "down", false) → "停止"
//   例: elevator(2, "side", true) → "入力エラー"
//   （図は Web の問題ページにあります）
//
// 復習 問9、問13、問14、01章Q01問1、01章Q02問16、01章Q03問1、01章Q04問9、01章Q05問9、01章Q06問18

export function move() {}

// ここに START_POSITION を宣言する
