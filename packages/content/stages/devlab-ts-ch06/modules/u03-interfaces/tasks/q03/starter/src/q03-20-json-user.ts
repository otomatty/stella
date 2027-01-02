// 問20 データを文字列に変換し、許可された内容に連番を付ける
// インターフェースを1つ、クラスを2つ、関数を1つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Serializable
//   メソッド: serialize(): string
//
// 2. クラス JsonUser implements Serializable
//   コンストラクタの引数: name（string）※ readonly のフィールド name に入れる
//   コンストラクタの引数: age（number）※ readonly のフィールド age に入れる
//
// メソッド serialize
//   引数: なし
//   戻り値: string
//     名前と年齢を JSON にした文字列
//   条件: name、age の順に入れたオブジェクトに JSON.stringify を使う
//   例: new JsonUser("山田", 30).serialize() → '{"name":"山田","age":30}'
//
// 3. クラス TextNote implements Serializable
//   コンストラクタの引数: text（string）※ private readonly のフィールド text に入れる
//
// メソッド serialize
//   引数: なし
//   戻り値: string
//     text の前後の空白を除いた文字列
//   例: new TextNote(" 文章 ").serialize() → "文章"
//
// 4. exportRows
//   引数: rows（readonly Serializable[]）
//   引数: allow（(text: string) => boolean）※ 出力してよい文字列なら true を返す
//   戻り値: string[]
//     許可された文字列を入力順に "1: 内容" の形で並べた配列。なければ []
//   条件:
//     - serialize は入力順に各行で1回ずつ呼ぶ
//     - 空文字と出力済みの文字列は allow に渡さず飛ばす
//     - 残りは allow に渡し、true のものだけを隙間のない連番にする
//     - Serializable と同じ形のオブジェクトリテラルも使える
//   例:
//     const rows = [new TextNote(" a "), new TextNote("a"), { serialize: () => "他" }];
//     exportRows(rows, () => true) → ["1: a", "2: 他"]
//
// 復習 問1、問17、問19、05章Q07問4、06章Q01問20、06章Q02問2

// ここから下に書く
