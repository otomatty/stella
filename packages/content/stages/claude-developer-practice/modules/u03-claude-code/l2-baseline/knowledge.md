---
title: チームの設定を新人に届ける
sourceRefs: [SRC-claude-code-settings-20261031]
---

## 知識問題

### Q1. 運行案内チームは、Claude Code から原稿の検査スクリプトを動かしています。スクリプトは環境変数で時刻の表記を選びますが、新人がリポジトリを取得して実行すると表記が作者の端末と違いました。両者の設定を照合すると、作者だけが自宅作業用の値と原稿用の値を同じファイルに持っていました。各自の他のリポジトリに影響を広げず、原稿用の値をチームに届ける変更はどれですか。
<!-- kind: single; skills: claude-code-config; exam: D3.1 -->

```text
作者の ~/.claude/settings.json の抜粋:
  {"env":{"TIMETABLE_CLOCK":"24h","PERSONAL_REPORT_DIR":"/home/mai/reports"}}
このリポジトリの検査が読む変数: TIMETABLE_CLOCK（未設定なら 12h）
新しい取得先にある .claude/settings.json: env に TIMETABLE_CLOCK がない
チームでそろえる値: TIMETABLE_CLOCK=24h
```

- A. TIMETABLE_CLOCK だけをこのリポジトリの .claude/settings.json に記録する
- B. 作者の env を設定例として配り、各自がホームの設定にそのまま貼り付ける
- C. 作者の .claude/settings.local.json に値を移し、設定を読み直して動作を確かめる
- D. 検査を依頼する際は出力の時刻を24時間表記に整えるよう CLAUDE.md に書く

<details>
<summary>解答</summary>

**A** — リポジトリに入れた .claude/settings.json は、そのリポジトリで作業する全員に届きます。検査が読む TIMETABLE_CLOCK だけを env に加えれば、新しい取得先でも24時間表記を選べ、作者個人の出力先を共有せずに済みます。

- 「各自がホームの設定にそのまま貼り付ける」: 作者の設定を配れば、同じ環境変数を新人にも渡せます。ユーザー設定は各自の他のリポジトリにも効き、検査に関係のない PERSONAL_REPORT_DIR まで取り込んでしまいます。
- 「作者の .claude/settings.local.json に値を移し」: 作者自身の設定範囲をこのリポジトリに絞るには適しています。作者の手元で再確認しても、その端末のローカル設定から新人の取得先へ値は届きません。
- 「出力の時刻を24時間表記に整えるよう CLAUDE.md に書く」: 時刻表記を指示すれば、Claude が作る報告文の書式はそろえやすくなります。検査スクリプトは指示文を環境変数として読まないため、新人の実行では12時間表記が選ばれます。

D3.1 Claude Codeの操作 ／ 復習: 6-1-4「共有する設定の置き場所」

</details>
