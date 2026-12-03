---
sourceRefs: [SRC-claude-docs-tool-choice-20261031, SRC-claude-docs-tool-use-when-20261031, SRC-claude-docs-strict-tool-use-20261031, SRC-claude-docs-structured-considerations-20261031, SRC-anthropic-writing-tools-20261031, SRC-claude-docs-structured-combined-20261031, SRC-anthropic-context-engineering-20261031, SRC-claude-developer-guide-v11-20261118]
---
## 知識問題

### Q1. ツールの入力の JSON が、ときどきスキーマに合いません。直し方として適切なものはどれですか？
<!-- kind: single; skills: claude-structured-output, claude-tool-design; topic: t5-format-or-strict -->

- A. リクエストに output_config.format を足す
- B. ツールの定義に strict: true を付ける
- C. system に「JSON を崩さないで」と書くだけにする

<details>
<summary>解答</summary>

**B** — output_config.format が決めるのは答えの本文の形で、ツールの入力には効きません。ツールの入力の形は strict で決めます。

</details>

### Q2. ツールを呼びながら、最後に決まった形の JSON で答えさせたいです。正しいものはどれですか？
<!-- kind: single; skills: claude-structured-output, claude-tool-use; topic: t5-format-or-strict -->

- A. 構造化出力と strict は同じリクエストで使えないので、2 回に分けて送る
- B. strict: true と output_config.format を同じリクエストで使う
- C. ツールの input_schema に、ツール引数の型と答えの本文の形をまとめて書く

<details>
<summary>解答</summary>

**B** — 構造化出力(答えの形)と strict(ツールの入力の形)は、同じリクエストで一緒に使えます。

</details>

### Q3. ツールを使う性能に最も効くとされるものはどれですか？
<!-- kind: single; skills: claude-tool-design; topic: t1-description -->

- A. 詳しいツールの説明
- B. 短いツールの名前
- C. ツールの数の多さ

<details>
<summary>解答</summary>

**A** — 何をし、いつ使い、何を返すかを、3〜4 文以上を目安に書きます。

</details>

### Q4. Claude がツールを呼ばずに推測で答えてしまいます。最新のモデルで適切な対応はどれですか？
<!-- kind: single; skills: claude-tool-design; topic: t2-tool-choice -->

- A. auto のまま、回答前に照会するよう system で指示する
- B. tool_choice を none にし、照会を使わずに答える
- C. ツールの説明を短くし、名前を手がかりに選ばせる

<details>
<summary>解答</summary>

**A** — Opus 5.5・Sonnet 5.5 などでは、ツールを必ず使わせる any と tool は 400 エラーになります。

</details>

### Q5. 人数を数で受け取るツールに、文字の "2" が渡ることがあります。確実に防ぐ方法はどれですか？
<!-- kind: single; skills: claude-tool-design; topic: t3-strict -->

- A. ツールの定義に strict: true を足す
- B. 説明に「数で渡してください」と書く
- C. tool_choice を any にする

<details>
<summary>解答</summary>

**A** — strict にすると、tool_use の input が必ず input_schema どおりになります。説明だけでは保証されません。

</details>

### Q6. 書店は、問い合わせ中に書籍の在庫を調べ、最後に別の画面が読める JSON で回答するアプリを作っています。引数の検査も回答の形式も、生成する段階で指定する方針です。設定と実行記録を照らし合わせると、同じリクエストでツールの入力と回答の両方に型の不一致が出ています。記録にある二つの値をそれぞれ期待した形で生成させる設定を2つ選んでください。
<!-- kind: multiple; skills: claude-tool-design; topic: t3-strict; exam: D6.3 -->

```text
lookup_stock の input_schema 抜粋: properties.editionId.type="string"、required=["editionId"]、additionalProperties=false
実際の tool_use の input: {"editionId":512}
回答の仕様: available は必須の真偽値
実際の最終応答の text: {"available":"yes"}
現在の設定: lookup_stock に strict の指定なし、output_config.format の指定なし
```

- A. `lookup_stock` の定義に `strict: true` を指定し、既存の入力スキーマを使う
- B. `lookup_stock` の入力スキーマに `available` を真偽値の必須項目として足す
- C. `output_config.format` に `available` を必須の真偽値にした回答用スキーマを指定する
- D. `system` に文字列の `editionId` と真偽値の `available` の入った見本を載せる

<details>
<summary>解答</summary>

**A, C** — ツール定義で `strict: true` を指定すると、`editionId` は入力スキーマどおりに文字列で生成されます。最終応答では `output_config.format` が `available` の型を決め、二つの設定は同じリクエストに置けます。

- 「入力スキーマに `available` を真偽値の必須項目として足す」: 型と必須条件をスキーマに書くという考え方は合っています。入力スキーマに置くと在庫照会の引数になり、最終応答の `available` の型は変わりません。
- 「真偽値の `available` の入った見本を載せる」: 見本があると期待する値の形が伝わります。見本だけでは、ツール入力と回答のどちらもスキーマに沿うようには指定できません。

D6.3 構造化出力と防御的パース ／ 復習: 4-2-3「ツールの入力を守らせる」・4-2-5「スキーマをかける場所」

</details>

### Q7. 書店のスタッフは、購入者が希望した時間に店頭受取の予約を入れるアプリを作っています。利用者に見せるのは予約の結果だけですが、アプリは台帳の操作ごとにツールを渡しています。試行では、途中の一覧を Claude が読み、同名の別店舗を選んでしまいました。一覧から店舗や枠を Claude が選び直す工程をなくして予約まで進めるには、ツールをどう設計しますか？
<!-- kind: single; skills: claude-tool-design; topic: t4-fewer-tools; exam: D8.1 -->

```text
注文画面の選択: 店舗コード=E2、希望枠=16時
list_stores → E1「東店」、E2「東店」
list_pickup_slots(storeId="E1") → slotId="E1-16"
book_pickup(slotId="E1-16") → E1 で予約成立
```

- A. 店舗検索ツールを地域ごとに分け、枠の照会と予約は現在のツールに任せる
- B. 一覧を出すツールの説明に店舗コードを使う例を足し、予約までの3操作は残す
- C. 店舗コードと希望時刻を最初に受け、枠の照会と予約を一つのツール内で行う
- D. 一覧ツールの結果に店舗名と地域名だけを残し、コードを使わずに予約へ進める

<details>
<summary>解答</summary>

**C** — 注文画面が E2 と16時をすでに確定しているので、予約を一つの仕事として受け取れます。そのツールの中で E2 の16時の枠を照会し、その枠だけを予約して結果を返せば、Claude が同名の一覧から E1 を選ぶ工程がなくなります。

- 「店舗検索ツールを地域ごとに分け」: 検索先が地域で分かれていれば候補を絞りやすくなります。店舗や枠を選ぶ途中の呼び出しは残り、まずどの地域のツールを使うかという判断も増えます。
- 「店舗コードを使う例を足し」: E1 と E2 を名前で選ばないよう伝える助けになります。店舗と枠の選択を Claude に任せる3操作は残り、途中での取り違えを取り除けません。
- 「店舗名と地域名だけを残し」: 予約判断に不要な値を省けば一覧は読みやすくなります。今回は注文画面の E2 を識別するコードが必要で、名前などの表示情報だけでは元の選択を保てません。

D8.1 ツールの設計とレスポンスの整形 ／ 復習: 4-2-4「ツールは少数にまとめる」

</details>
