// 問20 interface Serializable（serialize(): string）と、それを実装する class JsonUser(name, age) を書く。
// serialize は JSON.stringify({ name, age }) を返す
//     例: new JsonUser("山田", 30).serialize() → '{"name":"山田","age":30}'
// 型は interface で宣言し、クラスには implements Serializable を付けてください。
// 引数と戻り値には型注釈を付けてください。
// ここに Serializable と JsonUser を書く
// さらに Serializable を実装する TextNote(text: string) を export します。text は private readonly とし、
// serialize() は前後の空白を除いた文字列を返します。
//
// 追加する関数も同じファイルから export します。
// exportRows(rows: readonly Serializable[], allow: (text: string) => boolean): string[]
// 各行の serialize を入力順に1回ずつ呼びます。空文字と既に出力した文字列を飛ばし、
// 残りは allow に渡します。許可した文字列だけを順番に「1: 内容」から連番で返します。入力に別の実装も渡せます。
//
// 復習 問1、問17、問19、05章Q07問4、06章Q01問20、06章Q02問2
