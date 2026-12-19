// 問19 2つの配列の同じ番号どうしを [a, b] のタプルにした配列。長さは短い方に合わせる
//     例: zip([1, 2], ["a", "b", "c"]) → [[1, "a"], [2, "b"]]
// 型変数を使い、unknown で型を置き換えないでください。
// 2 つの配列の引数はそれぞれ readonly A[] と readonly B[] にします。
// undefined も配列内にある限り1要素です。値が undefined でもその位置は残します。
// 配列の values() で作った反復子は next() の done が true のときだけ終わりです。
//
// 追加する関数も同じファイルから export します。
// zipRemainder<A, B>(a: readonly A[], b: readonly B[]): { pairs: [A, B][]; left: A[]; right: B[] }
// zip で組にした要素と組にできなかった各配列の末尾を分け、いずれも新しい配列で返します。
// 例　zipRemainder([1,undefined,3],["a","b"]) → {pairs:[[1,"a"],[undefined,"b"]],left:[3],right:[]}
//
// 復習　問6、問7、問12、02章Q06問14、07章Q05問14

export function zip() {}
