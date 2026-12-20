// 問20 closed でないチケットの数を返す
//     例: countUnfinished([open, assigned, closed]) → 2
// 引数と戻り値に型注釈を付ける。
// 定義済みの Ticket 型を使い、status で状態を見分ける。
//
// 追加する関数も同じファイルから export します。
// finishMine(rows: readonly Ticket[], me: string, resolution: string): { ok: true; tickets: Ticket[];
//   left: number } | { ok: false; error: "空欄" | "担当なし" }
// 解決内容は前後の空白を除き、空なら「空欄」の失敗。次に自分の担当がなければ「担当なし」です。
// 成功時は自分の担当だけを closed にし、assignee は残しません。
// 元の一覧は変更せず、更新後の一覧と countUnfinished の残件数を返します。
// 例 finishMine([{status:"assigned",title:"a",assignee:"山"},{status:"open",title:"b"}],"山"," 済 ") →
//   {ok:true,tickets:[{status:"closed",title:"a",resolution:"済"},{status:"open",title:"b"}],left:1}
//
// 復習 問14、問15、問17、問19、03章Q04問16、03章Q05問12、03章Q07問19

export type Ticket =
  | { status: "open"; title: string }
  | { status: "assigned"; title: string; assignee: string }
  | { status: "closed"; title: string; resolution: string };

export function countUnfinished() {}
