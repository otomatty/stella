// 問10 COLOR_CODES から色の番号を返す。引数の型は keyof typeof COLOR_CODES
//     例: colorCode("green") → "#00ff00"
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// swatches(names: readonly (keyof typeof COLOR_CODES)[]): string[]
// 色名を順番に colorCode で変換し、配列で返します。重複は残します。
// 例　swatches(["blue","red","blue"]) → ["#0000ff","#ff0000","#0000ff"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// colorCode（keyof・typeof COLOR_CODES）。関数は function で宣言します。
//
// 復習　問4、問9、07章Q01問8

export const COLOR_CODES = { red: "#ff0000", green: "#00ff00", blue: "#0000ff" } as const;

export function colorCode() {}
