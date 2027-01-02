// 問題
// 型ガード関数は true を返すと、呼び出し側で引数の型が絞られる。
// アサーション関数は例外を投げずに戻ると、引数の型が絞られる。
// 関数を6つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// User 型は定義済み。
//
// 1. isString
//   引数: value（unknown）
//   戻り値: value is string
//     文字列 → true
//     それ以外 → false
//   例: isString("a") → true
//
// 2. isUser
//   引数: value（unknown）
//   戻り値: value is User
//     null でないオブジェクトで、name が文字列、age が数値 → true
//     それ以外 → false
//   例: isUser({ name: "山田", age: 30 }) → true
//
// 3. isUserArray
//   引数: value（unknown）
//   戻り値: value is User[]
//     すべての要素が isUser を満たす配列（空の配列も含む） → true
//     それ以外 → false
//   条件: 配列かどうかは Array.isArray で調べる
//   例: isUserArray([]) → true
//
// 4. assertIsUser
//   引数: value（unknown）
//   戻り値: asserts value is User
//     User の形でない → "User ではありません" の Error を投げる
//     User の形 → 何も返さない
//   例: assertIsUser({ name: "山田" }) → Error "User ではありません" を投げる
//
// 5. parseUsers
//   引数: json（string）※ JSON の文字列
//   戻り値: User[]
//     読み取った値が User の配列 → その配列
//     読み取った値が User の配列でない → "User の配列ではありません" の Error を投げる
//     JSON として読めない → SyntaxError を投げる（メッセージは自由）
//   条件: JSON.parse の結果を unknown 型の変数に入れ、isUserArray で確かめる
//   補足: JSON.parse の戻り値の型は any
//   例: parseUsers('[{"name":"山田","age":30}]') → [{ name: "山田", age: 30 }]
//
// 6. importGroups
//   引数: rejected（number[]）※ 読めなかった行の位置を追加する配列
//   引数: accept（(user: User) => boolean）※ 読み込めた各利用者を受け取り、採用するかを返す
//   引数: ...jsons（string[]）※ 利用者を読み取る行。個数は自由
//   戻り値: User[]
//     読めた行のうち accept が true の人を元の順に並べた配列。いなければ []
//   条件:
//     - 各行を parseUsers で読み取る。1人でも不正ならその行は使わない
//     - 失敗した行だけ、元の位置（0始まり）を rejected の末尾に追加して次へ進む
//     - accept が投げた例外はそのまま伝え、その行の位置は追加しない
//   例:
//     const rejected = [-1];
//     const line = '[{"name":"A","age":18},{"name":"B","age":17}]';
//     importGroups(rejected, (u) => u.age >= 18, "{", line) → [{ name: "A", age: 18 }]
//     rejected → [-1, 0]
//
// 復習 問4、問16、問20、05章Q02問1、05章Q05問18、05章Q07問4、05章Q08問11

export type User = { name: string; age: number };

export function isString() {}

export function isUser() {}

export function isUserArray() {}

export function assertIsUser() {}

export function parseUsers() {}
