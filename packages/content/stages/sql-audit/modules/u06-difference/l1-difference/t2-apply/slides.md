---
sourceRefs: [SRC-pg18-cte, SRC-pg18-group, SRC-pg18-sets, SRC-pg18-from, SRC-pg18-aggs]
id: 6-1-2
title: 二つの経路で金額を確かめる
takeaway: "注文単位の金額と明細の積み上げを番号ごとに照合してから、合計を比べます。"
introduces: [修正後の再検算]
requires: [基準日の確認, 報告の仕様, 集計の切り分け, 結合の前後比較, サブクエリ, EXISTSとNOT EXISTS, 共通テーブル式, 結合前の集計, UNION ALL, EXCEPTとEXCEPT ALL, 差額の内訳]
header: "依頼を読み、既存の集計を直す"
---

<!-- _class: lead -->
# 6-1-2 二つの経路で金額を確かめる

<!-- ノート: 今回は「二つの経路で金額を確かめる」です。 -->

---

# どこを見ますか

伝票の重量と箱の重量の合計は一致するはずです。まず伝票側に余った組を見ます。

<!-- ノート: 伝票の重量と箱の重量の合計は一致するはずです。まず伝票側に余った組を見ます。 -->

---

# 覚えること

注文単位の金額と明細の積み上げを番号ごとに照合してから、合計を比べます。

<!-- ノート: 注文単位の金額と明細の積み上げを番号ごとに照合してから、合計を比べます。 -->

---

# 例を読みます

```sql
SELECT slip_id, grams FROM slips
EXCEPT ALL
SELECT slip_id, SUM(grams) FROM boxes
GROUP BY slip_id;
```

番号と重量がそろって一致すれば、その組は差に出ません。逆向きにも差がないかを確かめます。

<!-- ノート: 番号と重量がそろって一致すれば、その組は差に出ません。逆向きにも差がないかを確かめます。 -->

---

# 結果を見比べます

```sql
WITH s AS (SELECT SUM(grams) AS total FROM slips),
     b AS (SELECT SUM(grams) AS total FROM boxes)
SELECT s.total AS slip_total, b.total AS box_total
FROM s CROSS JOIN b;
```

WITHの途中結果は、カンマで区切って二つ書けます。CROSS JOINは左右の行をすべて組み合わせるので、1行同士なら結果も1行です。総重量が同じでも、伝票ごとの不足と超過が打ち消し合うことがあります。

<!-- ノート: WITHの途中結果は、カンマで区切って二つ書けます。CROSS JOINは左右の行をすべて組み合わせるので、1行同士なら結果も1行です。総重量が同じでも、伝票ごとの不足と超過が打ち消し合うことがあります。 -->

---

<!-- _class: summary -->
# まとめ

注文単位の金額と明細の積み上げを番号ごとに照合してから、合計を比べます。

<!-- ノート: 注文単位の金額と明細の積み上げを番号ごとに照合してから、合計を比べます。 -->
