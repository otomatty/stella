---
sourceRefs: [SRC-pg18-view, SRC-pg18-columns, SRC-pg18-order, SRC-pg18-update]
---

## 知識問題

### Q1. 受付用のビューに内部メモを載せない方法はどれですか。
<!-- kind: single; skills: sql-design-view; topic: t1-start -->

- A. 行を1件にするだけ
- B. 全列を選ぶ
- C. 必要な列を明示する

<details>
<summary>解答</summary>

**C** — 列を明示して渡す情報を限定します。

</details>

### Q2. ビューを作れば元の表を読める権限は自動で消えますか。
<!-- kind: single; skills: sql-design-view; topic: t1-start -->

- A. 権限は別に管理する
- B. 元の表も同時に消える
- C. 必ず消える

<details>
<summary>解答</summary>

**A** — 参照先を用意することと権限の設定は別です。

</details>

### Q3. 貸出中だけの通常のビューで返却後の貸出を読み直すとどうなりますか。
<!-- kind: single; skills: sql-design-view; topic: t2-apply -->

- A. 必ず残る
- B. 新しい番号で現れる
- C. 対象から外れる

<details>
<summary>解答</summary>

**C** — 参照時の元の状態を使います。

</details>

### Q4. 毎回同じ順番で一覧を受け取りたいとき、どこで順番を指定しますか。
<!-- kind: single; skills: sql-design-view; topic: t2-apply -->

- A. ビューを読む検索
- B. 表の作成順だけ
- C. 列名の長さ

<details>
<summary>解答</summary>

**A** — 最後に返す結果の順番を決めます。

</details>

### Q5. 固定の写しと通常のビューを見分ける確認はどれですか。
<!-- kind: single; skills: sql-design-view; topic: t2-apply -->

- A. 1回だけ表示する
- B. 元に1件加え、両方を読み直す
- C. 列名を数えるだけ

<details>
<summary>解答</summary>

**B** — 元の変更が反映されるか確かめます。

</details>
