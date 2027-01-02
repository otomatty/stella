---
sourceRefs: [SRC-pg18-aggs, SRC-pg18-cast, SRC-pg18-from, SRC-pg18-group]
id: 6-1-2
title: 同じ表から三つの数を出す
takeaway: "注文の番号、明細の行、数量を区別すると、三つの異なる数を報告できます。"
introduces: [注文数と明細数]
requires: [結合直後の行数]
header: "複数の表を結び、数字を確かめる"
---

<!-- _class: lead -->
# 6-1-2 同じ表から三つの数を出す

<!-- ノート: 今回は「同じ表から三つの数を出す」です。 -->

---

# どこを見ますか

注文8の2行の数量が2と1、注文9の1行は4です。注文は何件で、何点売れましたか。

<!-- ノート: 注文8の2行の数量が2と1、注文9の1行は4です。注文は何件で、何点売れましたか。 -->

---

# 覚えること

注文の番号、明細の行、数量を区別すると、三つの異なる数を報告できます。

<!-- ノート: 注文の番号、明細の行、数量を区別すると、三つの異なる数を報告できます。 -->

---

# 例を読みます

```sql
SELECT COUNT(DISTINCT order_id) AS orders,
       COUNT(*) AS line_count,
       SUM(qty) AS units
FROM lines;
```

2注文、3明細、7点です。明細を1点ずつに書き換えると明細数だけが増え、注文数と点数は同じです。

<!-- ノート: 2注文、3明細、7点です。明細を1点ずつに書き換えると明細数だけが増え、注文数と点数は同じです。 -->

---

# 結果を見比べます

```sql
SELECT c.customer_id, COUNT(l.line_no) AS line_count
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
LEFT JOIN lines l ON l.order_id = o.order_id
GROUP BY c.customer_id;
```

全顧客を残すには、二つ目の結合もLEFT JOINにします。JOINにすると、注文のない顧客が消えます。空欄の行を数えないように、右側の明細番号を数えてください。

<!-- ノート: 全顧客を残すには、二つ目の結合もLEFT JOINにします。JOINにすると、注文のない顧客が消えます。空欄の行を数えないように、右側の明細番号を数えてください。 -->

---

<!-- _class: summary -->
# まとめ

注文の番号、明細の行、数量を区別すると、三つの異なる数を報告できます。

<!-- ノート: 注文の番号、明細の行、数量を区別すると、三つの異なる数を報告できます。 -->
