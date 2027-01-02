// 問12 文字数などの規則をすべて通る入力を選ぶ
// インターフェースを1つ、クラスを1つ、関数を1つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Validator
//   メソッド: validate(value: string): boolean
//
// 2. クラス MinLength implements Validator
//   コンストラクタの引数: min（number）※ 最低限必要な文字数
//
// メソッド validate
//   引数: value（string）
//   戻り値: boolean
//     文字数が min 以上 → true
//     それ以外 → false
//   例: new MinLength(3).validate("ab") → false
//
// 3. validInputs
//   引数: rules（readonly Validator[]）
//   引数: values（readonly string[]）
//   戻り値: string[]
//     全規則を通った値を入力順に並べた配列。規則がなければ全件を返す
//   条件:
//     - 値ごとに規則を先頭から試し、最初に失敗した規則でその値の確認を打ち切る
//     - Validator と同じ形のオブジェクトリテラルも使える
//   例:
//     validInputs([new MinLength(2), { validate: (v) => v.startsWith("a") }], ["b", "ab", "abc", "bc"])
//       → ["ab", "abc"]
//
// 復習 問2、問6、問11、05章Q07問6、06章Q02問2

// ここから下に書く
