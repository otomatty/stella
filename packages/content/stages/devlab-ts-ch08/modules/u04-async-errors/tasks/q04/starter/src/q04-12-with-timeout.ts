// 問12 task が ms ミリ秒以内に終われば、その値を返す。間に合わなければ "タイムアウトしました" の Error を投げる
//     例: withTimeout(200ミリ秒かかる task, 100) → Error("タイムアウトしました") で失敗する
// async と await を使ってください。
// task が先に成功・失敗したときには、clearTimeout で時間切れ用のタイマーを解除します。
// withTimeout は async function で宣言します。
//
// 復習 問1、問9、問11、08章Q01問16、08章Q02問17

export type Task = () => Promise<number>;

// ms ミリ秒待つ
export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function withTimeout() {}
