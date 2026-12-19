// 問15 shared/q05-modules.lib の export をすべて、library という名前のまとまりとして re-export
// する（export * as … from …）
//
// 入力: なし（shared/q05-modules.lib の export 全体を、library という名前で再公開する問題）
// 出力: このファイルから import { library } で使えるまとまり library。
// shared/q05-modules.lib の export がすべて入っている
// 例:
//   library.SITE_NAME → "サンプル商店"
//   library.priceWithTax は shared/q05-modules.lib の priceWithTax と同じ関数
// 条件:
//   - export * as … from … の形で re-export する
//   - export の中身を自分で書き写さない
//
// 追加する関数も同じファイルから export します。
// offers(names: readonly string[]): string[]
// 共有ファイルを shop としてまとめて import します。指定された名前の重複を除き、
// その順で shop.products から探してください。ない商品は飛ばし、ある商品は税込みで「商品名: 金額」と表示します。
// 例　offers(["ぶどう","なし","りんご","ぶどう"]) → ["ぶどう: 495円","りんご: 132円"]
//
// 復習　問9、問10、問12、09章Q01問17、09章Q02問2
// ここに re-export を書く
