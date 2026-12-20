---
sourceRefs: [SRC-pg18-returning, SRC-pg18-update, SRC-pg18-isolation]
id: 3-1-2
title: 変えた行を受け取る
takeaway: "PostgreSQLのRETURNINGで、実際に変更した行の列を受け取れます。"
introduces: [RETURNINGと再実行]
requires: [UPDATEとSET]
header: "データを安全に変更する"
---

<!-- _class: lead -->
# 3-1-2 変えた行を受け取る

<!-- ノート: 今回は「変えた行を受け取る」です。 -->

---

# どこを見ますか

同じ返却依頼がもう一度届いたら、すでに終わった処理を繰り返さずに済むでしょうか。

<!-- ノート: 同じ返却依頼がもう一度届いたら、すでに終わった処理を繰り返さずに済むでしょうか。 -->

---

# 覚えること

PostgreSQLのRETURNINGで、実際に変更した行の列を受け取れます。

<!-- ノート: PostgreSQLのRETURNINGで、実際に変更した行の列を受け取れます。 -->

---

# 例を読みます

```sql
UPDATE loans SET state = '返却済み'
WHERE loan_id = 71 AND state = '貸出中'
RETURNING loan_id, state;
```

1回目は71と返却済みを返します。2回目は元の状態が違うため0行です。対象なしの理由は別の検索でも確認します。

<!-- ノート: 1回目は71と返却済みを返します。2回目は元の状態が違うため0行です。対象なしの理由は別の検索でも確認します。 -->

---

# 作業前後の確認

番号だけで更新すると、同じ値を書いても変更行として返る場合があります。変更件数が期待どおりかも確かめます。

<!-- ノート: 番号だけで更新すると、同じ値を書いても変更行として返る場合があります。変更件数が期待どおりかも確かめます。 -->

---

<!-- _class: summary -->
# まとめ

PostgreSQLのRETURNINGで、実際に変更した行の列を受け取れます。

<!-- ノート: PostgreSQLのRETURNINGで、実際に変更した行の列を受け取れます。 -->
