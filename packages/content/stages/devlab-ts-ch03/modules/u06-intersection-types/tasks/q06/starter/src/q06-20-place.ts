// 問20 位置の検査結果を返し、正しければ地点にIDを加える
//
// 型を1つと関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `Place`
//
// 地点の名前と緯度・経度を持つ型です。
//
// **条件**
//
// - `type` を使い、`Named & { lat: number; lng: number }` に `Place` という名前を付ける
//
// ## 2. `place`
//
// 名前 `name`、緯度 `lat`、経度 `lng` をまとめた `Place` を返します。
//
// ```ts
// place(name: string, lat: number, lng: number): Place
// ```
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// place("東京駅", 35.68, 139.76)
// → { name: "東京駅", lat: 35.68, lng: 139.76 }
// ```
//
// ## 3. `registerPlace`
//
// 地点の登録結果を返します。
//
// ```ts
// registerPlace(
//   id: string | number,
//   name: string,
//   lat: number | null,
//   lng: number | null,
// ):
//   { ok: true; value: Place & { id: string } }
//   | { ok: false; error: "空欄" | "未測定" | "範囲外" }
// ```
//
// 1. ID を文字列にします。ID と名前の前後の空白を除きます。
// 2. ID と名前のどちらかが空なら、`{ ok: false, error: "空欄" }` を返します。
// 3. 緯度と経度のどちらかが `null` なら、`{ ok: false, error: "未測定" }` を返します。
// 4. 緯度と経度はどちらも有限の数で、緯度は `-90` から `90`、経度は `-180` から `180` までです。この条件を満たさなければ `{ ok: false, error: "範囲外" }` を返します。
// 5. すべて通ったら、`ok` を `true` にし、`value` に地点と文字列の `id` を入れて返します。
//
// **条件**
//
// - 成功したときは、`place` の結果に `id` を足す
//
// **例**
//
// ```ts
// registerPlace(0, " 岬 ", -90, 180)
// → { ok: true, value: { id: "0", name: "岬", lat: -90, lng: 180 } }
// ```
//
// 復習 問3、問11、問19、03章Q01問7、03章Q02問17、03章Q03問11、03章Q05問8

export type Named = { name: string };

// ここに型 Place と関数 place を書く
