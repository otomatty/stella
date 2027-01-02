// 問11 キーと値を入れ替えたオブジェクトを返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// invert
//   引数: record（{ [key: string]: string }）
//   戻り値: { [value: string]: string }
//     元の値をキー、元のキーを値にした新しい表。空の表なら {}
//   条件:
//     - 表に登録された項目を Object.entries で取り出す
//     - 同じ値が複数あれば、Object.entries で最後に出たキーを残す
//     - toString・constructor・__proto__ もほかのキーと同じように扱う
//     - 元の record は変えない
//   補足: キーと値のペアから表を作るには Object.fromEntries が使える
//   例: invert({ a: "x", b: "y" }) → { x: "a", y: "b" }
//   例: invert({ a: "x", b: "x", c: "__proto__" }) → { x: "b", ["__proto__"]: "c" }
//   （図は Web の問題ページにあります）
//
// 復習 問2、問9、問10、02章Q06問2

export function invert() {}
