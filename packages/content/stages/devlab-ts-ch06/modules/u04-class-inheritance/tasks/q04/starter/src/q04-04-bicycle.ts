// 問4 車輪の数を表示し、自転車の車輪を2つにする
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
//
// 1. クラス Vehicle
//   コンストラクタの引数: wheels（number）※ 車輪の数。フィールド wheels に入れる
//
// メソッド describe
//   引数: なし
//   戻り値: string
//     "車輪 4つ" の形。数値は wheels
//   例: new Vehicle(4).describe() → "車輪 4つ"
//
// 2. クラス Bicycle extends Vehicle
//   コンストラクタの引数: なし
//   条件: constructor の最初に super(2) を呼ぶ
//   例: new Bicycle().describe() → "車輪 2つ"
//
// 復習 問1、問3、06章Q03問11

// ここから下に書く
