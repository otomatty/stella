---
title: 思考の予算を移す
sourceRefs: [SRC-claude-docs-opus-5-5-migration-20261126, SRC-claude-docs-effort-20261031]
---
## 知識問題

### Q1. 旧世代のモデルで、thinking に固定の予算（budget_tokens）を指定して動かしています。最新世代のモデルへ切り替えたところ、検証環境で同じリクエストが HTTP 400 になりました。切り替えをどう進めますか。
<!-- kind: single; skills: claude-model-selection; exam: D5.1 -->

- A. budget_tokens の値を小さくし、エラーが消える値を探す
- B. 予算の指定を外し、adaptive と effort で深さを決めて比べる
- C. 400 は一時的なエラーとみなし、自動の再試行に任せる

<details>
<summary>解答</summary>

**B** — 最新世代のモデルでは、思考の深さを固定の予算ではなく adaptive thinking と effort で制御します。予算を指定したリクエストは受け付けられません。予算の指定を外し、thinking の type を adaptive にして、effort で深さを決めます。effort の値ごとに、現行モデルと同じ評価で品質・速度・費用を比べてから切り替えます。 迷いやすいのは、予算の値を小さくする案です。値の大きさではなく指定そのものが受け付けられないので、エラーは消えません。予算の指定を受け付ける旧世代のモデルを使い続ける間は、値の調整にも意味があります。 基礎の復習は「替える前に同じ評価を回す」です。

</details>
