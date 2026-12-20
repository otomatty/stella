// 問15 tasks を前から順番に呼ぶ。
// 失敗したら message（Error でなければ "不明なエラー"）を log に足して続ける。成功した値の配列を返す
//     例: logErrors([1 で成功, Error("x") で失敗, 3 で成功], log) → [1, 3] で解決し、log は ["x"]
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。
// 失敗の理由は instanceof Error で確かめてから message を読んでください。
// logErrors は async function で宣言します。
//
// 復習 問3、問4、問13、08章Q01問19、08章Q02問15

export type Task = () => Promise<number>;

export function logErrors() {}
