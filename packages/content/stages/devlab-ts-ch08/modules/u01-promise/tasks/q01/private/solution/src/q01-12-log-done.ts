// 問12 finally で、成功しても失敗しても log に "done" を足す。結果は promise と同じにする
//     例: logDone(Promise.resolve(3), log) → 3 で解決し、log に "done" が足される
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function logDone(promise: Promise<number>, log: string[]): Promise<number> {
  return promise.finally(() => {
    log.push("done");
  });
}

export function checkedDouble(p: Promise<number>, log: string[]): Promise<number> {
  return logDone(
    p
      .then((n) => {
        if (n < 0) {
          throw new Error("負の値");
        }
        return n * 2;
      })
      .catch((error: unknown) => {
        log.push("失敗");
        throw error;
      }),
    log,
  );
}
