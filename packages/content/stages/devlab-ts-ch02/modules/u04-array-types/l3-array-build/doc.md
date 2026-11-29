---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array]
---

# レッスン4-3 配列を渡す・組み立てる・調べる

## このレッスンの目標

- [ ] 配列の要素をスプレッド構文で引数に広げて渡せる
- [ ] 型を書いた空の配列に、くり返しの中で要素を足せる
- [ ] forEach で要素と位置を使い、every で全体が条件に合うかを判定できる

## 4-3-1 配列を引数に広げて渡す

> **配列の前に ... を書くと、要素を 1 つずつの引数として渡せます。**

町の図書室で、3 日間のうち最も多かった貸出冊数を調べます。01章で使った `Math.max` は、`Math.max(12, 8, 15)` のように、数を 1 つずつ引数に受け取ります。

冊数が配列に入っているときは、配列の前に `...` を書きます。要素が順に、1 つずつの引数として渡されます。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 配列の要素を引数に広げ、最も多かった冊数を表示する
console.log(Math.max(...counts));
// => 15
```

`Math.max(...counts)` は `Math.max(12, 8, 15)` と同じです。q03 では、オブジェクトのプロパティを写すために `...` を使いました。ここでは同じスプレッド構文の記号で、配列の要素を引数に広げています。

`...` を書かずに配列を渡すと、型のエラーになります。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 配列を一つの引数として渡し、型のエラーを確かめる
console.log(Math.max(counts));
// エラー: Argument of type 'number[]' is not assignable to parameter of type 'number'.
```

エラーには、`number` の引数に `number[]` は渡せないと書かれています。`counts` 全体は配列ですが、広げて渡す要素はそれぞれ数値なので型が合います。

このあと、問12〜問16を解きます。

## 4-3-2 空の配列に要素を足していく

> **型を書いた空の配列を作り、push で要素を足していきます。**

図書室では、貸出を 1 週間ずつ延長できます。1 週目から指定した週までの、返却までの日数を並べます。3 週までなら、7 日、14 日、21 日です。

`push` は配列の最後に要素を足すメソッドです。空の配列を用意し、`for` で週を進めながら、その週の日数を足していきます。

```ts
// 指定した週までの、返却までの日数を返す関数
function dueDays(weeks: number): number[] {
  // 数値を入れる空の配列を用意する
  const result: number[] = [];
  // 1 週目から指定した週までくり返す
  for (let week = 1; week <= weeks; week++) {
    // その週の日数を配列の最後に足す
    result.push(week * 7);
  }
  // 日数を並べた配列を返す
  return result;
}
// 3 週までの日数を表示する
console.log(dueDays(3));
// => [7, 14, 21]
```

`const result: number[] = [];` は、変数名の後ろに型注釈を書いた形です。これまで引数と戻り値に書いた型注釈を、変数にも書けます。`[]` だけでは何を入れる配列かが読み取れないので、数値を入れることを `number[]` で示します。

`result` の中身は、`[]` → `[7]` → `[7, 14]` → `[7, 14, 21]` と増えます。`push` は新しい配列を作るのではなく、同じ配列に要素を足します。`const` が禁じるのは変数への入れ直しなので、`const` でも `push` はできます。

`readonly` を付けた引数の配列には `push` できませんが、関数の中で作った `number[]` には `push` できます。

このあと、問17・問18を解きます。

## 4-3-3 位置も受け取ってくり返す

> **forEach は、要素とその位置を関数に渡してくり返します。**

貸出冊数を「1日目: 12冊」のように表示します。`for (const count of counts)` で受け取れるのは要素だけです。何日目かも表示するには、配列の中の位置を使います。

`forEach` にアロー関数を渡すと、要素ごとにその関数を実行します。1 つ目の引数で要素を、2 つ目の引数で 0 から始まる位置を受け取れます。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 冊数と、0 から始まる位置を受け取ってくり返す
counts.forEach((count, i) => {
  // 何日目かと冊数を表示する
  console.log(`${i + 1}日目: ${count}冊`);
});
// => "1日目: 12冊"
// => "2日目: 8冊"
// => "3日目: 15冊"
```

`i` は 0、1、2 なので、`i + 1` で 1 日目、2 日目、3 日目を表せます。`forEach` は新しい配列を作りません。

4-2-1 のアロー関数は、矢印の右に式を 1 つ書いて返していました。ここでは波かっこで囲み、関数の本体と同じように文を並べています。

波かっこの中には `if` の文も書けます。先ほどの `counts` を使い、2 日目以降の冊数を、外で用意した `later` に足してみます。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 2 日目以降の合計を入れる変数を用意する
let later = 0;
// 冊数と位置を受け取ってくり返す
counts.forEach((count, i) => {
  // 位置が 1 以上なら、2 日目以降として扱う
  if (i >= 1) {
    // その日の冊数を合計に足す
    later += count;
  }
});
// 2 日目以降の合計を表示する
console.log(later);
// => 23
```

位置が 0 の 12 冊は足しません。位置が 1 の 8 冊と、位置が 2 の 15 冊を足すので、結果は `23` です。

このあと、問19を解きます。

## 4-3-4 すべての要素が条件に合うかを調べる

> **every に真偽値を返す関数を渡すと、すべての要素で true を返すときだけ true になります。**

3 日間とも貸出が 10 冊以上あったかを調べます。`every` に、条件に合えば `true`、合わなければ `false` を返すアロー関数を渡します。1 つでも条件に合わない要素があれば、全体の結果は `false` です。

```ts
// すべての日の貸出が 10 冊以上かを返す関数
function isBusyEveryDay(counts: readonly number[]): boolean {
  // 各日の冊数が 10 以上かを調べ、全体の結果を返す
  return counts.every((count) => count >= 10);
}
// 3 日間とも条件に合うかを表示する
console.log(isBusyEveryDay([12, 8, 15]));
// => false
```

8 冊の日が条件に合わないので、結果は `false` です。受け取った配列を書き換えずに調べるため、引数の型は `readonly number[]` にしています。

同じ関数に、2 日目を 11 冊に変えた記録を渡します。

```ts
// すべての日の貸出が 10 冊以上かを返す関数
function isBusyEveryDay(counts: readonly number[]): boolean {
  // 各日の冊数が 10 以上かを調べ、全体の結果を返す
  return counts.every((count) => count >= 10);
}
// すべての日が 10 冊以上の記録で確かめる
console.log(isBusyEveryDay([12, 11, 15]));
// => true
```

12、11、15 はすべて 10 以上なので、結果は `true` です。`filter` が条件に合う要素を集めた配列を返すのに対し、`every` は真偽値を 1 つ返します。

このあと、問20と応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)
- [サバイバルTypeScript: 配列の型注釈](https://typescriptbook.jp/reference/values-types-variables/array/type-annotation-of-array)
- [サバイバルTypeScript: 配列をループする方法](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)

[知識問題](knowledge.md)で理解を確かめてから、この単元の「02章 q04 配列の型」の残りの問題に取り組みます。
