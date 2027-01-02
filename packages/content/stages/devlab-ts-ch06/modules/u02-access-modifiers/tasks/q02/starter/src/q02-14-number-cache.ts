// 問14 数値を保存し、未登録のキーの値だけを作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス NumberCache
//   フィールド: private キーごとの値（{ [key: string]: number }）※ 始めは {}。名前は自由
//
// メソッド set
//   引数: key（string）
//   引数: value（number）
//   戻り値: void
//     key に value を保存する
//
// メソッド get
//   引数: key（string）
//   戻り値: number | undefined
//     key に保存した値。未登録なら undefined
//
// メソッド has
//   引数: key（string）
//   戻り値: boolean
//     key が登録済みなら true、未登録なら false
//
// メソッド getOrSet
//   引数: key（string）
//   引数: create（(key: string) => number）※ 未登録の key を受け取り、保存する値を返す
//   戻り値: number
//     登録済み → 保存した値。0 も有効
//     未登録 → create に key を渡し、結果を保存して返す
//   条件: 登録済みなら create を呼ばない
//   例:
//     const c = new NumberCache();
//     c.set("a", 0);
//     c.has("a") → true
//     c.getOrSet("a", () => 9) → 0
//     c.getOrSet("bb", (k) => k.length) → 2
//     c.get("bb") → 2
//
// 復習 問5、問7、問13、05章Q05問2、05章Q07問4、06章Q01問16

export class NumberCache {}
