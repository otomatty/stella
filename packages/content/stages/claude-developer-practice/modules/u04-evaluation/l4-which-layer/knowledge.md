---
title: 審査の失敗がどこで起きたか
sourceRefs: [SRC-claude-docs-stop-reasons-20261031, SRC-claude-docs-structured-outputs-20261031]
---
## 知識問題

### Q1. 経費の審査で、ある申請だけ利用者に「審査に失敗しました」と出ました。トレースは次のとおりです。最初に直すのはどこですか。
<!-- kind: single; skills: claude-structured-output; exam: D4.2 -->

```text
step1 規程の検索      → 3件を取得
step2 Claude の呼び出し → HTTP 200、stop_reason: end_turn
      出力: {"decision": "承認", "amount": "12,000円"}
step3 金額の検証      → 例外: amount を数値に変換できません
```

- A. 規程の検索件数を増やし、判断の根拠を厚くする
- B. 金額を数値型でスキーマに定め、受け取る側でも検証する
- C. HTTP 200 なので API は正常とみなし、同じ申請を再送する

<details>
<summary>解答</summary>

**B** — HTTP 200 で end_turn なので、通信も生成も最後まで終わっています。判断も読めていて、壊れたのは出力の形です。構造化出力（output_config.format）のスキーマで金額を数値と定め、受け取る側でも検証します。拒否や max_tokens で途中まででも形は崩れうるので、検証に通らない応答は失敗として扱います。 迷いやすいのは、同じ申請を再送する案です。出力の形が決まっていないままなので、再送しても同じ書式が返ることがあります。429 や 529 のような一時的なエラーなら、待って再送するのが合います。 基礎の復習は「どの層の失敗かを分ける」です。

</details>
