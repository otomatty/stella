// 問12 interface Validator（validate(value: string): boolean）と、
// それを実装する class MinLength(min) を書く。文字数が min 以上なら true
//     例: new MinLength(3).validate("ab") → false
// 型は interface で宣言し、クラスには implements Validator を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに Validator と MinLength を書く
//
// 追加する関数も同じファイルから export します。
// validInputs(rules: readonly Validator[], values: readonly string[]): string[]
// 全規則を通る値だけを順に返します。最初の失敗以降の規則はその値には適用しません。
// 例 validInputs([new MinLength(2),{validate:v=>v.startsWith("a")}],["b","ab","abc","bc"]) → ["ab","abc"]
//
// 復習 問2、問6、問11、05章Q07問6、06章Q02問2
