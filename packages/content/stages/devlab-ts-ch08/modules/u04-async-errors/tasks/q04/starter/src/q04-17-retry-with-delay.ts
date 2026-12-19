// 問17 retry と同じだが、失敗するたびに wait(ms) で ms ミリ秒待ってからやり直す（最後の失敗の後は待たない）
//     例: retryWithDelay(2回失敗する task, 3, 100) → 200ミリ秒後に3回目の値で解決する
// async と await を使ってください。
// 失敗は try・catch で受け止めてください。
// attempts は1以上の整数に限ります。違う場合は task を呼ばず Error を投げます。
//
// 追加する関数も同じファイルから export します。
// async function retrySchedule(task: Task, delays: readonly number[]): Promise<number>
// すぐに1回試し、失敗のたびに次の待ち時間だけ wait で待って再試行します。
// 指定の待ち時間を使い切ってなお失敗すれば最後の理由をそのまま投げます。
// retryWithDelay は async function で宣言します。
//
// 復習　問7、問8、問12、08章Q01問3、08章Q02問17

export type Task = () => Promise<number>;

// ms ミリ秒待つ
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function retryWithDelay() {}
