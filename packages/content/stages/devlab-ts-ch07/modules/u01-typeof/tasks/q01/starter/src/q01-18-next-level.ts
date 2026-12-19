// 問18 1 → 2 → 3 の順に次のレベルを返す（3 は 3 のまま）。引数と戻り値の型は (typeof LEVELS)[number]
//     例: nextLevel(1) → 2
// 定義済みの定数は書き換えません。
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// levelHistory(start: (typeof LEVELS)[number], ...steps: ("up" | "reset" | "stay")[]): (typeof LEVELS)[number][]
// up は nextLevel、reset は開始時の値に戻し、stay は変更しません。各操作後のレベルを順に返します。
// 例　levelHistory(2,"up","up","reset","stay") → [3,3,2,2]
// 元の関数は function で宣言し、指定された値から typeof を使って直接型を作ります。
//
// 復習　問5、問15、問17、06章Q01問19、06章Q05問19

export const LEVELS = [1, 2, 3] as const;

export function nextLevel() {}
