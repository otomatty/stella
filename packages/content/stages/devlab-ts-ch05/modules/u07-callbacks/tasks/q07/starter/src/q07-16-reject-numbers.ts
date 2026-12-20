// 問16 predicate が true の要素を除いた配列を返す
//     例: rejectNumbers([1, 2, 3], (n) => n === 2) → [1, 3]
// 引数と戻り値には型注釈を付けてください。
// rejectNumbers の引数は numbers: readonly number[], predicate: (n: number) => boolean です。
// map、filter、find、some、every、reduce などは使わず、for-of や for で回してコールバックを直接呼んでください。
//
// 追加する関数も同じファイルから export します。
// rejectAndMap(values: readonly number[], reject: (n: number) => boolean,
//   transform: (n: number) => number): number[]
// rejectNumbers の結果だけに transform を順に適用します。入力は変更しません。
// 例 rejectAndMap([-1,0,2],n=>n<0,n=>n+2) → [2,4]
// rejectNumbers は function で宣言し、for または for-of の中で渡された関数を呼びます。
//
// 復習 問2、問6、問11、05章Q01問15、05章Q02問17

export function rejectNumbers() {}
