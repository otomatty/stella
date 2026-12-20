// 問15 型 Media（{ type: "image"; width; height } か { type: "video"; seconds }）を定義して export し、
// mediaInfo(media: Media) を書く。「画像 100×200」「動画 90秒」
//     例: mediaInfo({ type: "video", seconds: 90 }) → "動画 90秒"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// largeMedia(list: readonly Media[], minimumArea: number, minimumSeconds: number): string[]
// 画像は面積が minimumArea 以上、動画は秒数が minimumSeconds 以上のものを選び、
// mediaInfo の表示を元の順番で並べます。
// 例 largeMedia([{type:"image",width:3,height:4},{type:"video",seconds:8},{type:"image",width:3,
//   height:3},{type:"video",seconds:10}],12,10) → ["画像 3×4","動画 10秒"]
//
// 復習 問1、問10、問13、02章Q04問7、03章Q02問17
// ここに型 Media と関数 mediaInfo を書く
