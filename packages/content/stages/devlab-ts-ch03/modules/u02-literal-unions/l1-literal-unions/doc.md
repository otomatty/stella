---
sourceRefs: [SRC-typescriptbook-values-types-variables-literal-types, SRC-typescriptbook-values-types-variables-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
---

# レッスン2-1 候補を型にする

## このレッスンの目標

- [ ] 候補が決まった引数と戻り値の型を書ける
- [ ] 入力文字列を候補と比べ、一致しない場合も戻り値で表せる

## 2-1-1 決まった文字列だけを受け取る

> **リテラル型のユニオンを引数に使うと、候補にある文字列だけを受け取れます。**

図書室の棚は、絵本・図鑑・小説の3種類です。棚の案内に、登録されていない呼び名を渡さないようにします。

`type Shelf = "絵本" | "図鑑" | "小説";` と書くと、棚の候補を1つの名前で表せます。引数を `Shelf` にすれば、関数を呼ぶ時点で候補を確認できます。

`string` はどんな文字列でも含むので、候補を限定したい引数には広すぎます。型の候補と図書室で使う棚の呼び名をそろえます。

```ts
// 登録している棚の呼び名を並べる
type Shelf = "絵本" | "図鑑" | "小説";
// 候補の棚だけで案内を作る
const shelfSign = (shelf: Shelf): string => `${shelf}はこちら`;
// 候補にある棚を渡す
console.log(shelfSign("図鑑"));
// => "図鑑はこちら"
```

```ts
// 登録している棚の型
type Shelf = "絵本" | "図鑑" | "小説";
// 型の候補から案内を作る
const shelfSign = (shelf: Shelf): string => `${shelf}はこちら`;
// 候補にない呼び名を渡す
console.log(shelfSign("雑誌"));
// エラー: Argument of type '"雑誌"' is not assignable to parameter of type 'Shelf'.
```

文字列であっても、`Shelf` に挙げていない値は渡せません。文字列全体と、候補だけの型を区別します。

## 2-1-2 候補の中から返す

> **戻り値に候補の型を書くと、各分岐で返す値もその候補に限られます。**

受付で受け取った本を、図鑑か小説の棚へ案内します。案内先を返す関数にも、登録済みの棚だけを返してほしい場面です。

引数に使った `Shelf` は戻り値にも使えます。`if` の各分岐で `Shelf` の候補を返します。戻り値の型に候補が3つあっても、1つの関数がすべての候補を使う必要はありません。どの経路でも候補のどれかを返せれば通ります。

```ts
// 案内先として使える棚の型
type Shelf = "絵本" | "図鑑" | "小説";
// 図鑑かどうかで棚を決める
function destinationShelf(illustrated: boolean): Shelf {
  // 図鑑のときは図鑑の棚を返す
  if (illustrated) {
    return "図鑑";
  }
  // それ以外は小説の棚を返す
  return "小説";
}
// 図鑑の案内先を表示する
console.log(destinationShelf(true));
// => "図鑑"
```

```ts
// 案内先を候補に限る
type Shelf = "絵本" | "図鑑" | "小説";
// 戻り値もShelfとして検査される
function destinationShelf(): Shelf {
  // 候補にない棚は返せない
  return "資料";
  // エラー: Type '"資料"' is not assignable to type 'Shelf'.
}
```

返す文字列を `Shelf` の候補にそろえます。呼び出す側は、戻り値も決まった候補だと分かった上で使えます。

このあと、問1を解きます。

## 2-1-3 文字列を候補に絞り込む

> **文字列を候補と比べると、一致した値を候補の型として返せます。**

棚を入力する欄には、利用者が自由に文字を入れられます。入力が棚の候補に合っているかを調べてから使います。

入力は `string` で受け取り、候補と `===` で比べます。比較を `||` でつなぐと、どれかに一致する場合をまとめられます。一致した側では、値の型も棚の候補に絞られます。

一致しない入力は `undefined` で返します。戻り値を `Shelf | undefined` と書けば、呼び出す側にも候補が見つからない場合を伝えられます。

```ts
// 棚の候補を定義する
type Shelf = "絵本" | "図鑑" | "小説";
// 候補に一致した文字列だけを返す
function readShelf(text: string): Shelf | undefined {
  // いずれかと一致すれば、ここではShelfとして扱える
  if (text === "絵本" || text === "図鑑" || text === "小説") {
    return text;
  }
  // 候補以外の入力には棚を返さない
  return undefined;
}
// 候補にある入力と、ない入力を確かめる
console.log(readShelf("図鑑"), readShelf("雑誌"));
// => "図鑑" undefined
```

```ts
// 棚の候補を定義する
type Shelf = "絵本" | "図鑑" | "小説";
// 入力を調べずに候補の型として返そうとする
function readShelf(text: string): Shelf | undefined {
  // stringには棚以外の文字列も含まれる
  return text;
  // エラー: Type 'string' is not assignable to type 'Shelf | undefined'.
}
```

戻り値の型を書くだけでは、入力の内容は検査されません。`===` で実際の値を調べる処理が必要です。

前後の空白や英字の大小をそろえる場合は、整えた変数を比較し、その同じ変数を返します。

```ts
// 棚に印刷する分類コードの候補
type ShelfCode = "picture" | "novel";
// 空白と英字の大小を整えてから候補と照合する
function readShelfCode(text: string): ShelfCode | undefined {
  // 照合に使う文字列を用意する
  const cleaned = text.trim().toLowerCase();
  // 調べた変数そのものを返す
  if (cleaned === "picture" || cleaned === "novel") {
    return cleaned;
  }
  // 候補がなければundefinedを返す
  return undefined;
}
// 入力の空白と大文字を含めて確かめる
console.log(readShelfCode(" NOVEL "));
// => "novel"
```

`cleaned` を比較しても、元の `text` の内容や型は変わりません。`return text` に戻すと、整える前の入力を返してしまいます。

このあと、問2〜問20・応用問題を解きます。

## もっと知りたい人へ

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: リテラル型](https://typescriptbook.jp/reference/values-types-variables/literal-types)
- [サバイバルTypeScript: ユニオン型](https://typescriptbook.jp/reference/values-types-variables/union)
- [サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)

[知識問題](knowledge.md)で理解を確かめてから、この単元の課題の残りの問題に取り組みます。

