// 問10 キーと値を保存し、指定したキーの値を別の保存先へ写す
// インターフェースを1つ、クラスを1つ、関数を1つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース KeyValueStore
//   メソッド: get(key: string): string | undefined
//   メソッド: set(key: string, value: string): void
//
// 2. クラス MemoryStore implements KeyValueStore
//   条件: 作った直後は、どのキーにも値が入っていない
//
// メソッド get
//   引数: key（string）
//   戻り値: string | undefined
//     key がある → 保存した値
//     key がない → undefined
//
// メソッド set
//   引数: key（string）
//   引数: value（string）
//   戻り値: void
//     key に value を保存する。同じキーなら上書きする
//   例:
//     const store = new MemoryStore();
//     store.set("a", "1");
//     store.get("a") → "1"
//     store.get("b") → undefined
//
// 3. copyKeys
//   引数: from（KeyValueStore）※ 読み出す元
//   引数: to（KeyValueStore）※ 書き込み先
//   引数: keys（readonly string[]）
//   戻り値: number
//     書き込んだ件数。1件もなければ 0
//   条件:
//     - keys の順に from.get で読み、値があれば to.set で書く
//     - 空文字もコピーし、値がないキーは書き込み先を変えない
//   例:
//     const from = new MemoryStore();
//     const to = new MemoryStore();
//     from.set("x", "");
//     copyKeys(from, to, ["missing", "x"]) → 1
//     to.get("x") → ""
//
// 復習 問3、問5、06章Q01問10、06章Q02問14

// ここから下に書く
