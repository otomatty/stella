---
sourceRefs: [SRC-pg18-time, SRC-pg18-group]
id: 1-1-2
title: 月初にそろえる
takeaway: "PostgreSQLのdate_truncで月の初めにそろえると、年月をまとめて扱えます。"
introduces: [date_trunc]
requires: [AT TIME ZONE]
header: "期間と順位を分析する"
---

<!-- _class: lead -->
# 1-1-2 月初にそろえる

<!-- ノート: 今回は「月初にそろえる」です。 -->

---

# どこを見ますか

昨年4月と今年4月の受付を分けて数えます。

<!-- ノート: 昨年4月と今年4月の受付を分けて数えます。 -->

---

# 覚えること

PostgreSQLのdate_truncで月の初めにそろえると、年月をまとめて扱えます。

<!-- ノート: PostgreSQLのdate_truncで月の初めにそろえると、年月をまとめて扱えます。 -->

---

# 例を読みます

```sql
SELECT date_trunc('month',
  seen_at AT TIME ZONE 'Asia/Tokyo')::date AS month,
  COUNT(*) AS n
FROM entries GROUP BY month ORDER BY month;
```

4月2日と4月30日はどちらも同じ年の4月1日になります。5月1日は別のグループです。

<!-- ノート: 4月2日と4月30日はどちらも同じ年の4月1日になります。5月1日は別のグループです。 -->

---

# 結果を見比べます

月番号の4だけでまとめると異なる年の4月が一緒になります。日付で持つと年をまたいでも順に並べられます。

<!-- ノート: 月番号の4だけでまとめると異なる年の4月が一緒になります。日付で持つと年をまたいでも順に並べられます。 -->

---

<!-- _class: summary -->
# まとめ

PostgreSQLのdate_truncで月の初めにそろえると、年月をまとめて扱えます。

<!-- ノート: PostgreSQLのdate_truncで月の初めにそろえると、年月をまとめて扱えます。 -->
