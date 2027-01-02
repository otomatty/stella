// 問16 攻撃を順に適用し、そのたびに全員の残り体力を記録する
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Character
//   コンストラクタの引数: hp（number）※ 体力。公開のフィールド hp に入れる
//
// メソッド damage
//   引数: n（number）※ ダメージの量
//   戻り値: void
//     hp を n 減らす。0より小さくしない
//   例:
//     const unit = new Character(100);
//     unit.damage(30);
//     unit.hp → 70
//
// 2. クラス Warrior extends Character
//   コンストラクタの引数: Character と同じ
//
// 上書きするメソッド damage
//   引数: n（number）※ ダメージの量
//   戻り値: void
//     hp を n の半分だけ減らす。減らす量の小数は切り捨て、hp は0より小さくしない
//   例:
//     const unit = new Warrior(100);
//     unit.damage(30);
//     unit.hp → 85
//
// 3. battle
//   引数: group（readonly Character[]）※ 攻撃を受ける全員
//   引数: ...hits（number[]）※ 攻撃ごとのダメージ。個数は自由
//   戻り値: number[][]
//     攻撃の直後の hp を group の順に並べた配列を、攻撃の順に並べる
//     攻撃がなければ []。group が空なら、攻撃ごとに空の配列を入れる
//   条件:
//     - 攻撃のたびに、全員の damage を1人につき1回呼ぶ
//     - 攻撃のたびに新しい配列を作り、その時点の hp を記録する
//   例: battle([new Character(8), new Warrior(8)], 3, 8, 4) → [[5, 7], [0, 3], [0, 1]]
//
// 復習 問3、問12、問15、06章Q01問19、06章Q02問19、06章Q03問15

// ここから下に書く
