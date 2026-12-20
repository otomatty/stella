// 問7 Stock。在庫 { [item: string]: number } は private（初期値 {}）。
// add(item, n) で増やす（何も返さない）。count(item) で数を返す（なければ 0）
//     例: add("りんご", 3) の後の count("りんご") → 3
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// take(item: string, n: number): boolean は在庫が足りる場合だけ n 個減らして true、
//   足りなければ false を返します。個数は正の整数です。
//
// 復習 問3、問5、04章Q01問3、06章Q01問8

export class Stock {}
