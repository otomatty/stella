---
sourceRefs: [SRC-claude-code-skill-config-20261126, SRC-claude-code-extensions-20261118, SRC-claude-code-hook-types-20261126, SRC-claude-code-plugin-manifest-20261126, SRC-claude-code-plugin-create-20261126, SRC-claude-code-plugin-dependencies-20261126, SRC-claude-code-plugin-install-20261126]
---
## 知識問題

### Q1. 月末の在庫レポートは、担当者が棚卸しを確認してから下書きを作ります。集計手順は共有し、担当者が明示的に呼んだときだけ使いたいです。どの設定を選びますか？
<!-- kind: single; skills: claude-code-config; topic: t1-skills -->

- A. Skill に `user-invocable: false` を指定し、担当者がチャットに手順名を書く
- B. Skill に `disable-model-invocation: true` を指定し、担当者が `/stock-report` で呼ぶ
- C. Skill の説明に「月末だけ使う」と書き、担当者も `/stock-report` で呼べるようにする

<details>
<summary>解答</summary>

**B** — モデルからの呼び出しを無効にすると、担当者が実行する時点を選べます。説明への追記は Claude が選ぶ際の指示になります。

</details>

### Q2. 集計用の Skill に allowed-tools: Read を書きました。編集なども止められると考えていました。読み取り以外の操作を制限するには、どこを見直しますか？
<!-- kind: single; skills: claude-code-config; topic: t1-skills -->

- A. Skill の説明に、読み取りだけの作業だと書く
- B. Skill の `allowed-tools` に `Grep` を足し、読み取りの方法を増やす
- C. 権限のルールで止めたいツールを拒否し、Skill の事前承認は読む操作に使う

<details>
<summary>解答</summary>

**C** — `allowed-tools` は指定したツールの事前承認です。止めたいツールには、権限のルールで制限をかけます。

</details>

### Q3. 担当者の承認が入った原本に、Claude Code が Edit を使う前の時点で、パスが一致したら毎回拒否したいです。どこに条件を書きますか？
<!-- kind: single; skills: claude-code-config; topic: t2-choose-mechanism -->

- A. コマンド型の `PreToolUse` フックでパスを照合し、一致したら拒否する
- B. `PostToolUse` フックでパスを照合し、一致したら警告を出す
- C. パスを指定したルールファイルに、承認済みの原本は編集しないと書く

<details>
<summary>解答</summary>

**A** — `PreToolUse` のコマンドなら、編集前に固定の条件で判定できます。実行後の警告では原本に変更が入ります。

</details>

### Q4. 倉庫が三つあり、それぞれの原因を独立して調べます。手元のログは読み取りだけ許可し、長い調査記録を親の会話に入れず、要約を集めたいです。何を使いますか？
<!-- kind: single; skills: claude-code-config; topic: t2-choose-mechanism -->

- A. Skill に三つの調査手順を書き、親の会話で順に進める
- B. 倉庫ごとの調査をサブエージェントに任せ、使うツールを絞って要約を戻す
- C. `CLAUDE.md` に「報告を短く」と書き、親の会話で全ログを読む

<details>
<summary>解答</summary>

**B** — サブエージェントなら、調査を別の文脈で進められます。役ごとに使うツールを絞り、親の会話には結果を返せます。

</details>

### Q5. 書店の配送チームは、配送料表を点検するプラグインを二つのリポジトリで使っています。点検は別チームが配る料金照会プラグインに依存します。新規導入に使うマニフェストと、照会側の公開版の一覧を確認しました。マニフェストを変更せずに導入するとき、依存の条件を満たすすべての版の組はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t3-plugins; exam: D2.3 -->

```text
.claude-plugin/plugin.json（抜粋）
{
  "name": "shipping-check",
  "version": "1.0.0",
  "dependencies": [{ "name": "shipping-rates", "version": "~2.1.0" }]
}
shipping-rates の公開されている版: 1.0.0, 2.1.0, 2.1.4, 2.2.0
```

- A. `1.0.0` と `2.1.0`。点検側と照会側の宣言にある版をそれぞれ残す
- B. `2.1.0` だけ。依存の設定欄にある数字と完全に同じ版を残す
- C. `2.1.0` と `2.1.4`。依存の条件を満たす同じ 2.1 系の版を残す
- D. `2.1.0` から `2.2.0` まで。公開されている 2 系の版をすべて残す

<details>
<summary>解答</summary>

**C** — `~2.1.0` は 2.1 系の修正版を含むので、公開されている版のうち `2.1.0` と `2.1.4` が範囲内です。配布する点検側の `version` は、依存先に使える版の範囲に影響しません。

- 「点検側と照会側の宣言にある版」: 配布物自体の版も導入時の記録には役立ちます。`1.0.0` は点検側の版で、照会側の依存範囲からは外れています。
- 「数字と完全に同じ版を残す」: 一つの版に絞ると、同じ条件で再試験しやすくなります。`~` の付いた指定では `2.1.4` も受け入れるため、その版も依存の条件を満たします。
- 「公開されている 2 系の版をすべて残す」: 同じメジャー版を広く試すことは、将来の更新準備に使えます。現在の依存範囲は `2.2.0` に届きません。

D2.3 設定とSDLCへの統合 ／ 復習: 6-4-3「まとめて配る」

</details>

### Q6. 書店のチームは、返品案内を点検する Skill と整形フックを同じプラグインで配っています。手元では両方動きましたが、配布物を試すとフックだけが動きません。展開した配布物と、起動時に指定したディレクトリは記録のとおりです。既定の配置を使い、動いている Skill も配布物に残せる修正はどれですか？
<!-- kind: single; skills: claude-code-config; topic: t3-plugins; exam: D3.2 -->

```text
指定したプラグインのディレクトリ: returns-kit/
配布物のマニフェスト: returns-kit/.claude-plugin/plugin.json
呼び出せた Skill: returns-kit/skills/check-returns/SKILL.md
実行されなかったフックの定義: returns-kit/.claude-plugin/hooks/hooks.json
```

- A. `hooks/` を `returns-kit/` の直下へ移し、Skill とマニフェストの配置を保つ
- B. `skills/` を `.claude-plugin/` の下へ移し、フックと同じ場所にまとめる
- C. プラグインの指定先を `returns-kit/.claude-plugin/` に替え、配置は保つ
- D. フックの設定を導入先の各リポジトリに配り、Skill だけをプラグインに残す

<details>
<summary>解答</summary>

**A** — 指定した `returns-kit/` がルートなので、`skills/` と `hooks/` はその直下に置きます。フックの定義だけが既定の配置から外れており、そこを移せば動作済みの Skill と一緒に配れます。

- 「フックと同じ場所にまとめる」: 部品を近くに置けば、配布物の中で一覧しやすくなります。その場所はどちらの部品の既定の探索先でもなく、Skill まで見つからなくなります。
- 「指定先を `returns-kit/.claude-plugin/` に替え」: フックの定義に近い場所を指定すると読み込めそうに見えます。そのディレクトリをルートとすると、マニフェストと Skill が既定の位置から外れます。
- 「導入先の各リポジトリに配り」: 個別の設定としてフックを動かすことはできます。一式を同じプラグインで配る条件を崩します。

D3.2 Claude Codeのカスタマイズと拡張 ／ 復習: 6-4-3「まとめて配る」

</details>
