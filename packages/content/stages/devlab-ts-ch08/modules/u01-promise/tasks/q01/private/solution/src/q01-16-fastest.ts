// 問16 Promise.race で、いちばん早く解決した値を返す
//     例: fastest([遅い Promise, 速い Promise]) → 速いほうの値で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function fastest(promises: Promise<string>[]): Promise<string> {
  return Promise.race(promises);
}

export function firstOr(
  promises: Promise<string>[],
  fallback: string,
  log: string[],
): Promise<string> {
  const p =
    promises.length === 0
      ? Promise.resolve(fallback)
      : fastest(promises)
          .then((s) => s.trim())
          .catch(() => fallback);
  return p.finally(() => {
    log.push("終了");
  });
}
