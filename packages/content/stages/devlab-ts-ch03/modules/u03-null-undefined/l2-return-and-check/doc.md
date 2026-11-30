---
sourceRefs: [SRC-typescriptbook-values-types-variables-undefined-vs-null, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-builtin-api-date, SRC-mdn-js-date-to-isostring, SRC-typescriptbook-values-types-variables-object-optional-chaining]
---

# レッスン3-2 無い値を返す・確かめる

## このレッスンの目標

- [ ] 見つからない場合を戻り値に含め、有無を確かめられる
- [ ] 値が無い要素を含む配列の型を書ける
- [ ] 有効な日時をUTCの日付の文字列にできる

## 3-2-1 見つからないときは null を返す

> **戻り値の型に | null を加えると、結果が無い場合を null で返せます。**

棚の案内文の中で、図鑑の紹介が始まる位置を探します。紹介がない案内文でも、見つからなかったことを返す必要があります。

`indexOf()` は見つからなければ `-1` を返します。この関数では、位置が無い場合を `null` にそろえます。数値の結果と不在の両方を返すので、戻り値に `number | null` と書きます。

0は先頭で見つかった位置です。見つからないかどうかは `=== -1` で確かめ、0まで不在に変えないようにします。

```ts
// 案内文で図鑑の紹介が始まる位置を探す
function atlasMention(guide: string): number | null {
  // 図鑑という語の位置を調べる
  const index = guide.indexOf("図鑑");
  // 見つからなければnullにする
  return index === -1 ? null : index;
}
// 紹介がある場合とない場合を表示する
console.log(atlasMention("図鑑の棚"), atlasMention("小説の棚"));
// => 0 null
```

```ts
// 不在も返すのに、戻り値を数値だけにしている
function atlasMention(guide: string): number {
  // 図鑑という語の位置を調べる
  const index = guide.indexOf("図鑑");
  // nullを含む結果はnumberだけの型に合わない
  return index === -1 ? null : index;
  // エラー: Type 'null' is not assignable to type 'number'.
}
```

結果の値に `null` を使うなら、型にも `null` が必要です。呼び出し元は、数値を使う前に不在の場合を扱います。

`undefined` を返す読み取りを、`null` にそろえるときにも `??` を使えます。逆に `null` を `undefined` にそろえるなら `?? undefined` です。

```ts
// 棚の略号から表示名を読むための表
const shelfNames: { [code: string]: string } = { E: "絵本" };
// 登録されていない略号はnullとして返す
const lookupShelfName = (code: string): string | null => shelfNames[code] ?? null;
// 未登録の略号を確かめる
console.log(lookupShelfName("Z"));
// => null
```

この環境では、表にないキーの読み取りにも `undefined` の可能性があります。空文字列を不在とする処理なら `=== ""`、数値への変換失敗を不在とする処理なら `Number.isNaN()` で確かめます。何を不在として扱うかを決めてから、その場合だけ `null` を返します。

このあと、問8〜問10を解きます。

## 3-2-2 null と undefined の両方を確かめる

> **null と undefined の場合を先に return すると、そのあとは値がある型として扱えます。**

棚のコードには、未入力の undefined と、登録しないと決めた null が混ざっています。文字列が入っている場合だけ表示を整えます。

`shelfCode === null || shelfCode === undefined` は、不在の2通りを確かめます。どちらかなら先に返すと、その後ろには文字列だけが残ります。

`=== null` だけでは `undefined` が残ります。空文字列は文字列として残したいので、値の有無を真偽値に任せず、2つの値と明示的に比べます。

```ts
// 2種類の不在を受け取る
function shelfCodeNotice(shelfCode: string | null | undefined): string {
  // どちらの不在も、ここで返す
  if (shelfCode === null || shelfCode === undefined) {
    return "コードなし";
  }
  // 残りは文字列なので大文字にできる
  return shelfCode.toUpperCase();
}
// 不在と文字列の両方を確かめる
console.log(shelfCodeNotice(undefined), shelfCodeNotice("e-2"));
// => "コードなし" "E-2"
```

```ts
// undefinedの可能性もある引数
function shelfCodeNotice(shelfCode: string | null | undefined): string {
  // nullだけを除いても不十分
  if (shelfCode === null) {
    return "コードなし";
  }
  // undefinedがまだ残っている
  return shelfCode.toUpperCase();
  // エラー: 'shelfCode' is possibly 'undefined'.
}
```

型に含まれる不在の候補をすべて確かめます。片方だけを取り除いても、もう片方に文字列の操作は使えません。

値がある側を先に処理するには、`!== null && !== undefined` と書きます。`&&` は両方の条件が成り立つ場合を選ぶので、その分岐の中では文字列として扱えます。

```ts
// 値がある側を先に処理する
function shelfCodeNotice(shelfCode: string | null | undefined): string {
  // nullでもundefinedでもない場合だけ中へ進む
  if (shelfCode !== null && shelfCode !== undefined) {
    // この分岐では文字列を使える
    return shelfCode.toUpperCase();
  }
  // いずれかの不在なら案内を返す
  return "コードなし";
}
// nullの場合の案内を表示する
console.log(shelfCodeNotice(null));
// => "コードなし"
```

異なる2つの値がそろっているかも、それぞれの有無を `&&` でつなげて確かめられます。

