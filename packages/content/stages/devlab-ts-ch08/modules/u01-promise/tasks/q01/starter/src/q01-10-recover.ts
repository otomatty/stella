// 問10 catch で、promise が失敗したら 0 で解決する Promise にする
//     例: recover(Promise.reject(new Error("x"))) → 0 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
//
// 追加する関数も同じファイルから export します。
// readOrZero(text: Promise<string>): Promise<number>
// 文字列を数に変換し、NaN なら Error で失敗させます。
// 入力の失敗と変換の失敗は、最後に recover でどちらも0にします。
// 例　readOrZero(Promise.resolve("-3")) → -3 で解決
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習　問5、問9、04章Q05問6、05章Q09問12

export function recover() {}
