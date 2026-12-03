# JavaScriptの値と制御のカリキュラム

状態は準備中です。新カリキュラムのM03に対応します。
予定時間は105時間です。教材本体と新形式の課題は #28・#41 で作成します。

## 到達目標

値と条件を整理し、JavaScriptで処理の流れを書ける。

## 前提ステージ

`dev-env-basics`

## 予定している内容

- 値・変数・型
- 演算と変換
- 比較と条件
- 条件の組合せ
- ループ
- 文字列
- 処理の追跡とデバッグ

[単元の一覧: 01 §3 M03 JavaScriptの値と制御](../../../../docs/curriculum/01-content-split-and-learning-order.md#m03-javascriptの値と制御)

冒頭で道具の準備(ターミナル・Node.jsとnpm・環境診断・Git)と、環境診断で困ったときの報告を扱う。

## M01から引き継ぐもの

手元には日本語表示のVS CodeとSTELLA拡張、学習フォルダー `web-training` だけがある。

課題の `skills.uses` では、`html-document`、`preview-changes`、`stella-task-loop`、`open-learning-folder`、`file-save-reopen` を使ってよい。

冒頭でターミナル、Node.jsとnpmの準備、環境診断、学習フォルダーのGitのローカルの記録(init・add・commit・diff・log、`git-record`、診断は `diagnose-git-01`)と、環境診断で困ったときの報告を教える。`terminal-location`・`node-npm-ready`・`git-local-commit`・`report-problem` を新しく評価する。Gitの名前とメールは学習リポジトリだけに設定する。

[06 §8「Stellaの機能をどこで初めて教えるか」](../../../../docs/curriculum/06-m01-beginner-setup-and-basic-operations.md#8-stellaの機能をどこで初めて教えるか)の機能は説明し直さず、使い方動画と06へリンクする。[引き継ぎの詳細は06 §9](../../../../docs/curriculum/06-m01-beginner-setup-and-basic-operations.md#9-後続のステージへの引き継ぎ)を参照する。

確認Bは `dev-env-basics` の確認A合格の7日後に出る。`html-css-basics` の最初の単元に「確認Bが出たら先に解く」と書く予定である。

最初の課題の前に環境診断 (`env-diagnose`、`diagnose-node-01`) を置き、版は `node-test-01` に合わせる。全員がここで診断を通る。

## 執筆時の扱い

比較と条件、条件の組合せをまとめた代表単元 `u03-conditions` を先行して執筆しました（#226）。数値・文字列・変数・関数の呼び出しと `return` を知っている受講者を想定します。比較、範囲、条件の組合せを学ぶ動画のあとに、VS Code で関数を 1 問ずつ確認・提出する課題を置きます。単元の問題は確認A、確認Bの順で締めくくります。

新形式の執筆は `docs/curriculum/07-stella-adoption-redesign.md` と `packages/content/ADDING_STAGE.md` に従います。
