// 問7 ステータスコード 200、404、500 のどれかを受け取り、200 なら true を返す
//     例: isSuccess(404) → false
// 戻り値には型注釈を付けてください。
// 引数には、決まった値のリテラル型を | でつないで型注釈を書いてください。
export function isSuccess(code: 200 | 404 | 500): boolean {
  return code === 200;
}

export function requestLabel(code: 200 | 404 | 500, retry: boolean): "表示" | "再試行" | "終了" {
  if (isSuccess(code)) {
    return "表示";
  }
  return code === 500 && retry ? "再試行" : "終了";
}
