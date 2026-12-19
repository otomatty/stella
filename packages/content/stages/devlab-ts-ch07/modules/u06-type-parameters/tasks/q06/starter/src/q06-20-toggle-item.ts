// 問20 item が含まれていれば除き、なければ末尾に足した新しい配列
//     例: toggleItem(["a", "b"], "a") → ["b"]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にします。
// 同じ値はすべて除きます。比較は includes と同じで、NaN と NaN も同じものとして扱います。
// オブジェクトは同じ参照のときだけ一致します。
//
// 追加する関数も同じファイルから export します。
// selectionHistory<T>(items: readonly T[], changes: readonly [T, boolean][],
//   accept: (item: T) => boolean): { selected: T[]; history: T[][]; skipped: number[] }
// 順に [値, 操作するか] を読み、操作しない場合は判定を呼ばずに飛ばします。判定が偽でも飛ばします。
// 飛ばした位置は0始まりで記録し、実行するたび toggleItem で更新した配列のコピーを履歴に追加します。
// 最後の配列、各時点の履歴、元の配列は互いに独立させます。
// 集計用に型 Change<T> = { item: T; enabled: boolean; note: string } と定数 COUNTERS = { selected: 0,
// applied: 0, skipped: 0 } を export します。
// 最後に次の関数も export します。型の指定には次の型演算子とユーティリティ型をそのまま使ってください。
// selectionCounts<T>(items: readonly T[], changes: readonly (Pick<Change<T>,
//   "item"> & Partial<Pick<Change<T>, "enabled">>)[], accept: (item: T) => boolean): Record<keyof
//   typeof COUNTERS, number>
// 変更の enabled は省略時だけ true です。変更を問の前半のタプルに直し、selectionHistory の結果から、
// 最後の選択数、操作した回数、飛ばした回数を集計します。
// 例　selectionCounts([1],[{item:1},{item:2,enabled:false},{item:3},{item:4}],n=>n%2===1) →
//   {selected:1,applied:2,skipped:2}
//
// 復習　問14、問15、問17、問19、07章Q01問8、07章Q02問3、07章Q03問1、07章Q04問14、07章Q05問4

export function toggleItem() {}
