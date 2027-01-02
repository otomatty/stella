// 問12 姓と名をつなぎ、番号付きの名札を作る
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. fullNameOf
//   引数: person（{ firstName: string; lastName: string }）
//   戻り値: string
//     姓、名の順に半角スペース1つでつないだ文字列
//   補足: 型に type で名前を付けてもよい
//   例: fullNameOf({ firstName: "太郎", lastName: "山田" }) → "山田 太郎"
//
// 2. nameTag
//   引数: person（{ firstName: string; lastName: string }）
//   引数: number（number）※ 名札の番号
//   戻り値: { label: string; number: number }
//     label → 姓と名を fullNameOf でつないだ表示名
//     number → 引数の number（0もそのまま）
//   条件:
//     - 姓と名は、それぞれ前後の空白を除いてからつなぐ
//     - 元のオブジェクトを変えず、新しいオブジェクトを返す
//   例: nameTag({ firstName: " 花 ", lastName: " 森 " }, 7) → { label: "森 花", number: 7 }
//   例: nameTag({ firstName: "Ao", lastName: "Yano" }, 0) → { label: "Yano Ao", number: 0 }
//   （図は Web の問題ページにあります）
//
// 復習 問1、問4、問5、01章Q02問6、01章Q05問9

export function fullNameOf() {}
