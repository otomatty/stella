// 問題
// 1. 設定を表す型 Config を定義して export してください。すべて読み取り専用にする
//    - name: 文字列
//    - allowedOrigins: 文字列の配列（配列そのものも読み取り専用）
//    - limits: { maxUsers: 数値; maxRooms: 数値 }（中のプロパティも読み取り専用）
//
// 2. addOrigin(config, origin)
//    allowedOrigins の末尾に origin を足した、新しい Config を返す。
//    すでに含まれているときは、config をそのまま返す
//
// 3. setMaxUsers(config, maxUsers)
//    limits.maxUsers だけを変えた、新しい Config を返す（入れ子のオブジェクトもスプレッド構文で作り直す）
//
// 説明すること（答えは、この下に // のコメントで書く）
// - const で宣言した変数と、readonly のプロパティは、それぞれ何を変えられなくするのか
//
// 追加する関数も同じファイルから export します。
// changeConfig(config: Config, origins: readonly string[], options: { maxUsers?: number }): Config
// addOrigin で先頭から順に追加し、指定があれば setMaxUsers で上限を更新します。
// 新しい許可先も上限変更もなければ元と同じオブジェクトです。元の配列と limits は変更しません。
// 例 changeConfig({name:"会場",allowedOrigins:["a"],limits:{maxUsers:2,maxRooms:1}},["a","b","b"],
//   {maxUsers:0}) → {name:"会場",allowedOrigins:["a","b"],limits:{maxUsers:0,maxRooms:1}}
//
// 復習 02章Q02問15、02章Q03問10、02章Q04問9、02章Q05問14

export type Config = unknown;

export function addOrigin() {}

export function setMaxUsers() {}
