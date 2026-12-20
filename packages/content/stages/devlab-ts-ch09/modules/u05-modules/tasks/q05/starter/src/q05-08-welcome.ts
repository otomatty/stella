// 問8 shared/q05-modules.lib のデフォルト export（関数 greet）を import し、
// greet(name) の後ろに "！" を付けて返す welcome(name) を書く
//
// 入力: name（文字列）
// 出力: 文字列。shared/q05-modules.lib のデフォルト export の関数 greet が返すあいさつの後ろに「！」を付けたもの
// 例:
//   welcome("山田") → "ようこそ、山田さん！"
// 条件:
//   - shared/q05-modules.lib のデフォルト export を import して使う（あいさつの文を自分で書き直さない）
//   - 引数と戻り値に型注釈を付ける
//
// 追加する関数も同じファイルから export します。
// welcomeAll(names: readonly string[]): string[]
// 名前の前後の空白を除き、空欄と重複を除いて初出順に welcome の結果を並べます。
// 例 welcomeAll([" 海","山","海"," "]) → ["ようこそ、海さん！","ようこそ、山さん！"]
//
// 復習 問6、問7、06章Q01問20、09章Q02問5

export function welcome() {}
