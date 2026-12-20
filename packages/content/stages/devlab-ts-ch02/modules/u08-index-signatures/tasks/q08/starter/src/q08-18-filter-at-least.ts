// 問18 値が min 以上のキーだけを残した、新しいオブジェクトを返す
//     例: filterAtLeast({ a: 1, b: 5, c: 3 }, 3) → { b: 5, c: 3 }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーと値を順に見るには Object.entries を使います。
//
// 追加する関数も同じファイルから export します。
// honors(scores: { [name: string]: number }, min: number): [string, number][]
// filterAtLeast で下限以上の人に絞り、[名前, 得点] を得点の高い順にします。
// 同点なら元の Object.entries の順です。元の表を変えません。
// 例 honors(Object.freeze({a:65,b:90,c:90,d:60}),65) → [["b",90],["c",90],["a",65]]
// 表自身の項目だけを使います。toString や constructor、__proto__ も通常のキーと同じ扱いです。
// キーと値のペアから表を作るには Object.fromEntries が使えます。
//
// 復習 問10、問12、問15、02章Q04問7、02章Q05問9、02章Q06問17

export function filterAtLeast() {}
