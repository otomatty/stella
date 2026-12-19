// 問16 { title, subtitle? } を、subtitle があれば「title: subtitle」、なければ「title」にする
//     例: titleText({ title: "入門", subtitle: "TypeScript" }) → "入門: TypeScript"
// 引数と戻り値には型注釈を付けます。
// 値が省略されたかどうかは undefined と比較して確かめます。
//
// 追加する関数も同じファイルから export します。
// bookCard(book: { readonly id: number; title: string; subtitle?: string }): string
// 題名と副題の前後の空白を取り、空の副題は省略して titleText で組み立てます。
// 先頭に # と番号と空白を加え、元の本は変えません。
// 例　bookCard({id:2,title:" 月 ",subtitle:" 海 "}) → "#2 月: 海"
//
// 復習　問3、問9、問13、01章Q05問9、02章Q01問7

export function titleText() {}
