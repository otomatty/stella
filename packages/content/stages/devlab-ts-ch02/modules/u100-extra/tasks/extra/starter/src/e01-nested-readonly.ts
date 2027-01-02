// 問題
// 設定を表す型を1つ、許可先と利用者数の上限を更新する関数を3つ書く。
// すべて export する。引数と戻り値に型注釈を付ける。
//
// 1. 型 Config
//   - name は文字列
//   - allowedOrigins は文字列の配列
//   - limits は maxUsers と maxRooms を持つ。どちらも数値
//   条件:
//     - name、allowedOrigins、limits を読み取り専用にする
//     - allowedOrigins の配列自体と limits の中も読み取り専用にする
//
// 2. addOrigin
//   引数: config（Config）
//   引数: origin（string）※ 追加する許可先
//   戻り値: Config
//     origin がすでに含まれる → config をそのまま返す（同じオブジェクト）
//     それ以外 → allowedOrigins の末尾に origin を足した新しい Config
//   条件: 元の config と allowedOrigins を変えない
//   例:
//     config: { name: "会場", allowedOrigins: ["a"], limits: { maxUsers: 2, maxRooms: 1 } }
//     origin: "b"
//     結果: { name: "会場", allowedOrigins: ["a", "b"], limits: { maxUsers: 2, maxRooms: 1 } }
//
// 3. setMaxUsers
//   引数: config（Config）
//   引数: maxUsers（number）※ 利用者数の新しい上限
//   戻り値: Config
//     limits.maxUsers だけを指定の値にした新しい Config
//   条件:
//     - スプレッド構文で config と limits を作り直す
//     - 元の config と limits を変えない
//   例:
//     config: { name: "会場", allowedOrigins: ["a"], limits: { maxUsers: 2, maxRooms: 1 } }
//     maxUsers: 3
//     結果: { name: "会場", allowedOrigins: ["a"], limits: { maxUsers: 3, maxRooms: 1 } }
//
// 4. changeConfig
//   引数: config（Config）
//   引数: origins（readonly string[]）※ 追加する許可先の配列
//   引数: options（{ maxUsers?: number }）※ 上限を指定するための設定
//   戻り値: Config
//     新しい許可先があるか上限が変わる → 変更を反映した新しい Config
//     どちらも変わらない → 元の config と同じオブジェクト
//   条件:
//     - origins の先頭から順に addOrigin で追加する
//     - options.maxUsers が今と異なる数値なら setMaxUsers で更新する（0も含む）
//     - maxUsers が省略されたか undefined なら上限を変えない
//     - 元の config、allowedOrigins、limits を変えない
//   例:
//     config: { name: "会場", allowedOrigins: ["a"], limits: { maxUsers: 2, maxRooms: 1 } }
//     origins: ["a", "b", "b"]
//     options: { maxUsers: 0 }
//     結果: { name: "会場", allowedOrigins: ["a", "b"], limits: { maxUsers: 0, maxRooms: 1 } }
//
// 復習 02章Q02問15、02章Q03問10、02章Q04問9、02章Q05問14

export type Config = unknown;

export function addOrigin() {}

export function setMaxUsers() {}
