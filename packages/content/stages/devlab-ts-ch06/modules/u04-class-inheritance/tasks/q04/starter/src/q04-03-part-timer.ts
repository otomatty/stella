// 問3 職員の給料と、時給で働く人の給料を求める
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Staff
//   コンストラクタの引数: name（string）※ 公開のフィールド name に入れる
//   コンストラクタの引数: salary（number）※ 公開のフィールド salary に入れる
//
// メソッド pay
//   引数: なし
//   戻り値: number
//     salary
//   例: new Staff("山田", 300000).pay() → 300000
//
// 2. クラス PartTimer extends Staff
//   コンストラクタの引数: name（string）
//   コンストラクタの引数: hourly（number）※ 時給。フィールド hourly に入れる
//   コンストラクタの引数: hours（number）※ 働いた時間。フィールド hours に入れる
//   条件: constructor の最初に super(name, 0) を呼ぶ
//
// 上書きするメソッド pay
//   引数: なし
//   戻り値: number
//     hourly × hours
//   例: new PartTimer("鈴木", 1200, 10).pay() → 12000
//
// 復習 問1、問2、06章Q02問1

// ここから下に書く
