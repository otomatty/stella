// 問題
// 価格の変更と入荷・販売を反映した在庫と売上を表示する。
// 関数を4つ書く。すべて export する。
// Product 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. updatePrice
//   引数: product（Product）
//   引数: price（number）
//   戻り値: Product
//     product の price だけを引数の price に置き換えた商品
//   条件:
//     - スプレッド構文で新しいオブジェクトを作る
//     - 元の商品を変えない
//   例:
//     product: { id: 1, name: "りんご", price: 150, stock: 12 }
//     price: 120
//     結果: { id: 1, name: "りんご", price: 120, stock: 12 }
//
// 2. restock
//   引数: product（Product）
//   引数: amount（number）※ 在庫に足す数
//   戻り値: Product
//     元の stock に amount を足し、ほかの値はそのまま
//   条件: 元の商品を変えずに新しい商品を作る
//   例:
//     product: { id: 1, name: "りんご", price: 150, stock: 12 }
//     amount: 8
//     結果: { id: 1, name: "りんご", price: 150, stock: 20 }
//
// 3. summary
//   引数: product（Product）
//   戻り値: string
//     名前、価格、在庫を並べた "りんご: 150円（在庫 12）" の形
//   条件: 分割代入で name、price、stock を取り出す
//   例: summary({ id: 1, name: "りんご", price: 150, stock: 12 }) → "りんご: 150円（在庫 12）"
//
// 4. stockReport
//   引数: product（Product）
//   引数: update（{ price?: number; arrival?: number; sold?: number }）※ 新価格・入荷数・販売数
//   戻り値: string
//     販売数が入荷後の在庫を超える → Error を投げる（メッセージは自由）
//     それ以外 → "茶: 120円（在庫 0） / 売上360円" の形
//   条件:
//     - 入荷数と販売数は0以上の整数
//     - price を省略したら元の価格を使う。指定された0円はそのまま使う
//     - arrival と sold はそれぞれ省略なら0
//     - 価格は updatePrice、入荷数は restock で反映する
//     - 販売後の商品に summary を使い、その結果と売上を " / " でつなぐ
//     - 売上は変更後の単価 × 販売数
//     - 元のオブジェクトを変えない
//   例:
//     product: { id: 1, name: "茶", price: 80, stock: 1 }
//     update: { price: 120, arrival: 2, sold: 3 }
//     結果: "茶: 120円（在庫 0） / 売上360円"
//   例:
//     product: { id: 3, name: "飴", price: 50, stock: 2 }
//     update: { price: 0, sold: 1 }
//     結果: "飴: 0円（在庫 1） / 売上0円"
//   （図は Web の問題ページにあります）
//
// 復習 問6、問15、問20、02章Q01問7、02章Q02問12

export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

export function updatePrice() {}

export function restock() {}

export function summary() {}
