// 問14 NumberCache。値の入れ物 { [key: string]: number } は private（初期値 {}）。
// set(key, value)（何も返さない）、get(key)（なければ undefined）、has(key)（あれば true）
//     例: set("a", 1) の後の has("a") → true
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// getOrSet(key: string, create: (key: string) => number): number は未登録のときだけ create を呼び、
//   結果を保存して返します。登録済みの0も有効です。
//
// 復習　問5、問7、問13、05章Q05問2、05章Q07問4、06章Q01問16

export class NumberCache {}
