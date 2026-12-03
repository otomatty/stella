---
sourceRefs: [SRC-claude-docs-files-20261031, SRC-claude-docs-vision-20261031, SRC-claude-docs-pdf-20261031]
---
## 知識問題

### Q1. 同じ就業規則の PDF について、何度も質問を受け付けます。適切な渡し方はどれですか？
<!-- kind: single; skills: claude-files-and-media; topic: t1-files-api -->

- A. Files API に一度上げ、file_id で指す
- B. 質問のたびに、PDF を base64 にして送る
- C. PDF の文字を人が書き起こして送る

<details>
<summary>解答</summary>

**A** — 何度も使うファイルは Files API に上げ、file_id で指します。

</details>

### Q2. 利用者の画面から送られてきた file_id を、そのままリクエストに使います。
<!-- kind: boolean; skills: claude-files-and-media; topic: t1-files-api -->

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**B** — 上げたファイルは同じワークスペースのキーならどれからでも読めるので、ほかの利用者のファイルを読ませてしまうおそれがあります。対応はアプリで持ちます。

</details>

### Q3. ネット書店の仕入れ担当者は、入荷案内の PDF と現物写真を同じ依頼で照合しています。アプリのプレビューでは両方開けますが、API はリクエストを受理しませんでした。送信した `content` では、先頭のブロックを写真と同じ型で組み立てています。二つの資料をどちらもその形式に合う型で渡す変更はどれですか。
<!-- kind: single; skills: claude-files-and-media; topic: t2-images-and-pdf; exam: D2.1 -->

```text
content[0]: type="image", source.type="base64", source.media_type="application/pdf"（入荷案内）
content[1]: type="image", source.type="base64", source.media_type="image/png"（現物写真）
```

- A. 入荷案内を document に変更し、現物写真は image のまま送る
- B. 入荷案内と現物写真を、どちらも document に変更して送る
- C. 両方を image のまま送り、text で入荷案内が PDF だと補足する
- D. 両方の type を変えず、入荷案内と現物写真を別々の依頼で送る

<details>
<summary>解答</summary>

**A** — PDF を渡すブロックは `document`、画像を渡すブロックは `image` です。この記録では入荷案内のブロックだけが形式と合っていないため、先頭の型を変更します。

- 「どちらも document に変更」: 入荷案内の型はこれで合います。PNG の現物写真まで `document` に変えると、写真の型が形式に合わなくなります。
- 「text で入荷案内が PDF だと補足」: 資料の意味や役割を説明するときには役立ちます。別のブロックに説明を書いても、PDF 本体を入れたブロックの `type` は変わりません。
- 「入荷案内と現物写真を別々の依頼で送る」: 一つずつ送る方法は、どちらの資料で失敗するかを調べるのに役立ちます。依頼を分けても、入荷案内のブロックは `image` のままなので PDF の形式に合いません。

D2.1 Messages APIの仕組み ／ 復習: 2-6-2「画像と PDF を渡す」

</details>

### Q4. ネット書店は、表紙写真を Messages API に送り、画像の内容を確認する機能を試しています。担当者は二つの入口を残し、すでに用意できている画像を新たに公開したり登録したりせずに送る方針です。それぞれの入口で今使えるデータは次の記録のとおりです。このまま画像の中身を渡せる組み立てを2つ選んでください。
<!-- kind: multiple; skills: claude-files-and-media; topic: t2-images-and-pdf; exam: D2.1 -->

```text
商品ページ: 公開 URL= https://catalog.example/cover-17.png
店員画面: 非公開の PNG データ、ファイル名=cover-24.png、登録済み file_id なし
```

- A. 商品ページでは、公開 URL を image ブロックの参照先に指定する
- B. 店員画面では、PNG のデータを base64 にして image ブロックに入れる
- C. 店員画面では、cover-24.png を text に入れて画像本体の代わりに送る
- D. 店員画面では、同じ書名の登録済み画像を探して file_id を指定する

<details>
<summary>解答</summary>

**A, B** — 公開済みの画像は URL を参照する形で渡せます。非公開の PNG は手元に中身があるので、base64 にしてリクエストに含めれば、公開も別途の登録もせずに渡せます。

- 「cover-24.png を text に入れて」: 画面の利用者に資料の名前を伝えるときは、ファイル名だけでも役立ちます。API にその名前を送るだけでは PNG の中身が届きません。
- 「同じ書名の登録済み画像を探して」: Files API に対象の画像を登録済みなら、その `file_id` を再利用できます。記録上、今回の PNG には対応する ID がなく、同じ書名で探しても今回の画像を渡せるとは限りません。

D2.1 Messages APIの仕組み ／ 復習: 2-6-2「画像と PDF を渡す」

</details>
