---
sourceRefs: [SRC-typescriptbook-statements-switch, SRC-mdn-js-switch-20261130, SRC-mdn-js-return-20261119]
id: 2-1-1
title: どの候補にも合わない値を扱う
takeaway: "閲覧室コードを switch で調べ、どの候補にも一致しないときは default の案内を返します。"
introduces: [switch, default]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-1 どの候補にも合わない値を扱う

<!-- ノート: 町の図書室で、受付端末に入力された閲覧室コードから、行き先を案内します。 -->

---

# 登録されていない番号も入力できる

閲覧室コードは、児童室が 21、資料室が 34 です。
端末で 99 が入力されたときは、どんな案内を出せばよいでしょうか。

<!-- ノート: 端末が受け取る型は number なので、登録済みの 21 と 34 以外も入力されます。 -->

---

# 覚えること

閲覧室コードを switch で調べ、どの候補にも一致しないときは default の案内を返します。

<!-- ノート: switch は、かっこの中の値に一致する候補を選ぶ文です。default は、一致する候補がないときの行き先です。 -->

---

# 登録済みの番号とそれ以外を分ける

```ts
function roomGuide(roomCode: number): string {
  switch (roomCode) {
    case 21:
      return "児童室";
    case 34:
      return "資料室";
    default:
      return "番号を確認"; // 候補にない値を案内する
  }
}
console.log(roomGuide(21)); // => 児童室
console.log(roomGuide(34)); // => 資料室
console.log(roomGuide(99)); // => 番号を確認
```

<!-- ノート: switch は 21 と 34 を順に調べます。34 ならその行の次に進み、資料室を返して関数を終えます。99 は両方とも一致しないので、default に進みます。 -->

---

# 一致する候補があるか確かめる

| 呼び出し | 実行が始まる位置 | 戻り値 |
| --- | --- | --- |
| `roomGuide(21)` | `case 21:` の直後 | 児童室 |
| `roomGuide(34)` | `case 34:` の直後 | 資料室 |
| `roomGuide(99)` | `default:` の直後 | 番号を確認 |

候補との比較は `===` と同じです。

参考資料は[サバイバルTypeScriptの「switch文」](https://typescriptbook.jp/reference/statements/switch)です。説明とコード例は教材用に作成しています。

<!-- ノート: 比較は厳密なので、値と型が同じかを確かめます。default を最後に書くと、登録済みの候補と残りの入力の扱いを上から確認できます。 -->

---

<!-- _class: summary -->
# まとめ

閲覧室コードを switch で調べ、どの候補にも一致しないときは default の案内を返します。

<!-- ノート: 閲覧室コードを switch で調べ、どの候補にも一致しないときは default の案内を返します。 -->
