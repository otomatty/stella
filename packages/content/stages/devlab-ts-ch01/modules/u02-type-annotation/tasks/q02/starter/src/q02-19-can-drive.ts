// 問19 18歳以上で、免許を持っていれば true を返す
// 引数: age（number。年齢）、hasLicense（boolean。免許を持っていれば true）
// 出力: 18 歳以上で、かつ免許を持っているときだけ true（boolean）。どちらか一方でも満たさなければ false
// 例:
//   canDrive(20, true) → true
//   canDrive(20, false) → false
//   canDrive(17, true) → false
// 条件: 引数にも戻り値にも型注釈を付ける。引数の型は (number, boolean)、戻り値の型は boolean になる。
//
// 追加する関数も同じファイルから export します。
// canRent(age: number, hasLicense: boolean, years: number, accompanied: boolean): boolean
// canDrive を満たし、運転経験が2年以上か同乗者がいるときだけ借りられます。年齢と経験年数は0以上の整数です。
// 例　canRent(18,true,0,true) → true
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問3、問13、問16、01章Q01問15

export function canDrive() {}
