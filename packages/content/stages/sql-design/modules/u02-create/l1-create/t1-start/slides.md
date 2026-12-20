---
sourceRefs: [SRC-pg18-create, SRC-pg18-ddl, SRC-pg18-types]
id: 2-1-1
title: 値の形を型で決める
takeaway: "CREATE TABLEで表名を付け、列ごとに名前と型を決めます。"
introduces: [CREATE TABLE]
requires: [正規化]
header: "表を設計し、既存のデータを守る"
---

<!-- _class: lead -->
# 2-1-1 値の形を型で決める

<!-- ノート: 今回は「値の形を型で決める」です。 -->

---

# どこを見ますか

ロッカーの記録を作ります。棚の番号007は先頭の0が必要で、料金は1円単位です。

<!-- ノート: ロッカーの記録を作ります。棚の番号007は先頭の0が必要で、料金は1円単位です。 -->

---

# 覚えること

CREATE TABLEで表名を付け、列ごとに名前と型を決めます。

<!-- ノート: CREATE TABLEで表名を付け、列ごとに名前と型を決めます。 -->

---

# 例を読みます

```sql
CREATE TABLE lockers (
  code text PRIMARY KEY,
  fee integer,
  opened_on date
);
```

text は文字列、integer は整数、date は日付です。型に続けて PRIMARY KEY と書くと、その列を主キーにできます。

<!-- ノート: text は文字列、integer は整数、date は日付です。型に続けて PRIMARY KEY と書くと、その列を主キーにできます。 -->

---

# 作業前後の確認

時点が必要な入場時刻には日付だけでは足りません。時間帯の情報を考慮する時点には timestamptz を使えます。

<!-- ノート: 時点が必要な入場時刻には日付だけでは足りません。時間帯の情報を考慮する時点には timestamptz を使えます。 -->

---

<!-- _class: summary -->
# まとめ

CREATE TABLEで表名を付け、列ごとに名前と型を決めます。

<!-- ノート: CREATE TABLEで表名を付け、列ごとに名前と型を決めます。 -->
