// 問7 定数 FLAGS を { beta: true, debug: false } として宣言する
// 定数の宣言に as const を付ける。
//
// 追加する関数も同じファイルから export します。
// enabled(key: "beta" | "debug", override: boolean | undefined): boolean
// 指定値があれば優先し、undefined のときだけ FLAGS から対応する値を読んでください。
// 例 enabled("beta",undefined) → true
// 定数の宣言には as const を使います。
//
// 復習 問4、問6、02章Q02問20
// ここに FLAGS を宣言する
