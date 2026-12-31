// 問20 地点の情報を作り、登録できる座標か確かめる
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Named 型は定義済み。
//
// 1. 型 Place
//   名前、緯度、経度を持つ地点
//   条件: type で Named & { lat: number; lng: number } に名前を付ける
//
// 2. place
//   引数: name（string）
//   引数: lat（number） ※ 緯度
//   引数: lng（number） ※ 経度
//   戻り値: Place
//     name → 渡された名前
//     lat → 渡された緯度
//     lng → 渡された経度
//   例: place("東京駅", 35.68, 139.76) → { name: "東京駅", lat: 35.68, lng: 139.76 }
//
// 3. registerPlace
//   引数: id（string | number） ※ 地点の識別番号
//   引数: name（string）
//   引数: lat（number | null） ※ 緯度。null は未測定
//   引数: lng（number | null） ※ 経度。null は未測定
//   戻り値: 次のどちらか
//     { ok: true; value: Place & { id: string } }
//     { ok: false; error: "空欄" | "未測定" | "範囲外" }
//     上から順に確かめる
//     整えた id か名前が空 → { ok: false, error: "空欄" }
//     緯度か経度が null → { ok: false, error: "未測定" }
//     緯度か経度が有限でないか範囲外 → { ok: false, error: "範囲外" }
//     それ以外 → ok は true。value は place の結果に整えた id を足したもの
//   条件:
//     - id は文字列にし、id と名前の前後の空白を除く
//     - 緯度は -90 から90、経度は -180 から180。端の値も含む
//     - place に渡す名前は、前後の空白を除いた名前
//   例:
//     id: 0
//     name: " 岬 "
//     lat: -90
//     lng: 180
//     結果: { ok: true, value: { id: "0", name: "岬", lat: -90, lng: 180 } }
//   例: registerPlace(1, "山", null, 200) → { ok: false, error: "未測定" }
//
// 復習 問3、問11、問19、03章Q01問7、03章Q02問17、03章Q03問11、03章Q05問8

export type Named = { name: string };

// ここから下に書く
