---
sourceRefs: [SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-type-alias]
---

# レッスン1-1 型をつなぐ・確かめる

## このレッスンの目標

- [ ] 文字列か数値を受け取る型を書ける
- [ ] 値の種類や候補を確かめて、使う操作を分けられる
- [ ] ユニオン型に名前を付けて複数の関数で使える

## 1-1-1 文字列か数値を受け取る

> **引数の型を string | number にすると、文字列でも数値でも受け取れます。**

町の図書室には、数字だけの会員番号と、英字を含む会員番号があります。どちらも受付票に印刷したい場面です。

複数の型を `|` でつないだ型をユニオン型と呼びます。`string | number` は、文字列または数値のどちらかです。両方の値を同時に持つという意味ではありません。

`String()` は文字列でも数値でも受け取れます。会員番号を文字列にそろえてから、受付票の文に埋め込みます。

```ts
// どちらの会員番号も受付票の文字列にする
function memberTicket(memberCode: string | number): string {
  // 文字列にそろえて受付票の文を作る
  return `会員番号: ${String(memberCode)}`;
}
// 数値と文字列の両方を渡す
console.log(memberTicket(28), memberTicket("R-8"));
// => "会員番号: 28" "会員番号: R-8"
```

```ts
// 文字列か数値の会員番号だけを受け取る
function memberTicket(memberCode: string | number): string {
  // 会員番号を文字列にする
  return `会員番号: ${String(memberCode)}`;
}
// 真偽値は受け取れる型に含まれない
console.log(memberTicket(true));
// エラー: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.
```

`|` で挙げていない `boolean` は渡せません。数値を渡しても引数自体が文字列になるわけではなく、`String()` の戻り値が文字列になります。

このあと、問1・問2を解きます。

## 1-1-2 typeof で型を確かめて分ける

> **typeof で型を確かめて return すると、そのあとは残った型として扱えます。**

数値の会員番号は小数部分を表示せず、文字列の会員番号は小文字にして表示します。値に応じて使う操作が違います。

`typeof memberCode` は実行時の値の種類を文字列で返します。数値なら `"number"`、文字列なら `"string"` です。条件で候補を減らし、その場所で使える型を狭くすることを、型の絞り込みと呼びます。

数値の分岐で `return` すると、その呼び出しはそこで終わります。後ろまで進むのは文字列の場合だけなので、`toLowerCase()` を使えます。

```ts
// 会員番号の種類に応じて表示を整える
function memberStamp(memberCode: string | number): string {
  // 数値なら数値の操作を使って、ここで返す
  if (typeof memberCode === "number") {
    return memberCode.toFixed(0);
  }
  // ここまで来る会員番号は文字列
  return memberCode.toLowerCase();
}
// 文字列の分岐を確かめる
console.log(memberStamp("R-8"));
// => "r-8"
```

```ts
// 絞り込む前の会員番号を受け取る
function memberStamp(memberCode: string | number): string {
  // 数値であるとはまだ分からない
  return memberCode.toFixed(0);
  // エラー: Property 'toFixed' does not exist on type 'string | number'.
  // Property 'toFixed' does not exist on type 'string'.
}
```

`toFixed()` は文字列にはありません。呼び出す前に数値だと確かめます。条件を調べるだけで型を変換することはありません。

戻り値にもユニオン型を書けます。次の関数は、数値の会員番号なら数値を保ち、文字列なら空白を取り除きます。

```ts
// 結果が数値か文字列になることを戻り値の型に書く
function trimmedMemberCode(memberCode: string | number): string | number {
  // 数値はそのまま返す
  if (typeof memberCode === "number") {
    return memberCode;
  }
  // 残った文字列の前後の空白を除く
  return memberCode.trim();
}
// 分岐ごとに結果を表示する
console.log(trimmedMemberCode(28), trimmedMemberCode(" R-8 "));
// => 28 "R-8"
```

候補が3つ以上でも同じです。`string | number | boolean` なら、文字列と数値を順に確認してそれぞれの分岐で返すと、最後には真偽値だけが残ります。

このあと、問3〜問6を解きます。

## 1-1-3 決まった値だけを返す型を書く

> **戻り値の型に値を | で並べると、その候補だけを返す関数になります。**

受付に出す会員証の案内を2種類にそろえます。別の表記が紛れると、同じ案内かどうかを判定しにくくなります。

`"紙の会員証"` のように、特定の値だけを表す型をリテラル型と呼びます。`string` は任意の文字列ですが、`"紙の会員証"` 型に入る文字列はその1つだけです。

戻り値に `"紙の会員証" | "電子の会員証"` と書くと、返せる文字列は2つになります。型を書く位置と、`return` の後ろで値を書く位置を分けて読みます。

```ts
// 受付で使う2種類の案内だけを返す
function cardNotice(digital: boolean): "紙の会員証" | "電子の会員証" {
  // 電子版のときは候補の1つを返す
  if (digital) {
    return "電子の会員証";
  }
  // それ以外はもう1つの候補を返す
  return "紙の会員証";
}
// 電子版の案内を表示する
console.log(cardNotice(true));
// => "電子の会員証"
```

```ts
// 返せる案内を2種類に限る
function cardNotice(): "紙の会員証" | "電子の会員証" {
  // 候補にない表記は返せない
  return "会員カード";
  // エラー: Type '"会員カード"' is not assignable to type '"紙の会員証" | "電子の会員証"'.
}
```

