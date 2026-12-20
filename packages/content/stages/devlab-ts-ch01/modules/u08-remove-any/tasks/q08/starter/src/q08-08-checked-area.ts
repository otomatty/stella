// 問8 負の長さを検査して面積を返す
// 数値の幅と高さのうち片方でも負なら Error。0以上なら面積を返します。
// 例 checkedArea(2,5) → 10
// any を具体的な型に直し、処理の誤りも修正してください。
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問1、問4、01章Q02問5、01章Q06問8

export function checkedArea(width: any, height: any): any {
  if (width < 0 && height < 0) {
    throw new Error();
  }
  return width + height;
}
