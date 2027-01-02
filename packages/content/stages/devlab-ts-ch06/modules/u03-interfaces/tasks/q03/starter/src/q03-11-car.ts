// 問11 車輪の数で乗り物を選び、動く音を集める
// インターフェースを1つ、クラスを2つ、関数を1つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// 2 や 4 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// 1. インターフェース Vehicle
//   プロパティ: wheels（number）
//   メソッド: move(): string
//
// 2. クラス Bike implements Vehicle
//   フィールド: wheels（number）※ 値は 2
//
// メソッド move
//   引数: なし
//   戻り値: string
//     "スイスイ"
//   例: new Bike().move() → "スイスイ"
//
// 3. クラス Car implements Vehicle
//   フィールド: wheels（number）※ 値は 4
//
// メソッド move
//   引数: なし
//   戻り値: string
//     "ブーン"
//
// 4. moves
//   引数: vehicles（readonly Vehicle[]）
//   引数: minWheels（number）※ 車輪の数の下限
//   戻り値: string[]
//     選んだ乗り物の move() の結果を入力順に並べた配列。該当がなければ []
//   条件:
//     - 車輪が minWheels 個以上の乗り物だけを選ぶ
//     - Vehicle と同じ形のオブジェクトリテラルも受け取れる
//   例:
//     moves([new Car(), new Bike(), { wheels: 3, move: () => "三輪" }], 3)
//       → ["ブーン", "三輪"]
//
// 復習 問1、問5、問6、05章Q07問4、06章Q01問16

// ここから下に書く
