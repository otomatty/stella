// 問7 2つの配列の同じ番号どうしを fn で組み合わせた配列。長さは短い方に合わせる（型変数を3つ使う）
//     例: zipWith([1, 2], ["a", "b"], (n, s) => `${s}${n}`) → ["a1", "b2"]
// 型変数を unknown で置き換えないでください。
// 2 つの配列の引数はそれぞれ readonly A[] と readonly B[] にし、元の配列は変更しません。
// undefined も配列内にある限り1要素です。値が undefined でもその位置は残します。
// 配列の values() で作った反復子は next() の done が true のときだけ終わりです。
//
// 復習 問3、問4、07章Q06問19

export function zipWith() {}
