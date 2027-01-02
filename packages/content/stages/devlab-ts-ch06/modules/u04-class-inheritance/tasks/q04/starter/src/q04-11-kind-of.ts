// 問11 作ったクラスで生き物の種類を見分ける
// クラスを3つ、関数を2つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
//
// 1. クラス Creature
//   コンストラクタの引数: name（string）※ readonly のフィールド name に入れる
//
// 2. クラス Fish extends Creature
//   コンストラクタの引数: Creature と同じ
//
// 3. クラス Bird extends Creature
//   コンストラクタの引数: Creature と同じ
//
// 4. kindOf
//   引数: creature（Creature）
//   戻り値: "魚" | "鳥" | "その他"
//     Fish → "魚"
//     Bird → "鳥"
//     それ以外 → "その他"
//   条件: function で宣言し、instanceof で見分ける
//   例: kindOf(new Bird("ピーちゃん")) → "鳥"
//
// 5. animalName
//   引数: c（Creature）
//   戻り値: string
//     "魚: 金魚" の形。種類と名前をコロンと半角スペースでつなぐ
//   条件: 種類は kindOf で調べる
//   例: animalName(new Fish("鳥")) → "魚: 鳥"
//
// 復習 問1、問9、問10、06章Q01問5、06章Q02問1、06章Q03問8

// ここから下に書く
