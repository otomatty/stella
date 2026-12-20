---
sourceRefs: [SRC-pg18-plan, SRC-pg18-index, SRC-pg18-order]
id: 6-1-2
title: 探し方の予定を読む
takeaway: "EXPLAINはデータベースが選んだ処理の計画を示します。"
introduces: [EXPLAIN]
requires: [CREATE INDEX]
header: "表を設計し、既存のデータを守る"
---

<!-- _class: lead -->
# 6-1-2 探し方の予定を読む

<!-- ノート: 今回は「探し方の予定を読む」です。 -->

---

# どこを見ますか

索引を作ったのに、計画に表全体を読む方法が出ました。失敗でしょうか。

<!-- ノート: 索引を作ったのに、計画に表全体を読む方法が出ました。失敗でしょうか。 -->

---

# 覚えること

EXPLAINはデータベースが選んだ処理の計画を示します。

<!-- ノート: EXPLAINはデータベースが選んだ処理の計画を示します。 -->

---

# 例を読みます

```sql
EXPLAIN
SELECT visit_id, used_on FROM visits
WHERE member_id = 7
ORDER BY used_on DESC;
```

Seq Scanは表を順に調べる方法、Index Scanは索引をたどる方法です。表が小さいと全体を読む方が選ばれることもあります。

<!-- ノート: Seq Scanは表を順に調べる方法、Index Scanは索引をたどる方法です。表が小さいと全体を読む方が選ばれることもあります。 -->

---

# 作業前後の確認

costは見積もりで、実測の秒数ではありません。EXPLAIN ANALYZEは文を実行します。ここでは検索だけの計画を読み、結果は通常の検索でも比較します。

<!-- ノート: costは見積もりで、実測の秒数ではありません。EXPLAIN ANALYZEは文を実行します。ここでは検索だけの計画を読み、結果は通常の検索でも比較します。 -->

---

<!-- _class: summary -->
# まとめ

EXPLAINはデータベースが選んだ処理の計画を示します。

<!-- ノート: EXPLAINはデータベースが選んだ処理の計画を示します。 -->
