// 問13 ラベルを付けた項目の一覧を作る
// 関数を2つ、function で書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. labeled
//   引数: label（string）※ ラベル
//   引数: ...items（string[]）※ 項目。個数は自由
//   戻り値: string
//     項目がある → "[todo] 買い物, 掃除" の形。項目は ", " でつなぐ
//     項目が1つもない → "[todo]" の形
//   例: labeled("todo", "買い物", "掃除") → "[todo] 買い物, 掃除"
//
// 2. appendLabel
//   引数: log（string[]）※ 結果を書き足す配列
//   引数: label（string）※ ラベル
//   引数: ...items（string[]）※ 項目。個数は自由
//   戻り値: void
//     labeled の結果を log の末尾に1行足す。項目がなくても1行足す
//   条件:
//     - 各項目の前後の空白を除き、空になった項目を飛ばす
//     - 同じ項目は最初の1件だけ残し、出てきた順で labeled に渡す
//   例:
//     const log = ["先頭"];
//     appendLabel(log, "色", " 赤 ", "", "青", "赤");
//     log → ["先頭", "[色] 赤, 青"]
//
// 復習 問6、問10、問12、05章Q02問1、05章Q03問14

export function labeled() {}
