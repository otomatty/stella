// 問15 カウンターを作り、条件に合う項目を数える
// インターフェースを1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース TallyLike
//   プロパティ: count（number）
//   メソッド: increment(): void
//
// 2. makeTally
//   引数: なし
//   戻り値: TallyLike
//     count は 0 から始まり、increment() を呼ぶたびに1増える
//   条件: オブジェクトリテラルで作る
//   例:
//     const t = makeTally();
//     t.increment();
//     t.count → 1
//
// 3. countMatches
//   引数: tally（TallyLike）※ 加算に使うカウンター
//   引数: items（readonly string[]）
//   引数: test（(s: string) => boolean）※ 数える項目なら true を返す
//   戻り値: number
//     呼び出し後の tally.count。該当がなければ元の値
//   条件: test が true の項目ごとに、渡された tally.increment() を1回呼ぶ
//   例:
//     const t = makeTally();
//     t.increment();
//     countMatches(t, ["", "a", "b"], (s) => s !== "") → 3
//     t.count → 3
//
// 復習 問5、問11、問13、05章Q07問4、06章Q01問4、06章Q02問3

// ここから下に書く
