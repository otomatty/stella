// 問18 大きさと色の初期値を補い、変更を反映した設定を作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. withDefaults
//   引数: options（{ size?: number; color?: string }）
//   戻り値: { size: number; color: string }
//     size → 指定された値。省略なら10
//     color → 指定された値。省略なら "black"
//   条件:
//     - function で宣言する
//     - 初期値に options をスプレッド構文で重ね、新しいオブジェクトを作る
//     - size が0、color が空の文字列でもそのまま使う
//   例: withDefaults({ color: "red" }) → { size: 10, color: "red" }
//   例: withDefaults({ size: 0, color: "" }) → { size: 0, color: "" }
//   （図は Web の問題ページにあります）
//
// 2. theme
//   引数: base（{ size?: number; color?: string }）※ 元の設定。size は整数
//   引数: patch（{ size?: number; color?: string }）※ 上書きする設定。size は整数
//   戻り値: { size: number; color: string }
//     size → 8未満なら8、32を超えるなら32、それ以外はそのまま
//     color → 前後の空白を除いて小文字にした色。空なら "black"
//   条件:
//     - 初期値、base、patch の順に上書きしてから値を整える
//     - 初期値を補うときは withDefaults を使う
//     - 元のオブジェクトを変えない
//   例: theme({ size: 12, color: " RED " }, { size: 0 }) → { size: 8, color: "red" }
//   例: theme({ size: 22, color: "red" }, { size: 44, color: " " }) → { size: 32, color: "black" }
//
// 復習 問10、問15、問17、01章Q04問9、02章Q02問20

export function withDefaults() {}
