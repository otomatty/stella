// 問16 題名と副題をつなぎ、本の番号を付けて表示する
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. titleText
//   引数: book（{ title: string; subtitle?: string }）
//   戻り値: string
//     subtitle が文字列（空の文字列も含む） → title、": "、subtitle をつないだ文字列
//     subtitle が undefined → title
//   条件: undefined と比較して調べる
//   例: titleText({ title: "入門", subtitle: "TypeScript" }) → "入門: TypeScript"
//   例: titleText({ title: "入門", subtitle: "" }) → "入門: "
//
// 2. bookCard
//   引数: book（{ readonly id: number; title: string; subtitle?: string }）
//   戻り値: string
//     "#2 月: 海" の形。先頭に "#"、番号、半角スペースを付ける
//   条件:
//     - 題名と副題の前後の空白を除く
//     - 副題が省略されたか、空になったら副題なしとして扱う
//     - 題名と副題の組み立てに titleText を使う
//     - 番号が0でも表示し、元の本を変えない
//   例: bookCard({ id: 2, title: " 月 ", subtitle: " 海 " }) → "#2 月: 海"
//   例: bookCard({ id: 0, title: "空", subtitle: " " }) → "#0 空"
//
// 復習 問3、問9、問13、01章Q05問9、02章Q01問7

export function titleText() {}
