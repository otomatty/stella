// 問16 下の関数 farewell を、このファイルのデフォルト export にする（export default）
//
// 入力: なし（このファイルの関数 farewell をデフォルト export にする問題）
// 出力: ほかのファイルから import farewell from … で使えるデフォルト export の関数 farewell（name を受け取り「さようなら、<name>さん」を返す）。関数の中身は変えない
// 例:
//   farewell("山田") → "さようなら、山田さん"
// 条件:
//   - デフォルト export にする（export default）
//   - 関数の中身は変えない
function farewell(name: string): string {
  return `さようなら、${name}さん`;
}

// ここで farewell をデフォルト export する
