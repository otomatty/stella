---
sourceRefs: [SRC-mdn-js-closures-20261205, SRC-mdn-js-addition-assignment-20261203, SRC-mdn-js-return-20261119]
id: 8-2-1
title: 更新前の値を返す
takeaway: "今回使う番号を別の変数に取っておくと、次の番号に更新してから今回の番号を返せます。"
introduces: []
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-1 更新前の値を返す

<!-- ノート: 町の図書室で、棚を点検する順番を案内します。 -->

---

# 今回見る棚と次に見る棚を分ける

次の点検予定が 6 番棚なら、今回は 6 番棚へ向かいます。
次の点検に備えて、予定は 7 番棚へ進めます。

<!-- ノート: 一回の呼び出しに、今回の案内を出すことと、次回の準備をすることが含まれます。 -->

---

# 覚えること

今回使う番号を別の変数に取っておくと、次の番号に更新してから今回の番号を返せます。

`const` に今回の番号を置き、外側の `let` に次回の番号を入れます。

<!-- ノート: 今回使う値を取り出す行、外側を更新する行、今回の値を返す行の順に書きます。 -->

---

# 6 番棚を取っておいてから予定を進める

```ts
function makeShelfRound(): () => number {
  let nextShelf = 6;
  return () => {
    const currentShelf = nextShelf; // 今回の番号を保存
    nextShelf += 1;
    return currentShelf;
  };
}
const nextStop = makeShelfRound();
console.log(nextStop()); // => 6
console.log(nextStop()); // => 7
```

<!-- ノート: 最初は nextShelf の 6 を currentShelf に入れます。nextShelf を 7 に変えても currentShelf は 6 のままです。その 6 を返します。 -->

---

# 保存した番号を返す

| 呼び出し | 今回の番号 | 次回の番号 | 戻り値 |
| --- | --- | --- | --- |
| 1 回目の `nextStop()` | 6 | 7 | 6 |
| 2 回目の `nextStop()` | 7 | 8 | 7 |

参考資料は[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)です。説明とコード例は教材用に作成しています。

<!-- ノート: 更新した nextShelf をそのまま返すと、最初から 7 を案内します。戻り値に求められているのが更新前か更新後かで、返す変数を選びます。 -->

---

<!-- _class: summary -->
# まとめ

今回使う番号を別の変数に取っておくと、次の番号に更新してから今回の番号を返せます。

<!-- ノート: 今回使う番号を別の変数に取っておくと、次の番号に更新してから今回の番号を返せます。 -->
