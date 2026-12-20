// 問5 Settings(values: { [key: string]: string })。values は private で読み取り専用。
// get(key) で値を返す（なければ undefined）
//     例: new Settings({ theme: "dark" }).get("theme") → "dark"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// 受け取った設定をコピーし、元のオブジェクトが後から変わっても影響を受けないようにします。
//
// 復習 問2、問4、06章Q01問20

export class Settings {}
