// 問18 { size?, color? } に、足りない値を size 10、
// color "black" で補ったオブジェクトを返す（既定値のオブジェクトの後ろに、スプレッドで重ねる）
//     例: withDefaults({ color: "red" }) → { size: 10, color: "red" }
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// theme(base: { size?: number; color?: string }, patch: { size?: number;
//   color?: string }): { size: number; color: string }
// 初期値、base、patch の順に上書きしてから整数の size を8〜32に収め、
// 色の前後の空白を取って小文字にします。色が空なら black。withDefaults を使い、入力は変えません。
// 例　theme({},{}) → {size:10,color:"black"}
// withDefaults は function で宣言し、スプレッド構文を使います。
//
// 復習　問10、問15、問17、01章Q04問9、02章Q02問20

export function withDefaults() {}
