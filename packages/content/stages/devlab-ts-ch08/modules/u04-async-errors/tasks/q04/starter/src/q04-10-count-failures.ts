// 問10 tasks をすべて同時に呼び（Promise.allSettled）、失敗した数を返す
//     例: countFailures([成功, 失敗, 失敗]) → 2 で解決する
// async と await を使ってください。
// Promise が返る前に投げられた例外も、その1件の失敗として扱います。
// countFailures は async function で宣言します。
//
// 復習 問2、問9、08章Q01問17、08章Q02問19

export type Task = () => Promise<number>;

export function countFailures() {}
