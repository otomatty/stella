// 問20 型 Place を Named & { lat: number; lng: number } として定義して export し、place(name: string, lat: number, lng: number) を書く。Place を返す
//     例: place("東京駅", 35.68, 139.76) → { name: "東京駅", lat: 35.68, lng: 139.76 }
// 引数と戻り値に型注釈を付ける。
// type を使って、& でつないだ型に名前を付ける。

export type Named = { name: string };

export type Place = Named & { lat: number; lng: number };

export function place(name: string, lat: number, lng: number): Place {
  return { name, lat, lng };
}

export function registerPlace(
  id: string | number,
  name: string,
  lat: number | null,
  lng: number | null,
):
  { ok: true; value: Place & { id: string } } | { ok: false; error: "空欄" | "未測定" | "範囲外" } {
  const key = String(id).trim();
  const label = name.trim();
  if (key === "" || label === "") {
    return { ok: false, error: "空欄" };
  }
  if (lat === null || lng === null) {
    return { ok: false, error: "未測定" };
  }
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return { ok: false, error: "範囲外" };
  }
  return { ok: true, value: { ...place(label, lat, lng), id: key } };
}
