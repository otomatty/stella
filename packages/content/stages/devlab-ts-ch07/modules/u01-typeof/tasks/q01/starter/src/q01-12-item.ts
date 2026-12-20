// 問12 型 Item を、関数 makeItem の戻り値の型として作る（ReturnType<typeof makeItem>）
//
// 入力: 定義済みの関数 makeItem（書き換えない）
// 出力: export する型 Item。makeItem が返すオブジェクトの型（{ name: string; price: number;
// createdAt: number }）と同じになる
// 例:
//   const i: Item = { name: "a", price: 100, createdAt: 0 }  // 代入できる
//   const i: Item = { name: "a", price: 100 }  // 代入できない（createdAt が足りない）
// 条件:
//   - オブジェクトの形を手で書き並べず、makeItem の型から作る
//   - 定義済みの関数は書き換えない
//   - ReturnType を使う
//
// 追加する関数も同じファイルから export します。
// affordable(items: readonly Item[], limit: number): Item[]
// 価格が上限以下の品を選び、価格の低い順でコピーを返します。同額なら入力順で、元の配列は変更しません。
//
// 復習 問3、問10、問11、05章Q03問19、06章Q01問14

export function makeItem(name: string, price: number) {
  return { name, price, createdAt: 0 };
}

// ここに型 Item を書く
