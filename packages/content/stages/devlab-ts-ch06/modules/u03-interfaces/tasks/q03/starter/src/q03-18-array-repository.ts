// 問18 interface Repository（findById(id: number): string | undefined）と、
// それを実装する class ArrayRepository(items: readonly string[]) を書く。id は1から数えた番号
//     例: new ArrayRepository(["a", "b"]).findById(2) → "b"
// 型は interface で宣言し、クラスには implements Repository を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに Repository と ArrayRepository を書く
// 元の配列をコピーして保持し、作成後に元が変わっても検索結果に影響がないようにします。
//
// 追加する関数も同じファイルから export します。
// lookup(ids: readonly number[], main: Repository, backup: Repository): (string | undefined)[]
// 各 ID を順に main で検索し、見つからないときだけ backup を使います。空文字は有効です。
// 両方になければ undefined のままにします。
//
// 復習 問1、問6、問10、06章Q01問10、06章Q02問12
