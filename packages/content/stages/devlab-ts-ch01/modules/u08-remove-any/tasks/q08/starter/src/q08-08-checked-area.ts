// 問8 負の長さを検査して面積を返す
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// checkedArea
//   引数: width（number）※ 幅
//   引数: height（number）※ 高さ
//   戻り値: number
//     幅と高さのどちらかが負 → Error を投げる（メッセージは自由）
//     幅と高さがどちらも0以上 → 面積（片方が0なら0）
//   例: checkedArea(2, 5) → 10
//   例: checkedArea(0, 2) → 0
//
// 復習 問1、問4、01章Q02問5、01章Q06問8

export function checkedArea(width: any, height: any): any {
  if (width < 0 && height < 0) {
    throw new Error();
  }
  return width + height;
}
