---
sourceRefs: [SRC-pg18-constraints, SRC-pg18-ddl]
id: 3-1-1
title: 参照先と重複を確かめる
takeaway: "REFERENCESで参照先を決め、UNIQUEで値や組の重複を防げます。"
introduces: [REFERENCESとUNIQUE]
requires: [複合主キー]
header: "表を設計し、既存のデータを守る"
---

<!-- _class: lead -->
# 3-1-1 参照先と重複を確かめる

<!-- ノート: 今回は「参照先と重複を確かめる」です。 -->

---

# どこを見ますか

棚と区画の組を一度しか登録できない利用表を作ります。棚は登録済みのものだけです。

<!-- ノート: 棚と区画の組を一度しか登録できない利用表を作ります。棚は登録済みのものだけです。 -->

---

# 覚えること

REFERENCESで参照先を決め、UNIQUEで値や組の重複を防げます。

<!-- ノート: REFERENCESで参照先を決め、UNIQUEで値や組の重複を防げます。 -->

---

# 例を読みます

```sql
CREATE TABLE slots (
  id integer PRIMARY KEY,
  shelf_id integer NOT NULL REFERENCES shelves(id),
  pos integer NOT NULL, UNIQUE (shelf_id, pos)
);
```

棚番号は棚の表にある番号を使います。利用番号が違っても同じ棚の同じ位置は重ねられません。NOT NULLは値を必須にします。

<!-- ノート: 棚番号は棚の表にある番号を使います。利用番号が違っても同じ棚の同じ位置は重ねられません。NOT NULLは値を必須にします。 -->

---

# 作業前後の確認

別の棚の同じ位置は使えます。位置だけを一意にすると制限し過ぎです。参照される側には主キーなどの一意な列が必要です。

<!-- ノート: 別の棚の同じ位置は使えます。位置だけを一意にすると制限し過ぎです。参照される側には主キーなどの一意な列が必要です。 -->

---

<!-- _class: summary -->
# まとめ

REFERENCESで参照先を決め、UNIQUEで値や組の重複を防げます。

<!-- ノート: REFERENCESで参照先を決め、UNIQUEで値や組の重複を防げます。 -->
