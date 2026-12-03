---
title: 固定した思考予算から移行する
sourceRefs: [SRC-claude-docs-opus-5-5-migration-20261126, SRC-claude-docs-effort-set-20261031, SRC-claude-docs-thinking-20261031]
---

## 知識問題

### Q1. 整備チームは、点検記録から矛盾する記述を見つける処理を Claude Opus 4.6 で動かしています。検証環境でモデル ID を Claude Opus 5.5 に替えたところ、次のリクエストで HTTP 400 が返りました。矛盾を探す深さは引き続き調整したく、応答全体の上限は他システムとの連携上8,192トークンに据え置きます。移行先で推論量を調整するために、どの設定変更を最初に試しますか。
<!-- kind: single; skills: claude-model-selection, claude-messages-request; exam: D5.1 -->

```text
model: "claude-opus-5-5"
max_tokens: 8192
thinking: { type: "enabled", budget_tokens: 4096 }
HTTP 400: thinking.type.enabled is not supported for this model.
```

- A. thinking の type を enabled のままにし、budget_tokens を2,048に下げて試す
- B. thinking を adaptive に替えて予算指定を外し、output_config.effort の候補を比べる
- C. thinking と max_tokens をそのままにし、同じリクエストを時間を空けて再試行する
- D. thinking の予算指定を外して type を disabled にし、本文の指示で推論の深さを調整する

<details>
<summary>解答</summary>

**B** — Claude Opus 5.5 では固定予算を使う enabled が拒否され、adaptive thinking で考える深さを effort で調整します。max_tokens は思考と本文を含む出力全体の上限として維持し、同じ点検記録で矛盾の検出率と使用量を比べて effort を選びます。

- 「budget_tokens を2,048に下げて」: 固定予算を受け付けるモデルなら、値を下げることで思考の量を抑えられます。今回の400は値が大きすぎるという報告ではなく、enabled 自体が未対応なので、予算だけ小さくしても拒否されます。
- 「時間を空けて再試行する」: 一時的に処理が混み合って失敗した場合は、待ってから同じ依頼を送る手段があります。今回は設定の検証で拒否されているので、時間を空けても未対応の設定は通りません。
- 「type を disabled にし」: 固定予算を外せるうえ、モデルへの指示で考え方を誘導する方法はあります。Claude Opus 5.5 では adaptive thinking が常に有効で、disabled を指定した時点でリクエストが拒否されます。

D5.1 生成の仕組みとモデルのオプション ／ 復習: 8-1-2「かける量を決める」・8-4-2「考える過程も出力に数える」

</details>
