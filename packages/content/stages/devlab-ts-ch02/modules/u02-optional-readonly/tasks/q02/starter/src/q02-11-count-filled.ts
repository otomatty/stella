// 問11 { a?, b?, c? } のうち、値があるプロパティの数を返す
//     例: countFilled({ a: "x", c: "z" }) → 2
// 引数と戻り値には型注釈を付けます。
// 値が省略されたかどうかは undefined と比較して確かめます。
// 空文字列も指定された値として扱ってください。
//
// 追加する関数も同じファイルから export します。
// canSubmit(form: { a?: string; b?: string; c?: string }, allowed: boolean): boolean
// 許可があり、a が指定され、かつ合計2項目以上が指定されている場合だけ true。指定数は countFilled を使います。
// 例 canSubmit({a:"",c:"x"},true) → true
//
// 復習 問2、問7、問9、02章Q01問6

export function countFilled() {}
