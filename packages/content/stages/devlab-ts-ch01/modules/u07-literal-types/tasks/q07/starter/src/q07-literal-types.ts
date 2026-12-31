// 問題
// 1. 関数 move(position, direction) を書いてください
//    - direction には "up" か "down" だけを渡せるように、リテラル型で型注釈を付ける
//    - "up" なら position + 1、"down" なら position - 1 を返す
//    ヒント: "up" | "down" のように | でつなぐと、どちらかの値だけを受け付ける型になる
//            （| の詳しい使い方は03章で扱う）
//
// 2. 定数 START_POSITION を、export を付けて宣言してください
//    - 値は 0。型注釈は書かずに、推論される型が 0 になるようにする
//
// 追加する関数も同じファイルから export します。
// elevator(floor: number, input: string, locked: boolean): "上昇" | "下降" | "停止" | "入力エラー"
// 階は0〜5の整数です。前後の空白と英字の大小を無視して up か down を読みます。
// 無効な入力、範囲外の階は先に入力エラーにします。
// ロック中、または move の行き先が START_POSITION〜5 の外なら停止します。ほかは移動方向を返します。
// 例 elevator(0," UP ",false) → "上昇"
// START_POSITION には01章Q01で学んだ再代入しない宣言を選びます。
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問9、問13、問14、01章Q01問1、01章Q02問16、01章Q03問1、01章Q04問9、01章Q05問9、01章Q06問18

export function move() {}

// ここに START_POSITION を宣言する
