// 問12 預かった配列を守り、必要な範囲のコピーを渡す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける（copy の start を除く）。
//
// クラス FrozenList
//   コンストラクタの引数: items（readonly string[]）※ コピーを private readonly のフィールドに入れる（名前は自由）
//   条件: 元の配列を後から変えても、保存した内容は変わらない
//
// メソッド at
//   引数: i（number）※ 0から数えた位置
//   戻り値: string | undefined
//     i 番目の要素。なければ undefined
//
// メソッド size
//   引数: なし
//   戻り値: number
//     保存した要素の数
//
// メソッド copy
//   引数: start（number）※ 開始位置。0以上の整数。省略すると 0
//   引数: count?（number）※ 最大件数。0以上の整数。省略すると末尾まで
//   戻り値: string[]
//     start 番目から最大 count 件のコピー。count が 0 なら []
//     返した配列を書き換えても、保存した内容は変わらない
//   条件: 省略時の値は start = 0 のように引数に書き、型注釈は付けない
//   例:
//     const list = new FrozenList(["a", "b", "c"]);
//     list.at(1) → "b"
//     list.copy(1) → ["b", "c"]
//     list.copy().pop();
//     list.size() → 3
//
// 復習 問5、問10、問11、05章Q03問19、06章Q01問10

export class FrozenList {}
