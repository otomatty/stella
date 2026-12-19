// 問13 shared/q05-modules.lib のデフォルト export を、greetUser という名前で re-export する（export {
// default as … } from …）
//
// 入力: なし（shared/q05-modules.lib のデフォルト export を、名前付きで再公開する問題）
// 出力: このファイルから import { greetUser } で使える関数 greetUser。
// shared/q05-modules.lib のデフォルト export の関数 greet と同じ関数（作り直さない）
// 例:
//   greetUser("佐藤") → "ようこそ、佐藤さん"
// 条件:
//   - export { default as … } from … の形で re-export する
//   - 関数を自分で書き直さない
//
// 追加する関数も同じファイルから export します。
// greetCounts(names: readonly string[]): Map<string, number>
// 共有ファイルのデフォルト export を読み込み、前後の空白を除いて空でない名前ごとに挨拶を作ります。
// 同じ挨拶が何回できたかを数え、初出順に返します。
//
// 復習　問8、問11、問12、06章Q01問20、09章Q01問11
// ここに re-export を書く
