// 問12 "月"〜"金" は "平日"、"土" と "日" は "週末"、それ以外は Error を投げる
//     例: dayKind("土") → "週末"
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
// 同じ処理になる case は続けて並べます。
// どの case にも当てはまらない値は default で扱います。
//
// 追加する関数も同じファイルから export します。
// busPrice(day: string, age: number): number
// dayKind で曜日を確かめ、6歳未満0円、6〜12歳120円、13歳以上240円を基本とし、週末は半額です。
// 曜日の誤りは無料の場合も Error です。
// 例 busPrice("日",12) → 60
// dayKind は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習 問1、問2、問5、04章Q01問10

export function dayKind() {}
