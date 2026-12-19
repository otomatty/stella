// 問17 wait(ms) を await で待ってから、value を返す
//     例: waitAndReturn(100, "a") → 100ミリ秒後に "a" で解決する
// async 関数として書いてください。
// 戻り値の型は Promise<…> と明記してください。

// ms ミリ秒待つ
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function waitAndReturn(ms: number, value: string): Promise<string> {
  await wait(ms);
  return value;
}

export async function delayedLines(
  rows: readonly [number, string][],
  publish: (text: string) => void,
): Promise<string[]> {
  const out: string[] = [];
  for (const [ms, raw] of rows) {
    const text = (await waitAndReturn(ms, raw)).trim();
    if (text !== "") {
      out.push(text);
      publish(text);
    }
  }
  return out;
}
