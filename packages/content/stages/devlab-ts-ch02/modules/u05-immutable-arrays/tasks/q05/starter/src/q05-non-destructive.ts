// 問題
// 元の本の配列を残し、追加・取り除き・並べ替え・交換をする。
// 関数を4つ書く。すべて export する。
// Book 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. addItem
//   引数: books（readonly Book[]）
//   引数: book（Book）※ 追加する本
//   戻り値: Book[]
//     末尾に book を足した新しい配列
//   条件: 元の配列を変えない
//   例:
//     books: [{ title: "TypeScript入門", price: 2800 }]
//     book: { title: "Node.js入門", price: 3000 }
//     結果: [{ title: "TypeScript入門", price: 2800 }, { title: "Node.js入門", price: 3000 }]
//
// 2. removeAt
//   引数: books（readonly Book[]）
//   引数: index（number）※ 取り除く本の位置。0から数える
//   戻り値: Book[]
//     index が範囲内の整数 → その位置の本を除いた新しい配列
//     負の数、要素数以上、または整数以外 → Error を投げる
//   条件:
//     - 元の配列を変えない
//     - 残る本の順番を保つ
//     - Error のメッセージは自由
//   例:
//     books: [{ title: "a", price: 100 }, { title: "b", price: 30 }]
//     index: 0
//     結果: [{ title: "b", price: 30 }]
//   例: removeAt([], 0) → Error を投げる
//
// 3. sortByPrice
//   引数: books（readonly Book[]）
//   戻り値: Book[]
//     価格の安い順に並べた新しい配列
//   条件:
//     - 元の配列を変えない
//     - 同じ価格の本は元の順番を保つ
//   例:
//     books: [{ title: "a", price: 100 }, { title: "b", price: 30 }, { title: "c", price: 30 }]
//     結果: [{ title: "b", price: 30 }, { title: "c", price: 30 }, { title: "a", price: 100 }]
//
// 4. replaceBook
//   引数: books（readonly Book[]）
//   引数: index（number）※ 交換する本の位置。0から数える
//   引数: replacement（Book）※ 交換後に入れる本
//   引数: options（{ maxPrice?: number }）※ maxPrice は価格の上限
//   戻り値: Book[]
//     index が範囲内の整数 → 交換後の本を価格順に並べた新しい配列
//     負の数、要素数以上、または整数以外 → Error を投げる
//   条件:
//     - removeAt で指定位置の本を除き、addItem で replacement を末尾に足す
//     - maxPrice があれば、その金額以下の本だけを残す。0も上限に使う
//     - 上限以下の本が残らなければ []
//     - maxPrice を省略したときや undefined のときは価格で絞らない
//     - sortByPrice で安い順に並べる。同額なら追加した本は後ろに置く
//     - 元の配列や本を変えない
//     - Error のメッセージは自由
//   例:
//     books: [{ title: "a", price: 100 }, { title: "b", price: 30 }, { title: "c", price: 80 }]
//     index: 0
//     replacement: { title: "d", price: 30 }
//     options: { maxPrice: 30 }
//     結果: [{ title: "b", price: 30 }, { title: "d", price: 30 }]
//   例: replaceBook([{ title: "a", price: 1 }], 0, { title: "b", price: 50 }, { maxPrice: 0 }) → []
//   （図は Web の問題ページにあります）
//
// 復習 問15、問17、問18、02章Q01問7、02章Q02問6、02章Q04問14

export type Book = {
  title: string;
  price: number;
};

export function addItem() {}

export function removeAt() {}

export function sortByPrice() {}
