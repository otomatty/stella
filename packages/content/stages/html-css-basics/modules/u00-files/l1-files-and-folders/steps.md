---
sourceRefs: ["SRC-dev-env-explorer-20261107", "SRC-dev-env-editing-20261107", "SRC-dev-env-files-20261107", "SRC-dev-env-workspaces-20261107"]
---
# ファイル操作の手順

## 問題を開いて作業先を選ぶ

1. Web のレッスン一覧から問題を開き、「VS Code で開く」を押します。
2. 課題パネルの「いまやること」と「テストで確かめる例」を読みます。
3. 左のエクスプローラーで、学習フォルダーから `html-css-basics` → `u00-files` → 課題 → `src` → 問題のフォルダーの順に開きます。課題パネルに出ている `src/…/` が作業先です。

## note.txt を作る

1. エクスプローラーで `src/q01-note-file/` を右クリックし、「新しいファイル」を選びます。
2. `note.txt` と入力し、Enter キーで決めます。
3. エディターに「今日から学習を始めました」と書いて保存します。

:::os windows
Ctrl + S で保存します。
:::

:::os macos
⌘ + S で保存します。
:::

## memo.txt の名前を変える

1. エクスプローラーで `src/q03-rename/` の中の `memo.txt` を選び、本文を読みます。
2. 自分の OS のタブのキーで名前を変更します。右クリックの「名前の変更」も使えます。

:::os windows
F2 キーを押します。
:::

:::os macos
Enter キーを押します。
:::

3. `.txt` を残して前半を `plan` に変え、Enter キーで確定します。
4. `plan.txt` を開き直し、本文が元の「明日の学習でファイルの操作を練習します」のままか確かめます。一覧に `memo.txt` が残っていないことも確かめます。

## 確認して提出する

1. 保存したら、課題パネルかステータスバーの「確認して提出」を押します。
2. 全項目が通ると提出され、その問題が済みになります。

## うまくいかないとき

- ファイルが見つからないときは、学習フォルダーの名前から `src` の中の問題フォルダーまで順にたどります。
- ファイル名は末尾まで読みます。`.txt.txt` のように拡張子が二重になっていたら直します。
- 確認が通らなければ、結果のメッセージを読んで直します。保存したら、もう一度「確認して提出」を押します。

:::os windows
Windows では、ファイルの場所を示すパスはふつう `\` で区切ります。学習フォルダーが `web-training` の場合の例です。

`C:\Users\yamada\web-training\html-css-basics\u00-files\q01-note-file\src\q01-note-file\note.txt`
:::

:::os macos
macOS では、パスは `/` で区切ります。学習フォルダーが `web-training` の場合の例です。

`/Users/yamada/web-training/html-css-basics/u00-files/q01-note-file/src/q01-note-file/note.txt`
:::

`yamada` はユーザー名の例です。自分の学習フォルダーをたどってください。
