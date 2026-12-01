---
sourceRefs: [SRC-claude-docs-model-deprecations-20261126, SRC-claude-docs-model-ids-20261031, SRC-claude-docs-eval-reliability-20261126, SRC-claude-docs-opus-5-5-migration-20261126, SRC-claude-docs-cost-per-task-20261126, SRC-claude-docs-token-counting-20261031]
---
## 知識問題

### Q1. 請求書を分類するモデルの廃止予告が届きました。モデル ID を固定しており、設定を参照する夜間処理もあります。廃止までに何を済ませますか？
<!-- kind: single; skills: claude-model-selection; topic: t1-models-retire -->

- A. 画面で使う ID だけをすぐ更新し、残りの呼び出しは廃止後に調べる
- B. 現在の ID を保ち、廃止後に 404 が返ったときの送り直しを追加する
- C. ID の利用箇所を洗い出し、候補の評価と切り替えを廃止日前に終える

<details>
<summary>解答</summary>

**C** — 固定の ID は自動で更新されず、廃止後は 404 になります。夜間処理も含め、廃止前に移行します。

</details>

### Q2. 注文票の読み取りで、候補モデルの正解数が 92 件から 95 件に増えました。一方で、現行モデルが通っていた手書きの必須ケース 3 件を落としました。次はどうしますか？
<!-- kind: single; skills: claude-model-selection; topic: t2-regression-before-switch -->

- A. 失敗したケースを調べて候補の設定や指示を見直し、同じ評価セットで測り直す
- B. 全体の正解数が増えているため、先に全件を候補へ切り替える
- C. 手書きだけ評価セットから外し、全体の差を確かめる

<details>
<summary>解答</summary>

**A** — 同じケースを残すと、現行で通った必須ケースが候補でも通るようになったかを確認できます。

</details>

### Q3. 候補モデルはトークンあたりの単価が安く、既定の effort が前のバージョンと違います。切り替えて予算と応答時間を守れるか、どのように測りますか？
<!-- kind: single; skills: claude-model-selection; topic: t2-regression-before-switch -->

- A. 前のバージョンで数えたトークン数に候補の単価を掛けて、価格の差を予算に反映する
- B. 同じデータで候補の effort を明示して試し、仕事 1 件を終える費用と応答時間、品質を測る
- C. 前のモデルと同じ effort を設定し、候補の最初の 1 件が速ければ全体の速度も満たすとみなす

<details>
<summary>解答</summary>

**B** — モデルが変わると同じ入力でもトークン数が変わります。使う設定で同じ仕事を試し、完了までの費用と速度、品質を比較します。

</details>

### Q4. 保存した注文票で新旧モデルを比べ、候補が合格しました。実際の通信でも基準を満たすかを、全面切り替え前に確かめるにはどうしますか？
<!-- kind: single; skills: claude-model-selection; topic: t2-regression-before-switch -->

- A. 本番では候補のリクエストの成功件数だけを数え、応答の中身は保存した注文票の結果で代用する
- B. 全件を候補に切り替え、問い合わせが増えたら前のバージョンに戻す
- C. 一部の本番リクエストで候補も並行して動かし、現行の結果を利用者に返しながら比較する

<details>
<summary>解答</summary>

**C** — 同じリクエストで品質・速度・費用を確かめられます。基準を満たすことを確認してから、利用者に返す結果を切り替えます。

</details>
