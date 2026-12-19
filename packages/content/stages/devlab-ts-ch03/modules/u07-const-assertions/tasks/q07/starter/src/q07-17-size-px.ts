// 問17 定数 SIZE_PX を { S: 12, M: 16, L: 20 } として as const で宣言して export し、
// sizePx(size: "S" | "M" | "L") を書く
//     例: sizePx("L") → 20
// 引数と戻り値に型注釈を付ける。
//
// 追加する関数も同じファイルから export します。
// layoutSize(items: readonly ({ size: "S" | "M" | "L" } & { count: number })[], gap: number): number
// 各サイズの幅を sizePx で求めて個数分合計します。隣り合う要素の間にだけ gap を1回ずつ足します。
// 個数は0以上の整数です。
// 例　layoutSize([{size:"S",count:2},{size:"L",count:1}],3) → 50
//
// 復習　問4、問12、問13、03章Q01問19、03章Q06問12
// ここに SIZE_PX と関数 sizePx を書く
