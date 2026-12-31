// 問20 自分の担当だけを完了にし、残りの件数を数える
//
// 関数を2つ作り、どちらも同じファイルから export します。
//
// ## 1. `countUnfinished`
//
// `"closed"` でないチケットの件数を返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Ticket` 型を使う
// - `status` で状態を見分ける
//
// **例**
//
// ```ts
// countUnfinished([
//   { status: "open", title: "A" },
//   { status: "assigned", title: "B", assignee: "山" },
//   { status: "closed", title: "C", resolution: "済" },
// ])
// → 2
// ```
//
// ## 2. `finishMine`
//
// 自分の担当を完了にする操作の結果を返します。
//
// ```ts
// finishMine(
//   rows: readonly Ticket[],
//   me: string,
//   resolution: string,
// ): { ok: true; tickets: Ticket[]; left: number } | { ok: false; error: "空欄" | "担当なし" }
// ```
//
// 1. `resolution` の前後の空白を除きます。空の文字列なら `{ ok: false, error: "空欄" }` を返します。
// 2. `me` が担当するチケットがなければ `{ ok: false, error: "担当なし" }` を返します。
// 3. `me` が担当するチケットだけを `"closed"` にし、空白を除いた解決内容を付けます。
// 4. `ok` を `true` にします。更新後の一覧を `tickets` に、`countUnfinished` で数えた残りの件数を `left` に入れて返します。
//
// - 完了にしたチケットに `assignee` は残しません。
// - 元の一覧は変更しません。
//
// **例**
//
// ```ts
// finishMine(
//   [{ status: "assigned", title: "a", assignee: "山" }, { status: "open", title: "b" }],
//   "山",
//   " 済 ",
// )
// → {
//   ok: true,
//   tickets: [{ status: "closed", title: "a", resolution: "済" }, { status: "open", title: "b" }],
//   left: 1,
// }
// ```
//
// 復習 問14、問15、問17、問19、03章Q04問16、03章Q05問12、03章Q07問19

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function countUnfinished() {}
