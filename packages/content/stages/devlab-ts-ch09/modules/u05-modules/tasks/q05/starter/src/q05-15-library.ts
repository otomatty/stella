// 問15 shared/q05-modules.lib の export をすべて、library という名前のまとまりとして re-export する（export * as … from …）
//
// 入力: なし（shared/q05-modules.lib の export 全体を、library という名前で再公開する問題）
// 出力: このファイルから import { library } で使えるまとまり library。shared/q05-modules.lib の export がすべて入っている
// 例:
//   library.SITE_NAME → "サンプル商店"
//   library.priceWithTax は shared/q05-modules.lib の priceWithTax と同じ関数
// 条件:
//   - export * as … from … の形で re-export する
//   - export の中身を自分で書き写さない

// ここに re-export を書く
