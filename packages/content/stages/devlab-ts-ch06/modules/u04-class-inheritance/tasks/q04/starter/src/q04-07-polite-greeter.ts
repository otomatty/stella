// 問7 あいさつに丁寧な結びの言葉を足す
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Greeter
//   コンストラクタの引数: なし
//
// メソッド greet
//   引数: name（string）
//   戻り値: string
//     "こんにちは、山田さん" の形。山田の部分は name
//   例: new Greeter().greet("山田") → "こんにちは、山田さん"
//
// 2. クラス PoliteGreeter extends Greeter
//   例: new PoliteGreeter().greet("山田") → "こんにちは、山田さん。よろしくお願いします"
//
// 上書きするメソッド greet
//   引数: name（string）
//   戻り値: string
//     親の結果に "。よろしくお願いします" を足した文字列
//   条件: 親の結果は super.greet(name) で作る
//
// 復習 問1、問6、06章Q01問20、06章Q03問3

// ここから下に書く
