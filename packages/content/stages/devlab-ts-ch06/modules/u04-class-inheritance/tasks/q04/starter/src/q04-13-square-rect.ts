// 問13 長方形と正方形の中から面積が最大の図形を選ぶ
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
//
// 1. クラス Rectangle
//   コンストラクタの引数: width（number）※ 公開のフィールド width に入れる
//   コンストラクタの引数: height（number）※ フィールド height に入れる
//
// メソッド area
//   引数: なし
//   戻り値: number
//     width × height
//   例: new Rectangle(2, 3).area() → 6
//
// 2. クラス SquareRect extends Rectangle
//   コンストラクタの引数: size（number）※ 一辺の長さ
//   条件: constructor の最初に super(size, size) を呼ぶ
//   例: new SquareRect(4).area() → 16
//
// 3. largestRect
//   引数: items（readonly Rectangle[]）
//   戻り値: Rectangle | undefined
//     図形がある → 面積が最大の図形をそのまま（同じオブジェクト）返す
//     図形がない → undefined
//   条件: 面積が同じなら、先に出た図形を選ぶ
//   例:
//     const first = new Rectangle(1, 4);
//     largestRect([first, new SquareRect(2)]) === first → true
//
// 復習 問2、問11、問12、06章Q01問2、06章Q03問16

// ここから下に書く
