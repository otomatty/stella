// 問20 { user, time } の配列から、ユーザーごとのいちばん大きい time の Map を返す（キーは最初に出てきた順）
//     例: lastSeen([{ user: "a", time: 5 }, { user: "a", time: 3 }]) → Map { "a" => 5 }
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// activity(events: readonly { user: string; time: number }[], since: number,
//   limit: number): { user: string; last: number; visits: number }[]
// lastSeen で得た最終時刻が since 以上の人について、since 以上の記録だけを数えます。
// 最終時刻の新しい順に最大 limit 人まで返し、同時刻は期間外も含めた初出順にします。limit は0以上の整数です。
// 例 activity([{user:"b",time:0},{user:"a",time:5},{user:"b",time:5},{user:"a",time:3},{user:"c",
//   time:2}],3,2) → [{user:"b",last:5,visits:1},{user:"a",last:5,visits:2}]
//
// 復習 問15、問18、問19、07章Q05問17、07章Q08問19

export function lastSeen() {}
