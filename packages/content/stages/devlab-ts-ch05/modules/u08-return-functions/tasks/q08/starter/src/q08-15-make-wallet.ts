// 問15 出し入れできる財布を作る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// makeWallet
//   引数: initial（number）※ 最初の残高
//   戻り値: { deposit: (n: number) => number; withdraw: (n: number) => number; balance: () => number }
//     deposit → 残高に n を足し、足した後の残高を返す関数
//     withdraw → 残高から n を引き、引いた後の残高を返す関数
//     balance → 今の残高を返す関数
//   条件:
//     - 残高は外側の関数の変数に置き、財布ごとに分ける
//     - withdraw は、n が残高より多ければ "残高が足りません" の Error を投げ、残高を変えない
//   例:
//     const w = makeWallet(1000);
//     w.withdraw(300) → 700
//     w.withdraw(900) → Error "残高が足りません" を投げる
//     w.balance() → 700
//
// 復習 問7、問11、問12、05章Q02問13

export function makeWallet() {}
