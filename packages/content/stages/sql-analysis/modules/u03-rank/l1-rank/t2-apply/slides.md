---
sourceRefs: [SRC-pg18-ranks, SRC-pg18-window]
id: 3-1-2
title: 同点を同じ順位にする
takeaway: "同点の後で順位を飛ばすならRANK、飛ばさないならDENSE_RANKを使います。"
introduces: [RANKとDENSE_RANK]
requires: [ROW_NUMBERとOVER]
header: "期間と順位を分析する"
---

<!-- _class: lead -->
# 3-1-2 同点を同じ順位にする

<!-- ノート: 今回は「同点を同じ順位にする」です。 -->

---

# どこを見ますか

得点が90、90、70の3人です。2位までに何人含めるかを決めます。

<!-- ノート: 得点が90、90、70の3人です。2位までに何人含めるかを決めます。 -->

---

# 覚えること

同点の後で順位を飛ばすならRANK、飛ばさないならDENSE_RANKを使います。

<!-- ノート: 同点の後で順位を飛ばすならRANK、飛ばさないならDENSE_RANKを使います。 -->

---

# 例を読みます

```sql
SELECT exam_id, score,
  RANK() OVER (ORDER BY score DESC) AS place,
  DENSE_RANK() OVER (ORDER BY score DESC) AS band
FROM exams;
```

place は1、1、3で、2位までなら2人です。band は1、1、2で、上位2種類の点数なら3人です。

<!-- ノート: place は1、1、3で、2位までなら2人です。band は1、1、2で、上位2種類の点数なら3人です。 -->

---

# 結果を見比べます

同点に同じ順位を付けるときは、計算用の並べ替えに一意の受験番号を足しません。表示順には使えます。

<!-- ノート: 同点に同じ順位を付けるときは、計算用の並べ替えに一意の受験番号を足しません。表示順には使えます。 -->

---

<!-- _class: summary -->
# まとめ

同点の後で順位を飛ばすならRANK、飛ばさないならDENSE_RANKを使います。

<!-- ノート: 同点の後で順位を飛ばすならRANK、飛ばさないならDENSE_RANKを使います。 -->
