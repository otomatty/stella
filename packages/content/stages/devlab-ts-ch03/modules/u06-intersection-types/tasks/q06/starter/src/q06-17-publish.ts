// 問17 型 Draft（{ title: string }）と、型 Published（Draft & { publishedAt: Date }）を定義して export
// し、publish(draft: Draft, at: Date) を書く。publishedAt を足した Published を返す
//     例: publish({ title: "お知らせ" }, 日時) → { title: "お知らせ", publishedAt: 日時 }
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。
//
// 追加する関数も同じファイルから export します。
// publishReady(drafts: readonly (Draft | null)[], at: Date): Published[]
// 欠測と題名が空白だけの原稿を除き、前後の空白を除いたコピーを publish に渡します。入力順を保ちます。
// 例　publishReady([null,{title:" 月 "},{title:" "},{title:"海"}],new Date(5)) → [{title:"月",
//   publishedAt:new Date(5)},{title:"海",publishedAt:new Date(5)}]
//
// 復習　問3、問4、問16、03章Q03問12、03章Q04問16
// ここに型 Draft、型 Published と関数 publish を書く
