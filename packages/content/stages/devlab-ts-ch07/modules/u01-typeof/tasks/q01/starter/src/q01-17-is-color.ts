// 問17 文字列が COLORS のどれかなら true。戻り値の型は text is (typeof COLORS)[number]
//     例: isColor("red") → true
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// palette(raw: readonly string[], reject: (s: string) => void): (typeof COLORS)[number][]
// 前後の空白を除いて小文字にした後、isColor で判定します。正しい色は初出順に1回ずつ、
// 不正な入力は元の文字列のまま1件ずつ reject に渡します。
// 元の関数は function で宣言し、指定された値から typeof を使って直接型を作ります。
//
// 復習 問9、問11、問13、05章Q09問4、06章Q01問20

export const COLORS = ["red", "green", "blue"] as const;

export function isColor() {}
