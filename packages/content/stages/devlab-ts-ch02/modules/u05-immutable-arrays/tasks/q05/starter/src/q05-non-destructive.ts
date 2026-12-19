// 問題
// 本を表す型 Book は定義済みです。次の3つの関数を書いてください。
// どの関数も、引数の配列は readonly Book[] にし、元の配列を変えずに新しい配列を返すこと。
//
// 1. addItem(books, book)
//    末尾に book を足した新しい配列を返す
//
// 2. removeAt(books, index)
//    index 番目の要素を取り除いた新しい配列を返す。
//    index が 0 未満、books の長さ以上、または整数でないときは Error を投げる
//
// 3. sortByPrice(books)
//    価格の安い順に並べた新しい配列を返す。同じ価格なら元の順のまま
//
// 説明すること（答えは、この下に // のコメントで書く）
// - readonly Book[] の引数に対して books.sort() を呼ぶと、どうなるか。それはなぜか
//
// 追加する関数も同じファイルから export します。
// replaceBook(books: readonly Book[], index: number, replacement: Book, options: { maxPrice?: number }): Book[]
// removeAt で指定位置を除き、addItem で交換後の本を末尾に追加します。上限価格があればその金額以下に絞り、
// sortByPrice で安い順にします。同額では追加順を保ちます。位置が不正なら Error。入力は変更しません。
// 例　replaceBook(Object.freeze([{title:"a",price:100},{title:"b",price:30},{title:"c",price:80}]),0,
//   {title:"d",price:30},{maxPrice:30}) → [{title:"b",price:30},{title:"d",price:30}]
//
// 復習　問15、問17、問18、02章Q01問7、02章Q02問6、02章Q04問14

export type Book = {
  title: string;
  price: number;
};

export function addItem() {}

export function removeAt() {}

export function sortByPrice() {}
