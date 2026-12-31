---
sourceRefs: [SRC-pg18-cte, SRC-pg18-returning, SRC-pg18-insert]
id: 5-1-1
title: 変更行を次の登録に渡す
takeaway: "PostgreSQLではWITH内の変更が返した行を、そのまま別の表に登録できます。"
introduces: [変更を含むWITH]
requires: [DELETEと参照先]
header: "データを安全に変更する"
---

<!-- _class: lead -->
# 5-1-1 変更行を次の登録に渡す

<!-- ノート: 今回は「変更行を次の登録に渡す」です。 -->

---

# どこを見ますか

返却があったときだけ返却記録を残します。二重連絡で履歴を増やさないための条件は何ですか。

<!-- ノート: 返却があったときだけ返却記録を残します。二重連絡で履歴を増やさないための条件は何ですか。 -->

---

# 覚えること

PostgreSQLではWITH内の変更が返した行を、そのまま別の表に登録できます。

<!-- ノート: PostgreSQLではWITH内の変更が返した行を、そのまま別の表に登録できます。 -->

---

# 例を読みます

```sql
WITH changed AS (
  UPDATE loans SET state = '返却済み'
  WHERE loan_id = 71 AND state = '貸出中'
  RETURNING loan_id)
INSERT INTO returns (loan_id, place)
SELECT loan_id, '窓口' FROM changed;
```

INSERTの後にSELECTを置くと、検索の結果を登録できます。決まった番号や文字は、SELECTに列と並べて書けます。書き換えた行が0件なら changed も0件で、記録は増えません。

<!-- ノート: INSERTの後にSELECTを置くと、検索の結果を登録できます。決まった番号や文字は、SELECTに列と並べて書けます。書き換えた行が0件なら changed も0件で、記録は増えません。 -->

---

# 作業前後の確認

同じ文の中で元の表をもう一度読んで変更後の行を探すと、意図した変更を読めません。RETURNINGの結果を使います。

<!-- ノート: 同じ文の中で元の表をもう一度読んで変更後の行を探すと、意図した変更を読めません。RETURNINGの結果を使います。 -->

---

<!-- _class: summary -->
# まとめ

PostgreSQLではWITH内の変更が返した行を、そのまま別の表に登録できます。

<!-- ノート: PostgreSQLではWITH内の変更が返した行を、そのまま別の表に登録できます。 -->
