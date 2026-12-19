// 問10 interface KeyValueStore（get(key: string): string | undefined、set(key: string,
// value: string): void）と、それを実装する class MemoryStore を書く
//     例: set("a", "1") の後の get("a") → "1"
// 型は interface で宣言し、クラスには implements KeyValueStore を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに KeyValueStore と MemoryStore を書く
//
// 追加する関数も同じファイルから export します。
// copyKeys(from: KeyValueStore, to: KeyValueStore, keys: readonly string[]): number
// keys の順に読み、値があったキーだけを to に書いて書き込み件数を返します。空文字もコピーします。
//
// 復習　問3、問5、06章Q01問10、06章Q02問14
