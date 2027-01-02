// 問題
// クロージャは、作られたときの変数を覚えて使い続けられる関数。
// 関数を5つ書く。すべて export し、必須の引数と戻り値に型注釈を付ける。
//
// 1. createCounter
//   引数: start（number）※ 最初の値。省略すると 0
//   戻り値: { increment: () => number; reset: () => void; current: () => number }
//     increment → 値を 1 増やし、増やした後の値を返す関数
//     reset → 値を start に戻す関数。何も返さない
//     current → 今の値を返す関数
//   条件:
//     - 省略時の値は引数に start = 0 と書き、型注釈は付けない
//     - 作ったカウンターごとに値を分ける
//   例:
//     const a = createCounter(5);
//     const b = createCounter();
//     [a.increment(), a.increment(), a.current(), b.current()] → [6, 7, 7, 0]
//     a.reset();
//     a.current() → 5
//
// 2. makeMultiplier
//   引数: n（number）※ 倍率
//   戻り値: (x: number) => number
//     x を n 倍した値を返す関数
//   例: makeMultiplier(0.5)(8) → 4
//
// 3. once
//   引数: fn（() => number）※ 戻り値の関数を初めて呼んだときに1回だけ呼ぶ
//   戻り値: () => number
//     最初に fn が返した数を、2回目以降も返す関数
//   条件: 最初の結果が 0 でも、fn を呼ぶのは1回だけ
//   例:
//     let calls = 0;
//     const get = once(() => {
//       calls++;
//       return 0;
//     });
//     [get(), get(), calls] → [0, 0, 1]
//
// 4. makeIdGenerator
//   引数: prefix（string）※ ID の先頭に付ける文字列
//   戻り値: () => string
//     prefix と1から始まる連番を "user-1"、"user-2" の形で返す関数
//   条件: 作った関数ごとに連番を分ける
//   例:
//     const nextUserId = makeIdGenerator("user");
//     const nextRoomId = makeIdGenerator("room");
//     [nextUserId(), nextUserId(), nextRoomId()] → ["user-1", "user-2", "room-1"]
//
// 5. createBatch
//   引数: prefix（string）※ ID の先頭に付ける文字列
//   引数: factor（number）※ 各要素にかける倍率
//   引数: setup（() => number）※ 初回の処理で1回だけ呼ぶ。毎回の合計の初期値を返す
//   戻り値: (values: readonly number[]) => { id: string; total: number; processed: number }
//     values を受け取り、次の3つを入れたオブジェクトを返す関数
//     id → 今回の ID。空の配列でも毎回発行する
//     total → 設定値と、今回変換した全要素の合計。空の配列なら設定値
//     processed → 今回までに処理した要素数の累計。空の配列では増えない
//   条件:
//     - ID は makeIdGenerator で発行し、各要素は makeMultiplier で変換する
//     - 設定値は once で読み取る。createBatch の時点では setup を呼ばず、結果が 0 でも再度呼ばない
//     - createCounter で要素数を数え、作った関数ごとに連番・設定値・累計を分ける
//   例:
//     const a = createBatch("A", 2, () => 0);
//     const b = createBatch("B", -1, () => 3);
//     a([1, 3]) → { id: "A-1", total: 8, processed: 2 }
//     b([1]) → { id: "B-1", total: 2, processed: 1 }
//     a([]) → { id: "A-2", total: 0, processed: 2 }
//     a([4]) → { id: "A-3", total: 8, processed: 3 }
//
// 復習 問7、問13、問20、05章Q02問1、05章Q05問18、05章Q07問12

export function createCounter() {}

export function makeMultiplier() {}

export function once() {}

export function makeIdGenerator() {}
