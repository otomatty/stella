// 問6 楽器を順に鳴らし、音を集める
// インターフェースを1つ、クラスを2つ、関数を1つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース Instrument
//   メソッド: play(): string
//
// 2. クラス Bell implements Instrument
//   条件: 引数なしで new できる
//
// メソッド play
//   引数: なし
//   戻り値: string
//     "チリン"
//   例: new Bell().play() → "チリン"
//
// 3. クラス Drum implements Instrument
//   条件: 引数なしで new できる
//
// メソッド play
//   引数: なし
//   戻り値: string
//     "ドン"
//   例: new Drum().play() → "ドン"
//
// 4. playAll
//   引数: instruments（readonly Instrument[]）
//   戻り値: string[]
//     各楽器の play() の結果を入力順に並べた配列。楽器がなければ []
//   条件: Instrument と同じ形のオブジェクトリテラルも受け取れる
//   例: playAll([new Bell(), { play: () => "音" }, new Drum()]) → ["チリン", "音", "ドン"]
//
// 復習 問3、問5、05章Q07問2

// ここから下に書く