同じ意味の言葉でも、文字列として違えば別の値です。型の候補と返す値の表記をそろえます。

このあと、問7〜問9を解きます。

## 1-1-4 ユニオン型に名前を付ける

> **type でユニオン型に名前を付けると、複数の関数で同じ型を使えます。**

会員番号を受付票にも予約票にも表示します。どちらの関数も同じ種類の会員番号を受け取ります。

02章で使った `type` は、ユニオン型にも名前を付けられます。`type MemberId = string | number;` と書けば、以後は型の位置に `MemberId` と書けます。

名前を付けても受け取れる値は変わりません。型の書き方を共用し、同じ意味の引数だと読み取れるようにします。

```ts
// 会員番号の型に名前を付ける
type MemberId = string | number;
// 受付用の文字列を作る
const deskTicket = (memberCode: MemberId): string => `受付:${memberCode}`;
// 予約用の文字列を作る
const holdTicket = (memberCode: MemberId): string => `予約:${memberCode}`;
// 同じ型を使う2つの関数を呼ぶ
console.log(deskTicket(28), holdTicket("R-8"));
// => "受付:28" "予約:R-8"
```

```ts
// 文字列か数値を表す型に名前を付ける
type MemberId = string | number;
// 型に含まれない真偽値は代入できない
const memberCode: MemberId = false;
// エラー: Type 'boolean' is not assignable to type 'MemberId'.
```

エラーに出る型名は `MemberId` です。その定義に戻ると、許される型は文字列か数値だと分かります。

## 1-1-5 決まった値と比べて分ける

> **特定の値を === で確かめて返すと、そのあとは残りの候補として扱えます。**

蔵書のページ数には、数え終えていない記録もあります。分かっている冊子だけ、ページ数を使って表示を作ります。

`number | "未調査"` は数値全体と、1つの文字列の候補を合わせた型です。`=== "未調査"` を先に扱うと、残りは数値になります。文字列かどうかを広く調べるほかに、特定の値と比べても絞り込めます。

条件演算子の `?` の後ろは条件が成り立つ側、`:` の後ろは成り立たない側です。どちらでも比較に応じて型が絞られます。

```ts
// ページ数の未調査を型に含める
type PageCount = number | "未調査";
// 調査済みのときだけ数値の操作を使う
const pageCaption = (pages: PageCount): string =>
  pages === "未調査" ? pages : `${pages.toFixed(0)}ページ`;
// 両方の場合を表示する
console.log(pageCaption(96), pageCaption("未調査"));
// => "96ページ" "未調査"
```

```ts
// 数値のリテラル型も候補にできる
type ReadingFloor = 1 | 2 | 3;
// 候補に含まれない階は入れられない
const readingFloor: ReadingFloor = 4;
// エラー: Type '4' is not assignable to type 'ReadingFloor'.
```

数値のリテラル型 `1 | 2 | 3` も、並べた値だけを受け付けます。`number` と書いた場合と違い、4は含まれません。

数値も文字列と同じように、値そのものを型に書けます。次の例では1、2、3に「指定なし」も加え、比較で取り除きます。

```ts
// 閲覧階の候補と、階を指定しない場合を表す
type ReadingFloor = 1 | 2 | 3 | "指定なし";
// 指定がない場合だけ受付のある1階にする
function chosenFloor(floor: ReadingFloor): 1 | 2 | 3 {
  // この分岐で文字列の候補を取り除く
  if (floor === "指定なし") {
    return 1;
  }
  // 残りは1、2、3のいずれか
  return floor;
}
// 指定された階を表示する
console.log(chosenFloor(2));
// => 2
```

`if` で候補の一部を返したあとは、残った候補をそのまま返せます。

このあと、問10〜問13を解きます。

## 1-1-6 またはの右側で残った型を使う

> **|| の右側は左側が false のときだけ調べるため、左側の比較で残った型を使えます。**

展示の候補として、ページ数が未調査の本と、100ページ以下の本を選びます。2つの条件を続けて書きたい場面です。

`||` は「または」です。左が `true` なら右は調べず、全体が `true` になります。右を調べるのは左が `false` のときだけです。

`pages === "未調査"` が `false` なら、`pages` は数値です。そのため右側の `pages <= 100` では数値を比較できます。

```ts
// ページ数がまだ分からない場合も候補に含める
type PageCount = number | "未調査";
// 未調査か、100ページ以下かを順に調べる
const displayCandidate = (pages: PageCount): boolean => pages === "未調査" || pages <= 100;
// 右側を調べない場合と調べる場合を確かめる
console.log(displayCandidate("未調査"), displayCandidate(140));
// => true false
```

```ts
// 未調査という文字列を含むページ数
type PageCount = number | "未調査";
// 順序を逆にすると、最初の比較で文字列が残る
const displayCandidate = (pages: PageCount): boolean => pages <= 100 || pages === "未調査";
// エラー: Operator '<=' cannot be applied to types 'string | number' and 'number'.
```

型を確かめる比較を先に書きます。数値の比較を左へ移すと、その場所ではまだ文字列の候補が残っています。

このあと、問14〜問20・応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)
- [サバイバルTypeScript: リテラル型](https://typescriptbook.jp/reference/values-types-variables/literal-types)
- [サバイバルTypeScript: 型エイリアス](https://typescriptbook.jp/reference/values-types-variables/type-alias)

[知識問題](knowledge.md)で理解を確かめてから、この単元の課題の残りの問題に取り組みます。

