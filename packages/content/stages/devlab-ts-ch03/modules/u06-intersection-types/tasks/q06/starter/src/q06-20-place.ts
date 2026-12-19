// 問20 型 Place を Named & { lat: number; lng: number } として定義して export し、place(name: string,
// lat: number, lng: number) を書く。Place を返す
//     例: place("東京駅", 35.68, 139.76) → { name: "東京駅", lat: 35.68, lng: 139.76 }
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。
//
// 追加する関数も同じファイルから export します。
// registerPlace(id: string | number, name: string, lat: number | null, lng: number | null): { ok: true;
//   value: Place & { id: string } } | { ok: false; error: "空欄" | "未測定" | "範囲外" }
// ID は文字列化し、ID と名前の前後の空白を除きます。
// どちらかが空なら「空欄」、緯度・経度の一方でも null なら「未測定」、両方とも有限かつ緯度が±90、
// 経度が±180の範囲内でなければ「範囲外」の順で失敗にします。成功時は place の結果に id を足します。
// 例　registerPlace(0," 岬 ",-90,180) → {ok:true,value:{id:"0",name:"岬",lat:-90,lng:180}}
//
// 復習　問3、問11、問19、03章Q01問7、03章Q02問17、03章Q03問11、03章Q05問8

export type Named = { name: string };

// ここに型 Place と関数 place を書く
