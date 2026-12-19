// 経過時間ではなく、どの呼び出しの結果がそろったかで進行を検査する。
export function controlled<T>(make: (id: number) => T) {
  const calls: number[] = [];
  const pending: { finish: () => void; fail: (reason: Error) => void }[] = [];
  function load(id: number): Promise<T> {
    calls.push(id);
    return new Promise<T>((resolve, reject) => {
      pending.push({
        finish: () => {
          resolve(make(id));
        },
        fail: reject,
      });
    });
  }
  function at(index: number) {
    const request = pending[index];
    if (request === undefined) {
      throw new Error(`${index + 1}件目の取得が始まっていません`);
    }
    return request;
  }
  return { load, calls, at };
}