このあと、問11を解きます。

## 3-2-3 無いかもしれない要素の配列を書く

> **ユニオン型をかっこで囲んで [] を付けると、要素ごとに候補の型を持つ配列になります。**

蔵書の題名を一覧にすると、まだ題名がない要素も並びます。配列全体は存在し、一部の要素に値がありません。

`readonly (string | undefined)[]` は、各要素が文字列か `undefined` の、読み取り専用の配列です。かっこで1要素の型をまとめ、その外側に `[]` を付けます。

`filter()` に `title !== undefined` を調べる関数を渡すと、値がある要素を新しい配列に残せます。元の配列を変えずに、表示に使う題名だけを取り出します。

```ts
// 各要素が文字列かundefinedの配列
const catalogTitles: readonly (string | undefined)[] = ["海の本", undefined, "森の本"];
// undefinedでない要素を新しい配列に残す
const listedTitles = catalogTitles.filter((title) => title !== undefined);
// 残した題名を表示する
console.log(listedTitles.join("、"));
// => "海の本、森の本"
```

```ts
// この型は文字列の要素しか持てない
const catalogTitles: readonly string[] = ["海の本", undefined];
// エラー: Type 'undefined' is not assignable to type 'string'.
```

`readonly string[] | undefined` は、配列そのものが無い場合を表します。要素に不在を入れたい今回の型とは違います。

数値と `null` を混ぜる配列にも、`readonly (number | null)[]` とかっこを付けます。`for-of` で取り出した要素は、数値か `null` です。数値を使う前に `!== null` で確かめます。

```ts
// 未計測のページ数をnullで残す
const measuredPages: readonly (number | null)[] = [96, null, 144];
// 要素を1つずつ調べる
for (const pages of measuredPages) {
  // 計測済みの数値だけを表示する
  if (pages !== null) {
    console.log(`${pages}ページ`);
  }
}
// => "96ページ"
// => "144ページ"
```

`readonly` が制限するのは元の配列への書き込みです。`filter()` で別の配列を作ったり、`for-of` で読み取ったりできます。

このあと、問12〜問19を解きます。

## 3-2-4 日付を「年-月-日」の文字列にする

> **Date は、toISOString().slice(0, 10) でUTCの「年-月-日」にできます。**

本を返した日時から、返却日の一覧を作ります。日時の時差が違っていても、同じ基準の日付で表示したい場面です。

`Date` は日時を扱うための値です。例では `new Date("2026-11-30T00:00:00Z")` で、有効な日時を用意します。末尾の `Z` はUTCを表します。UTCは日時をそろえる基準で、日本の時刻とは9時間の差があります。

`toISOString()` はUTCの日時を文字列にします。年が4桁の場合、先頭の10文字は `"2026-11-30"` のような「年-月-日」です。既習の `slice(0, 10)` で、その部分を取り出します。

ここでは有効な日時で、年が4桁に収まる場合を扱います。取り出すのはUTCの日付です。手元の地域の日付と常に一致するわけではありません。

```ts
// UTCで返却日時を用意する
const returnedAt = new Date("2026-11-30T00:00:00Z");
// UTCの日時全体を表示する
console.log(returnedAt.toISOString());
// => "2026-11-30T00:00:00.000Z"
// 先頭10文字の日付だけを取り出す
console.log(returnedAt.toISOString().slice(0, 10));
// => "2026-11-30"
```

```ts
// 返却前なら日時がnullのまま
function returnedDateText(returnedAt: Date | null): string {
  // nullの可能性を残して呼び出すとエラー
  return returnedAt.toISOString().slice(0, 10);
  // エラー: 'returnedAt' is possibly 'null'.
}
```

`Date | null` なら、日時が無い場合も扱います。`returnedAt?.toISOString().slice(0, 10) ?? "未返却"` と書けば、日時のある場合だけ日付を作れます。

`?.` から続く同じチェーンでは、日時がなければ `toISOString()` も `slice()` も行いません。日時があるときの `toISOString()` の結果は文字列なので、続けて `slice()` を呼べます。

```ts
// 日時がある場合だけUTCの日付を返す
function returnedDateText(returnedAt: Date | null): string {
  // nullなら同じチェーンの処理を止め、案内を使う
  return returnedAt?.toISOString().slice(0, 10) ?? "未返却";
}
// 返却前の案内を確かめる
console.log(returnedDateText(null));
// => "未返却"
// 日本の午前1時はUTCでは前日なので、UTCの日付で確かめる
console.log(returnedDateText(new Date("2026-12-01T01:00:00+09:00")));
// => "2026-11-30"
```

`+09:00` はUTCより9時間進んだ時差を指定しています。日付部分だけを読む場合も、`toISOString()` がUTCにそろえてから文字列を作る順序は変わりません。

このあと、問20・応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: undefinedとnullの違い](https://typescriptbook.jp/reference/values-types-variables/undefined-vs-null)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: 読み取り専用の配列](https://typescriptbook.jp/reference/values-types-variables/array/readonly-array)
- [サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)
- [サバイバルTypeScript: Date](https://typescriptbook.jp/reference/builtin-api/date)
- [MDN: Date.prototype.toISOString()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)
- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)

[知識問題](knowledge.md)で理解を確かめてから、この単元の課題の残りの問題に取り組みます。
