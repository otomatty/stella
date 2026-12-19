// 問8 a が成功したら then の中で次の処理 b() を1度だけ始め、2つの値の合計を返す。
// a が失敗したら b は呼びません。b の型は () => Promise<number> です
//     例: addBoth(Promise.resolve(1), () => Promise.resolve(2)) → 3 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習　問5、問7、05章Q07問2

export function addBoth() {}
