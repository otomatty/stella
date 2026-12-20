---
sourceRefs: [SRC-pg18-constraints, SRC-pg18-ddl, SRC-pg18-comparison]
id: 3-1-2
title: 範囲と未入力を別に防ぐ
takeaway: "CHECKで値の条件を決め、未入力も拒むにはNOT NULLを合わせて指定します。"
introduces: [CHECKとNOT NULL]
requires: [REFERENCESとUNIQUE]
header: "表を設計し、既存のデータを守る"
---

<!-- _class: lead -->
# 3-1-2 範囲と未入力を別に防ぐ

<!-- ノート: 今回は「範囲と未入力を別に防ぐ」です。 -->

---

# どこを見ますか

数量は1以上で、まだ分からない状態では登録させない決まりです。

<!-- ノート: 数量は1以上で、まだ分からない状態では登録させない決まりです。 -->

---

# 覚えること

CHECKで値の条件を決め、未入力も拒むにはNOT NULLを合わせて指定します。

<!-- ノート: CHECKで値の条件を決め、未入力も拒むにはNOT NULLを合わせて指定します。 -->

---

# 例を読みます

```sql
CREATE TABLE packs (
  id integer PRIMARY KEY,
  qty integer NOT NULL CHECK (qty >= 1)
);
```

1は登録でき、0や負数は条件違反です。NULLは必須条件で拒否されます。

<!-- ノート: 1は登録でき、0や負数は条件違反です。NULLは必須条件で拒否されます。 -->

---

# 作業前後の確認

CHECKは判定が偽の行を拒みます。未入力と1の比較は真偽が不明なので、CHECKだけでは抜けてしまいます。

<!-- ノート: CHECKは判定が偽の行を拒みます。未入力と1の比較は真偽が不明なので、CHECKだけでは抜けてしまいます。 -->

---

<!-- _class: summary -->
# まとめ

CHECKで値の条件を決め、未入力も拒むにはNOT NULLを合わせて指定します。

<!-- ノート: CHECKで値の条件を決め、未入力も拒むにはNOT NULLを合わせて指定します。 -->
