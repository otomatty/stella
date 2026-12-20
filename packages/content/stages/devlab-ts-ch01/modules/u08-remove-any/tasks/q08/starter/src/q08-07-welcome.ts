// 問7 名前の前後を整えてあいさつする
// 名前の前後の空白を除き、英字を大文字にします。「ようこそ、」に続けます。
// 例 welcome(" May ") → "ようこそ、MAY"
// any を具体的な型に直し、処理の誤りも修正してください。
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習 問2、問5、01章Q05問9

export function welcome(name: any): any {
  return "ようこそ、" + name.trim.toUpperCase();
}
