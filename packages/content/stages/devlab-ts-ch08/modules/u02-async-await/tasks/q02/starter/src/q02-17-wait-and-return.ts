// 問17 wait(ms) を await で待ってから、value を返す
//     例: waitAndReturn(100, "a") → 100ミリ秒後に "a" で解決する
// 戻り値の型は Promise<…> と明記してください。
//
// 追加する関数も同じファイルから export します。
// async function delayedLines(rows: readonly [number, string][],
// publish: (text: string) => void): Promise<string[]>
// 各 [待ち時間, 行] を1組ずつ waitAndReturn で待ちます。前の待機が終わった時点で次の待機を始めます。
// 空欄も待ち、前後の空白を除いた空でない行だけを1行ずつ publish し、同じ順で返します。
// waitAndReturn は async function で宣言してください。
//
// 復習 問9、問15、問16、08章Q01問4
// ms ミリ秒待つ

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function waitAndReturn() {}
