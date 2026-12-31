// 問6 テーマの色と角の丸みを表示用の文字列にする
// 定数を1つ、関数を1つ書く。どちらも export する。
//
// 1. 定数 THEME
//   値: { primary: "#0066ff", radius: 4 }
//   型: { readonly primary: "#0066ff"; readonly radius: 4 }
//   条件: 宣言に as const を付ける
//
// 2. themeStyle
//   引数: options（{ radius?: number }） ※ radius は角の丸み
//   戻り値: string
//     THEME の色と角の丸みを "#0066ff / 4px" の形でつないだ文字列
//   条件: options.radius があればその値（0も含む）、なければ THEME.radius を使う
//   例: themeStyle({}) → "#0066ff / 4px"
//   例: themeStyle({ radius: 0 }) → "#0066ff / 0px"
//
// 復習 問2、問4、02章Q02問20

// ここから下に書く
