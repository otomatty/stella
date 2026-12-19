// 問12 型 Animal（{ kind: "dog"; name } か { kind: "cat"; name }）を定義して export し、
// cry(animal: Animal) を書く。「ポチ: ワン」「ミケ: ニャー」
//     例: cry({ kind: "dog", name: "ポチ" }) → "ポチ: ワン"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// rollCall(animals: readonly Animal[], kind: "dog" | "cat"): string[]
// 指定した種類の動物だけを選び、cry の結果を入力順に並べます。
// 例　rollCall([{kind:"dog",name:"茶"},{kind:"cat",name:"白"},{kind:"dog",name:"黒"}],"dog") →
//   ["茶: ワン","黒: ワン"]
//
// 復習　問2、問6、問9、02章Q05問6、03章Q02問4
// ここに型 Animal と関数 cry を書く
