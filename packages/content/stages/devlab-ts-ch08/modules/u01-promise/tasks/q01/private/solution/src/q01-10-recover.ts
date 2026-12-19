// 問10 catch で、promise が失敗したら 0 で解決する Promise にする
//     例: recover(Promise.reject(new Error("x"))) → 0 で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function recover(promise: Promise<number>): Promise<number> {
  return promise.catch(() => 0);
}

export function readOrZero(text: Promise<string>): Promise<number> {
  return recover(
    text.then((s) => {
      const n = Number(s);
      if (Number.isNaN(n)) {
        throw new Error("変換失敗");
      }
      return n;
    }),
  );
}
