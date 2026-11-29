---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array]
---

# レッスン4-1 配列の型と要素

## このレッスンの目標

- [ ] 配列を読むだけの関数の引数に、readonly を付けた配列の型を書ける
- [ ] for-of で配列の要素を順に取り出し、合計の変化を説明できる
- [ ] 番号で要素を取り出し、要素が無い場合の代わりの値を ?? で書ける

## 4-1-1 書き換えない配列の型

> **受け取るだけの配列の引数には、readonly を付けた配列の型を書きます。**

町の図書室で、新着の本の題名を並べた配列から案内文を作ります。関数では冊数を読むだけなので、配列を書き換える必要はありません。

文字列を並べた配列の型は `string[]` です。01章の `number[]` と同じように、値の型の後ろに `[]` を書きます。

q02 ではプロパティに `readonly` を付けました。配列では、型の前に付けて `readonly string[]` と書きます。これを読み取り専用の配列と呼びます。

```ts
// 題名の配列を受け取って、新着の案内文を返す関数
function arrivalText(titles: readonly string[]): string {
  // 配列の長さを案内文に埋め込んで返す
  return `新着は${titles.length}冊です`;
}
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 題名の配列を渡して、案内文を表示する
console.log(arrivalText(titles));
// => "新着は3冊です"
```

呼び出す側の `titles` の型は `string[]` です。ふつうの配列も、`readonly string[]` の引数に渡せます。関数の中では、読み取り専用の配列として扱います。

先ほどの `arrivalText` に、値を足す行を入れてみます。

```ts
// 題名の配列を受け取って、新着の案内文を返す関数
function arrivalText(titles: readonly string[]): string {
  // 読み取り専用の配列に値を足そうとして、型のエラーを確かめる
  titles.push("月の図鑑");
  // エラー: Property 'push' does not exist on type 'readonly string[]'.
  // 配列の長さを案内文に埋め込んで返す
  return `新着は${titles.length}冊です`;
}
```

`push` は配列の最後に値を足すメソッドで、レッスン4-3 で使います。エラーには、`readonly string[]` に `push` がないと書かれています。読み取り専用の型を引数に書くと、値を足そうとする誤りを実行前に見つけられます。

## 4-1-2 配列の要素を順に取り出す

> **for-of は、配列の要素を先頭から 1 つずつ取り出します。**

3 日間の貸出冊数は、12 冊、8 冊、15 冊です。配列に記録した冊数を順に足して、合計を求めます。

配列に並んだ値の 1 つ 1 つを、要素と呼びます。01章では `for-of` で文字列の文字を 1 つずつ取り出しました。配列では、先頭から要素を取り出します。

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 合計を 0 から始める
let total = 0;
// 貸出冊数を先頭から 1 つずつ取り出す
for (const count of counts) {
  // 取り出した冊数を合計に足す
  total += count;
}
// 3 日間の合計を表示する
console.log(total);
// => 35
```

`counts` の型は `number[]` です。`count` には 12、8、15 の順に要素が入ります。`total` は `0` から始めて、取り出した冊数を足すたびに変わります。

| 何回目 | 取り出した `count` | 足したあとの `total` |
| --- | --- | --- |
| 1 回目 | 12 | 12 |
| 2 回目 | 8 | 20 |
| 3 回目 | 15 | 35 |

すべての要素を取り出すと、くり返しが終わります。そのあとで `total` を表示すると、合計の `35` を確かめられます。

このあと、問1・問2を解きます。

## 4-1-3 番号で要素を取り出す

> **番号で取り出した値は、その位置に要素が無いと undefined になります。**

新着の本の先頭の 1 冊を案内します。`titles[0]` のように、角かっこに番号を書くと要素を取り出せます。番号は `0` から始まります。

| 式 | 3 冊の配列から取り出す値 |
| --- | --- |
| `titles[0]` | `"海の図鑑"` |
| `titles[1]` | `"山の図鑑"` |
| `titles[2]` | `"星の図鑑"` |
| `titles[3]` | `undefined` |

3 冊なら最後の番号は `2` です。`titles[3]` の位置には要素が無いため、値は `undefined` です。番号の位置に要素が無いこともあるので、取り出した値の型は `string | undefined` になります。

新着の本がなく、空の配列が渡される場合もあります。q02 で使った `??` で、先頭の要素が無いときの案内文を決めます。

```ts
// 先頭の題名か、新着がないときの案内文を返す関数
function firstTitle(titles: readonly string[]): string {
  // 先頭の要素が無いときは、代わりの案内文を返す
  return titles[0] ?? "新着はありません";
}
// 新着の本の題名を用意する
const titles = ["海の図鑑", "山の図鑑", "星の図鑑"];
// 3 冊の配列を渡して、先頭の題名を表示する
console.log(firstTitle(titles));
// => "海の図鑑"
// 空の配列を渡して、代わりの案内文を表示する
console.log(firstTitle([]));
// => "新着はありません"
```

先頭の要素があればその題名を返します。無ければ `??` の右に書いた文字列を返すので、どちらの場合も戻り値は文字列です。

先ほどの `firstTitle` から、`??` と代わりの値を外してみます。

```ts
// 先頭の題名を文字列として返そうとする関数
function firstTitle(titles: readonly string[]): string {
  // undefined の可能性がある値を返して、型のエラーを確かめる
  return titles[0];
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

エラーには、`string | undefined` の値を `string` として返せないと書かれています。戻り値の型を `string` と決めたので、要素が無い場合にも文字列を返す必要があります。

このあと、問3・問4を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: 配列の型注釈](https://typescriptbook.jp/reference/values-types-variables/array/type-annotation-of-array)
- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)
- [サバイバルTypeScript: 配列をループする方法](https://typescriptbook.jp/reference/values-types-variables/array/how-to-loop-an-array)

[知識問題](knowledge.md)で理解を確かめてから、レッスン4-2 に進みます。
