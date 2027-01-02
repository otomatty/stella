// 問5 受け取った設定をコピーし、キーで読み出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Settings
//   コンストラクタの引数: values（{ [key: string]: string }）※ コピーを private readonly のフィールド values に入れる
//   条件: 元のオブジェクトを後から変えても保存した設定は変わらない
//
// メソッド get
//   引数: key（string）
//   戻り値: string | undefined
//     key がある → その値。空文字もそのまま返す
//     key がない → undefined
//   例: new Settings({ theme: "dark" }).get("theme") → "dark"
//
// 復習 問2、問4、06章Q01問20

export class Settings {}
