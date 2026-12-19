// 問16 型 Post を Identified & Timestamped & { title: string } として定義して export し、
// postTitle(post: Post) を書く。「#1 はじめまして」
//     例: postTitle({ id: 1, createdAt: 日時, title: "はじめまして" }) → "#1 はじめまして"
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。
//
// 追加する関数も同じファイルから export します。
// latestTitle(posts: readonly Post[]): string | null
// createdAt が最も新しい投稿を postTitle で表示します。比較には日時の getTime() が返す数値を使えます。
// 同時刻なら先頭、空なら null。配列は変更しません。
// 例　latestTitle([{id:1,title:"古",createdAt:new Date(0)},{id:2,title:"新",createdAt:new Date(10)},
//   {id:3,title:"同",createdAt:new Date(10)}]) → "#2 新"
//
// 復習　問10、問13、問14、02章Q05問9、03章Q03問20

export type Timestamped = { createdAt: Date };

export type Identified = { id: number };

// ここに型 Post と関数 postTitle を書く
