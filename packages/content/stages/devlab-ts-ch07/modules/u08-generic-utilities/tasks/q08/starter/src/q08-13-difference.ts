// 問13 a にあって b にない要素（a の順）
//     例: difference([1, 2, 3], [2]) → [1, 3]
// 型変数を使い、unknown で型を置き換えないでください。
// 配列の引数は readonly T[] にし、元の配列は変更しません。
// a 内の重複はそのまま残します。要素の比較は includes と同じです。
//
// 追加する関数も同じファイルから export します。
// differences<T>(before: readonly T[], after: readonly T[]): { removed: T[]; added: T[]; kept: T[] }
// difference を両方向で使って、消えた要素を以前の順、増えた要素を現在の順で返します。
// 両方に残った要素も kept に以前の順で含め、元からの重複を保ちます。
// 例　differences([1,1,2],[2,3,4]) → {removed:[1,1],added:[3,4],kept:[2]}
//
// 復習　問4、問5、問12、07章Q06問14

export function difference() {}
