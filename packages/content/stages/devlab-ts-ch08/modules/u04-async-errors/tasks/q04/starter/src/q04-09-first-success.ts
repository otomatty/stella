// 問9 tasks を前から順番に試し、最初に成功した値を返す（成功したら後ろは呼ばない）。
// 全部失敗したら "すべて失敗しました" の Error
//     例: firstSuccess([失敗する task, 7 で成功する task]) → 7 で解決する
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。
// firstSuccess は async function で宣言します。
//
// 復習　問6、問7、08章Q02問16、08章Q03問19

export type Task = () => Promise<number>;

export function firstSuccess() {}
