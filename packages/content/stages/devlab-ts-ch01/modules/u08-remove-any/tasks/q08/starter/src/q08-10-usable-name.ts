// 問10 ユーザー名の長さを判定する
// 前後の空白を除いた文字列が1文字以上、数値 max 以下なら true です。
// 例　usableName(" Ada ",3) → true
// any を具体的な型に直し、処理の誤りも修正してください。
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問4、問7、01章Q05問9、01章Q06問19

export function usableName(text: any, max: any): any {
  return text.lenght <= max;
}
