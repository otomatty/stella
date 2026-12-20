// 問14 型 UserAction（{ kind: "click"; x; y } か { kind: "key"; key }）を定義して export し、
// actionText(event: UserAction) を書く。「click(10, 20)」「key(Enter)」
//     例: actionText({ kind: "key", key: "Enter" }) → "key(Enter)"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// lastClick(events: readonly UserAction[]): string | undefined
// 最後に現れたクリックを actionText で表示します。キー入力は飛ばします。クリックがなければ undefined です。
// 例 lastClick([{kind:"click",x:1,y:2},{kind:"click",x:0,y:-3},{kind:"key",key:"a"}]) → "click(0, -3)"
//
// 復習 問1、問9、問12、02章Q06問9、03章Q03問9
// ここに型 UserAction と関数 actionText を書く
