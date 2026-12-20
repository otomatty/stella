// 問題
// 配列を集合として扱う関数を、Set を使って書いてください。引数の配列は変えないこと。
// 型変数（07章）を使い、どんな要素の配列にも使えるようにする。1〜4 の戻り値は配列（T[]）、
// 5 の isSubset は boolean にします。
// Set の union や intersection などのメソッドは、このテンプレートの設定（ES2022）では使えないので、自分で書く。
//
// 1. unique(items): 重複を除いた配列。順は最初に出てきた順
// 2. intersection(a, b): a と b の両方にある要素の配列。a の順、重複なし
// 3. difference(a, b): a にあって b にない要素の配列。a の順、重複なし
// 4. union(a, b): a か b のどちらかにある要素の配列。
// a の要素を a の順に、その後に b にだけある要素を b の順に。重複なし
// 5. isSubset(a, b): a の要素がすべて b にあれば true（a が空なら true）
//
// 所属を判定する intersection、difference、isSubset では Set の has を使うこと
//
// 説明すること（答えは、この下に // のコメントで書く）
// - 要素が1万個の配列どうしの intersection を、配列の includes で書いた場合と Set の has で書いた場合で、
//   比べる回数はおよそ何回になるか
//
// 追加する関数も同じファイルから export します。
// memberships<T>(groups: ReadonlyMap<string, readonly T[]>, requested: readonly T[]): Map<string,
//   { all: boolean; present: T[]; missing: T[] }>
// 登録されたグループごとに、要望をすべて満たすか isSubset で調べます。intersection と difference で、
// 含まれる値と不足した値をそれぞれ要望の初出順に並べます。
// intersection、difference、isSubset は function で宣言し、関数内で Set の has を呼びます。
//
// 復習 問12、問14、問20、07章Q06問14、07章Q08問15、09章Q01問12

export function unique() {}

export function intersection() {}

export function difference() {}

export function union() {}

export function isSubset() {}
