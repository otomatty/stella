// 問20 指定のある設定だけを上書きして表示する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. settingText
//   引数: setting（{ readonly darkMode: boolean; fontSize?: number }）
//   戻り値: string
//     darkMode が true → "ダーク / 16px" の形
//     darkMode が false → "ライト / 16px" の形
//   条件: fontSize は0もそのまま使い、undefined なら16
//   補足: ?? が使える
//   例: settingText({ darkMode: true }) → "ダーク / 16px"
//   例: settingText({ darkMode: true, fontSize: 0 }) → "ダーク / 0px"
//
// 2. applySetting
//   引数: base（{ readonly darkMode: boolean; fontSize?: number }）※ 元の設定。文字サイズは整数
//   引数: update（{ darkMode?: boolean; fontSize?: number }）※ 変更の指定。文字サイズは整数
//   戻り値: { readonly darkMode: boolean; fontSize: number; label: string }
//     darkMode → 指定があればその値、なければ元の値
//     fontSize → 指定があればその値、なければ元の値。両方になければ16
//     label → 確定した darkMode と fontSize を settingText に渡した結果
//   条件:
//     - false と0も指定された値として扱う
//     - 文字サイズは8未満なら8、32超なら32にする
//     - 入力を変えず、新しい設定を返す
//   例:
//     base: { darkMode: true, fontSize: 22 }
//     update: { darkMode: false, fontSize: 0 }
//     結果: { darkMode: false, fontSize: 8, label: "ライト / 8px" }
//   例:
//     base: { darkMode: true }
//     update: { fontSize: 44 }
//     結果: { darkMode: true, fontSize: 32, label: "ダーク / 32px" }
//   （図は Web の問題ページにあります）
//
// 復習 問15、問18、問19、01章Q04問9、02章Q01問14

export function settingText() {}
