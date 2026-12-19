// 問16 { title, subtitle? } を、subtitle があれば「title: subtitle」、なければ「title」にする
//     例: titleText({ title: "入門", subtitle: "TypeScript" }) → "入門: TypeScript"
// 引数と戻り値には型注釈を付けます。
// 値が省略されたかどうかは undefined と比較して確かめます。
export function titleText(book: { title: string; subtitle?: string }): string {
  return book.subtitle === undefined ? book.title : `${book.title}: ${book.subtitle}`;
}

export function bookCard(book: { readonly id: number; title: string; subtitle?: string }): string {
  const title = book.title.trim();
  const subtitle = (book.subtitle ?? "").trim();
  const text = subtitle === "" ? titleText({ title }) : titleText({ title, subtitle });
  return `#${book.id} ${text}`;
}
