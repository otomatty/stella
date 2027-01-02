// 問18 JSON 形式の設定を読み、失敗したら元の例外を残す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. loadSettings
//   引数: text（string）
//   戻り値: unknown
//     JSON として読める → JSON.parse(text) の結果
//     読めない → "設定を読めません" の Error を投げる
//   条件:
//     - function で宣言し、JSON.parse を try-catch で囲む
//     - 元のエラーを新しい Error の cause に入れる
//   補足: new Error("設定を読めません", { cause: error }) で元のエラーを残せる
//   例: loadSettings("{") → Error "設定を読めません" を投げる
//
// 2. firstSettings
//   引数: lines（readonly string[]）
//   戻り値: { index: number; data: unknown } | null
//     読める行がある → 最初の成功の位置（0始まり）を index、値を data に入れた結果
//     読める行がない → null
//   条件:
//     - 入力順に loadSettings で読み、例外は捕まえて次に進む
//     - 読み取った値が null や false でも成功とする
//   例: firstSettings(["{", "null", "3"]) → { index: 1, data: null }
//
// 復習 問5、問16、問17、04章Q03問13、04章Q04問11

export function loadSettings() {}
