// 問13 月（1〜12）が第何四半期かを返す。1〜3月は 1、4〜6月は 2、7〜9月は 3、10〜12月は 4。
// それ以外は Error を投げる
//     例: quarterOf(5) → 2
// 引数と戻り値に型注釈を付けます。
// switch 文で分けます。
// 同じ処理になる case は続けて並べます。
// どの case にも当てはまらない値は default で扱います。
//
// 追加する関数も同じファイルから export します。
// fiscalQuarter(month: number): 1 | 2 | 3 | 4
// 4月開始の年度に置き換え、4〜6月が第1四半期、1〜3月が第4四半期です。
// quarterOf を使い、1〜12でなければ Error にします。
// 例 fiscalQuarter(4) → 1
// quarterOf は function で宣言し、引数を switch で2つ以上の case に分けてください。
//
// 復習 問2、問7、問12、04章Q01問5

export function quarterOf() {}
