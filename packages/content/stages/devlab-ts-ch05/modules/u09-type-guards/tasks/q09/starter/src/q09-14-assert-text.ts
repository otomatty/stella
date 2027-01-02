// 問14 文字列を確かめ、空白を整えて一覧に足す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. assertText
//   引数: value（unknown）
//   戻り値: asserts value is string
//     文字列でない → "文字列ではありません" の Error を投げる
//     文字列 → 何も返さない
//   条件: any は使わない
//   例: assertText(1) → Error "文字列ではありません" を投げる
//
// 2. appendText
//   引数: target（string[]）※ 追加先の配列
//   引数: value（unknown）
//   戻り値: void
//     value の前後の空白を除き、空でなければ target の末尾に足す
//   条件:
//     - 先に assertText を呼ぶ
//     - 失敗したら、元の Error をそのまま伝え、配列を変えない
//     - any は使わない
//   例:
//     const target = ["前"];
//     appendText(target, " 海 ");
//     appendText(target, " ");
//     target → ["前", "海"]
//
// 復習 問1、問7、問11、04章Q05問13、05章Q02問1

export function assertText() {}
