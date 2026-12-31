// 問7 機能が有効かを個別の指定と既定値から決める
// 定数を1つ、関数を1つ書く。どちらも export する。
//
// 1. 定数 FLAGS
//   値: { beta: true, debug: false }
//   型: { readonly beta: true; readonly debug: false }
//   条件: 宣言に as const を付ける
//
// 2. enabled
//   引数: key（"beta" | "debug"） ※ 機能の名前
//   引数: override（boolean | undefined） ※ 個別の指定
//   戻り値: boolean
//     override が true または false → override
//     override が undefined → FLAGS の key に対応する値
//   例: enabled("beta", undefined) → true
//   例: enabled("beta", false) → false
//
// 復習 問4、問6、02章Q02問20

// ここから下に書く
