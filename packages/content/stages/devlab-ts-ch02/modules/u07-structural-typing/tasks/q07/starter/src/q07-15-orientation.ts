// 問15 横長なら "横長"、縦長なら "縦長"、同じなら "正方形" を返す
//     例: orientation(A4の紙) → "縦長"
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// wideArea(items: readonly { width: number; height: number }[]): number
// orientation で横長と判定したものだけ面積を合計します。幅と高さだけを持つものも立体も同じように扱います。
// 例 wideArea([{width:5,height:2},{width:3,height:3},{width:1,height:4}]) → 10
//
// 復習 問5、問6、問11、01章Q07問17、02章Q05問6

export type Box = { width: number; height: number; depth: number };

export type Paper = { width: number; height: number };

export function orientation() {}
