// 問19 Promise.allSettled で、失敗の理由の message の配列を返す。理由が Error でなければ "不明なエラー"
//     例: rejectedMessages([成功, Error("x") で失敗]) → ["x"] で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。

export function rejectedMessages(promises: Promise<unknown>[]): Promise<string[]> {
  return Promise.allSettled(promises).then((results) =>
    results.flatMap((r) => {
      if (r.status === "fulfilled") {
        return [];
      }
      const reason: unknown = r.reason;
      return [reason instanceof Error ? reason.message : "不明なエラー"];
    }),
  );
}

export function errorSummary(
  promises: Promise<unknown>[],
): Promise<{ message: string; count: number }[]> {
  return rejectedMessages(promises).then((messages) => {
    const out: { message: string; count: number }[] = [];
    for (const message of messages) {
      const found = out.find((x) => x.message === message);
      if (found === undefined) {
        out.push({ message, count: 1 });
      } else {
        found.count++;
      }
    }
    return out;
  });
}
