// 問7 名前の前後を整えてあいさつする
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// welcome
//   引数: name（string）※ 名前
//   戻り値: string
//     "ようこそ、MAY" の形
//   条件:
//     - 名前の前後の空白を除く。名前の途中の空白は残す
//     - 名前の英字を大文字にする。日本語はそのまま
//   例: welcome(" May ") → "ようこそ、MAY"
//   例: welcome(" u k ") → "ようこそ、U K"
//
// 復習 問2、問5、01章Q05問9

export function welcome(name: any): any {
  return "ようこそ、" + name.trim.toUpperCase();
}
