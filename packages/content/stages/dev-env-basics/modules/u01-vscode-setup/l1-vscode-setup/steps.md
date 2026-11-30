---
sourceRefs: ["SRC-dev-env-editor-20261107", "SRC-dev-env-win-setup-20261107", "SRC-dev-env-mac-setup-20261107", "SRC-dev-env-locales-20261107", "SRC-dev-env-jp-pack-20261107", "SRC-dev-env-extensions-20261107", "SRC-dev-env-stella-20261107", "SRC-dev-env-trust-20261107"]
---
# VS Code と STELLA 拡張の準備

## VS Code を入れる

自分の OS のタブで手順を読みます。
会社の PCでは、導入方法を先に担当者へ確認します。

:::os windows
1. [公式の Windows 向け手順](https://code.visualstudio.com/docs/setup/windows)から「User Installer」をダウンロードします。
2. インストーラーを開き、使用許諾を読んで同意する場合は進みます。
3. 既定の設定でインストールし、VS Code を起動します。
4. 「View」→「Command Palette」を開きます。
5. 「Configure Display Language」を探し、「日本語」を選びます。
6. 言語パックの導入と再起動の案内に従います。
:::

:::os macos
1. [公式の macOS 向け手順](https://code.visualstudio.com/docs/setup/mac)から自分の Mac 用をダウンロードします。
2. zip を展開し、「Visual Studio Code」を「アプリケーション」へ移します。
3. 「アプリケーション」から起動します。初回の確認では出所を確かめて「開く」を選びます。
4. 「View」→「Command Palette」を開きます。
5. 「Configure Display Language」を探し、「日本語」を選びます。
6. 言語パックの導入と再起動の案内に従います。
:::

日本語が候補に無ければ、四角の「拡張機能」から「Japanese Language Pack」を検索します。
発行元 Microsoft、ID `MS-CEINTL.vscode-language-pack-ja` を選んで入れ、表示言語を選び直します。
再起動後、「ファイル」「表示」が読めれば完了です。

## STELLA 拡張を入れる

1. 左の四角の「拡張機能」アイコンを押し、「STELLA」を検索します。
2. 「STELLA 研修」を選び、説明の右側の「識別子」が `saedgewell.stella-lms` であることを確かめます。
3. 「インストール」を押します。「無効にする」が選べれば有効です。

## Web から課題を開く

:::tutorial open-in-vscode

1. PC で Web にログインし、U02 の最初の課題文から「VS Code で開く」を押します。
2. ブラウザーの確認で「開く」を選びます。
3. 初回は、既定の学習フォルダー `~/web-training` を作るか、既存の場所を選びます。
4. 「作成者を信頼しますか」と出たら、自分の学習フォルダーと出所を確かめて信頼します。
5. 左に開いたファイルと、右に開いた課題文のパネルを確認します。

`~` は自分のユーザー用のホームフォルダーを表します。
中にはステージ・単元・課題の順に「課題フォルダー」が作られます。
選んだ学習フォルダーは拡張が覚えます。

信頼していないフォルダーでは「課題を確認する」が動きません。

翌日も、Web の同じ課題文の教材から「VS Code で開く」で戻れます。
閉じる前には保存します。保存したファイルは残り、開き直しても上書きされません。

## 公式の手順

- [表示言語の公式手順](https://code.visualstudio.com/docs/configure/locales)
- [Japanese Language Pack](https://marketplace.visualstudio.com/items?itemName=MS-CEINTL.vscode-language-pack-ja)
- [拡張機能の公式手順](https://code.visualstudio.com/docs/configure/extensions/extensions)
- [STELLA の Marketplace ページ](https://marketplace.visualstudio.com/items?itemName=saedgewell.stella-lms)
- [Workspace Trust の公式説明](https://code.visualstudio.com/docs/editing/workspaces/workspace-trust)
