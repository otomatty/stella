---
sourceRefs: [SRC-mdn-js-closures-20261205, SRC-typescriptbook-functions-function-type-declaration, SRC-typescriptbook-values-types-variables-string]
id: 8-1-2
title: 返す関数で外側の引数を使う
takeaway: "返した関数から外側の引数を参照すれば、あとで呼ぶときにもその引数を使えます。"
introduces: [クロージャ]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-1-2 返す関数で外側の引数を使う

<!-- ノート: 町の図書室では、同じ棚番号でも棟ごとに違う棚札を印刷します。 -->

---

# 棟ごとに棚札を印刷する

西棟の端末には、どの棚札にも「西」を付けます。
棚番号を入れるたびに、棟を選び直す手間を省きたい場面です。

<!-- ノート: 棟は端末を開くときに決まり、番号は印刷するたびに変わります。 -->

---

# 覚えること

返した関数から外側の引数を参照すれば、あとで呼ぶときにもその引数を使えます。

関数と、その関数が作られた場所の変数への参照を合わせて、クロージャと呼びます。

<!-- ノート: 外側の関数が終わったあとも、返した関数から、作ったときの引数を参照できます。 -->

---

# 棟を先に渡して棚札の関数を作る

```ts
function makeShelfStamp(wing: string): (shelfNo: number) => string {
  return (shelfNo) => `${wing}-${shelfNo}`; // 外側の wing を読む
}
const west = makeShelfStamp("西");
console.log(west(3)); // => 西-3
console.log(west(8)); // => 西-8
```

<!-- ノート: makeShelfStamp を呼ぶと、wing に西が入ります。返す関数の中で、外側の wing と、あとで受け取る shelfNo を一緒に使います。 -->

---

# 値を渡す時点を確かめる

| 呼び出し | その場で渡す値 | 戻り値 |
| --- | --- | --- |
| `makeShelfStamp("西")` | 西 | 西棟用の関数 |
| `west(3)` | 3 | 西-3 |
| `west(8)` | 8 | 西-8 |

参考資料は[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)、[サバイバルTypeScript「関数の型宣言」](https://typescriptbook.jp/reference/functions/function-type-declaration)です。説明とコード例は教材用に作成しています。

<!-- ノート: west には、番号だけを渡します。棟を表す wing は、west が作られた場所にある引数です。 -->

---

<!-- _class: summary -->
# まとめ

返した関数から外側の引数を参照すれば、あとで呼ぶときにもその引数を使えます。

<!-- ノート: 返した関数から外側の引数を参照すれば、あとで呼ぶときにもその引数を使えます。 -->
