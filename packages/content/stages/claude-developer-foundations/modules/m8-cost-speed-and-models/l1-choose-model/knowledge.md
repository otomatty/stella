---
sourceRefs: [SRC-claude-docs-choosing-model-20261031, SRC-claude-docs-choosing-start-20261031, SRC-claude-docs-effort-20261031, SRC-claude-docs-effort-set-20261031, SRC-claude-docs-cost-intelligence-20261031]
---
## 知識問題

### Q1. 毎日数万件の問い合わせを、決まった 5 つの分類に分けます。最初に試すモデルの選び方として適切なものはどれですか？
<!-- kind: single; skills: claude-model-selection; topic: t1-criteria -->

- A. 速くて安いモデルから始め、足りないところがあれば上のモデルに上げる
- B. いちばん性能の高いモデルを使い、そのまま本番に出す
- C. 料金表だけを見て、いちばん安いモデルに決める

<details>
<summary>解答</summary>

**A** — 量が多く単純な処理は、速度・費用から始める方法が向きます。料金表だけでは、実際の問い合わせを正しく分類できるかが分かりません。

</details>

### Q2. 費用は高いが、答えの質は足りています。最初に試すこととして適切なものはどれですか？
<!-- kind: single; skills: claude-model-selection; topic: t2-effort -->

- A. 今のモデルのまま effort を下げ、評価のセットで質を確かめる
- B. 安いモデルと組み合わせる仕組みを作る
- C. max_tokens を小さくして、応答を途中で切る

<details>
<summary>解答</summary>

**A** — モデルを替えるより、effort の調整がよい手段になることが多いとされています。組み合わせは、effort を調整しても足りないときに考えます。

</details>

### Q3. 書店のチームは、予約注文の回答を作る処理の費用を見直しています。同じ入力を Claude Haiku 5.5 で試すと、`effort 省略: 46/50合格` と `output_config.effort = "medium": 46/50合格` が記録されました。現行は medium を明示しており、実行時には `max_tokens: 4096` を守る必要があります。同じモデルと出力上限で、現行より少ない effort を評価する設定はどれですか。
<!-- kind: single; skills: claude-model-selection; topic: t2-effort; exam: D5.1 -->

- A. effort を省略し、max_tokens は 4096 のまま評価する
- B. output_config.effort を low にし、max_tokens は 4096 で評価する
- C. output_config.effort は medium のまま、max_tokens を 2048 にして評価する
- D. output_config.effort は medium のまま、短い回答の指示を加えて評価する

<details>
<summary>解答</summary>

**B** — Claude Haiku 5.5 の既定の effort は medium なので、省略しても同じ設定です。`output_config.effort` に low を指定すれば、出力の厳密な上限である `max_tokens` を保ったまま、かける量の違いを同じ評価で測れます。

- 「effort を省略し」: 指定を減らして安くなるか試せます。Haiku 5.5 では省略時も medium が使われるため、effort の段階は変わりません。
- 「max_tokens を 2048 にして評価する」: 厳密な出力上限を下げれば、生成量を抑えられます。固定すべき上限を変更しており、設定した effort は同じです。
- 「短い回答の指示を加えて評価する」: 本文を短くする効果を比較できます。この試行で変えるのは指示であり、ツール呼び出しや考える過程にも効く effort の設定は変わりません。

D5.1 生成の仕組みとモデルのオプション ／ 復習: 8-1-2「かける量を決める」

</details>

### Q4. 書店の担当者は、出版社ごとに形式が違う新刊一覧を、店舗用の表に変換しています。単一モデルは effort を変えても、全件の品質と費用の基準を同時に満たせませんでした。試行記録は `Claude Opus 5.5: 一覧全体を見て列の対応と作業分担を決定／Claude Haiku 5.5: 計画に従う転記で 100/100件正答` です。確認できたモデルの役割をそのまま使い、転記のたびに Opus 5.5 を呼ぶ費用を避ける構成はどれですか。
<!-- kind: single; skills: claude-model-selection; topic: t3-combine; exam: D5.2 -->

- A. Haiku 5.5 に計画と転記を任せ、迷ったときだけ Opus 5.5 に助言を求める
- B. Haiku 5.5 に列の対応を決めさせ、Opus 5.5 に全件の転記を任せる
- C. Opus 5.5 に列の対応と全件の転記を任せ、Haiku 5.5 で表を見直す
- D. Opus 5.5 に列の対応と作業分担を決めさせ、Haiku 5.5 に転記を配る

<details>
<summary>解答</summary>

**D** — 強いモデルが先に計画を立て、安いモデルに作業を配るオーケストレーターの形です。試行で使った役割どおりに、列の対応は Opus 5.5 が決め、冊数に応じて増える転記は Haiku 5.5 が担当します。

- 「迷ったときだけ Opus 5.5 に助言を求める」: 難しい判断にだけ強いモデルを使うアドバイザーの構成です。試行で確かめたのは Opus 5.5 が一覧全体の計画を立てる構成です。
- 「Haiku 5.5 に列の対応を決めさせ」: 計画と転記を別々にする点は試行に似ています。役割が逆なので、全件の転記で強いモデルを呼ぶ費用が残ります。
- 「Haiku 5.5 で表を見直す」: 軽いモデルを使う見直しを加えれば、転記の誤りを調べられます。強いモデルに全件の転記を任せる元の費用は減りません。

D5.2 モデルティアの選択とリリース計画 ／ 復習: 8-1-3「モデルを組み合わせる」

</details>
