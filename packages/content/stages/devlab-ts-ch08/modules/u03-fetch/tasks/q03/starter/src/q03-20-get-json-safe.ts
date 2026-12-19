// 問20 url の JSON を返す。通信の失敗（fetch が失敗）、ok でない、JSON として読めない、
// のどれでも undefined を返す
//     例: getJsonSafe(url) → 読めなければ undefined で解決する
// fetch と async・await を使ってください。
// res.json() の結果を unknown 型の変数に入れてから返してください。
//
// 追加する関数も同じファイルから export します。
// async function loadValid<T>(urls: readonly string[], guard: (value: unknown) => value is
// T): Promise<{ rows: { url: string; value: T }[]; failed: number[] }>
// 全 URL に getJsonSafe を同時に呼びます。undefined と型ガードを通らない値は失敗とし、
// 0始まりの位置を記録します。成功した URL と検査済みの値、失敗位置はそれぞれ入力順です。
// 0、false、null は型ガード次第で成功です。
// getJsonSafe は async function で宣言してください。
//
// 復習　問6、問18、問19、05章Q09問17、08章Q01問19、08章Q02問19

export const API = "https://api.example.com";

export function getJsonSafe() {}
