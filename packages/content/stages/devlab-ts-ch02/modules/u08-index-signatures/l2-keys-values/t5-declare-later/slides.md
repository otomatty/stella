---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-how-to-loop-an-object, SRC-typescriptbook-values-types-variables-object-properties-of-objects, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-values-types-variables-let-and-const, SRC-typescriptbook-tsconfig-strictnullchecks, SRC-typescriptbook-values-types-variables-number, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-negative-infinity-20261203]
id: 8-2-5
title: あとで入れる変数に型を書く
takeaway: "あとで値を入れる変数は、let に型を書いて先に用意します。"
introduces: []
requires: ["Object.entries", "分割代入"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-5 あとで入れる変数に型を書く

<!-- ノート: 町の図書室で、在庫がいちばん少ない題名を探します。 -->

---

# 調べ終わるまで題名は決まらない

```ts
// 題名ごとの在庫を用意する
const stock: { [title: string]: number } = { 海の図鑑: 2, 星の地図: 0, 森の手紙: 5 };
```

冊数を比べながら、少ないほうの題名を覚えておきます。
在庫が空なら、題名は一つも見つかりません。

<!-- ノート: 最初に海の図鑑を見て、次に星の地図を見ると、覚えておく題名が変わります。まだ一つも見ていないときや、在庫が空のときの値も考える必要があります。 -->

---

# 覚えること

あとで値を入れる変数は、let に型を書いて先に用意します。

<!-- ノート: let fewest の後ろに string と undefined のユニオン型を書き、初期値は書きません。最初の値は undefined です。あとから題名の文字列を入れられます。 -->

---

# 型を決めて、あとから題名を入れる

```ts
// 題名が決まるまで undefined の変数を用意する
let fewest: string | undefined;
// 値を入れる前の状態を表示する
console.log(fewest);
// => undefined
// 見つけた題名を入れる
fewest = "星の地図";
// 値を入れたあとの題名を表示する
console.log(fewest);
// => "星の地図"
```

<!-- ノート: 宣言した直後は undefined と表示されます。そのあと星の地図を代入すると、次の表示は星の地図になります。在庫を比べて題名を選ぶ関数全体は、まとめで確認できます。 -->

---

# 題名を入れないまま終わる場合もある

`string` だけを型にすると、値を入れる前には使えません。
次のコメントの 2 行は、型のエラーになる例です。

```ts
// undefined を型に含めず、初期値も書かずに用意する例
// let fewest: string;
// 値を入れる前に表示しようとする例
// console.log(fewest);
// エラー: Variable 'fewest' is used before being assigned.
// 値を入れない場合も表せる型で用意する
let fewest: string | undefined;
// 値を入れる前の状態を表示する
console.log(fewest);
// => undefined
```

参考資料は[サバイバルTypeScript: オブジェクトをループする方法](https://typescriptbook.jp/reference/values-types-variables/object/how-to-loop-an-object)です。説明とコード例は教材用に作成しています。

<!-- ノート: 値を入れない場合もある変数には、undefined も型に含めます。コメントの 2 行を試すときは、下の 2 行と置き換えます。string だけでは、代入前に表示しようとすると型のエラーになります。 -->

---

<!-- _class: summary -->
# まとめ

あとで値を入れる変数は、let に型を書いて先に用意します。

<!-- ノート: あとで値を入れる変数は、let に型を書いて先に用意します。 -->
