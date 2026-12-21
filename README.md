# STELLA

名称変更後の既存利用者向け手順は [クライアント移行ガイド](docs/stella-client-migration.md) を参照してください。

SES未経験エンジニア向け **TypeScript 入門** を配信する LMS。教材の正本は `packages/content`。

- 教材を見る (PDFスライド / 動画) / クイズ — Web
- 課題の受け取り・編集・確認・提出 — VS Code 拡張 `saedgewell.stella-lms`

## モノレポ構成

```text
stella/
├── apps/
│   ├── web/                  # @stella/web — LMS フロント (Vite + React) → Cloudflare Workers (Static Assets)
│   │   ├── src/              # Learner / Admin UI
│   │   └── vite-plugins/     # PDF アセット同期・CSP 生成など
│   ├── api/                  # @stella/api — Hono API → Cloudflare Workers
│   │   └── src/              # /api/tasks, /api/submissions, /api/healthz
│   └── vscode/               # stella (`saedgewell.stella-lms`) — 学習者の課題用 VS Code 拡張
├── packages/
│   ├── shared/               # @stella/shared — 課題の型と検証・カリキュラム
│   └── content/              # @stella/content — 教材の正本
├── apps/api/drizzle/         # Drizzle マイグレーション (Cloudflare D1)
├── tsconfig.base.json
└── package.json              # Bun workspaces
```

> **アーキテクチャ (#cloudflare)**: **Cloudflare D1 + Google OAuth + R2 + Workers (Static Assets)**。
> フロントは DB を直接叩かず、 全アクセスが Hono API (`apps/api`) を経由し、 認可はアプリ層に集約されている。
> 詳細は [`docs/cloudflare-stack.md`](docs/cloudflare-stack.md) を参照。
>
> **デプロイ**: 旧 Cloudflare Pages から Workers Static Assets (`stella`) へ移行済み。
> デプロイは GitHub Actions（PR は `ci.yml` で検証ゲート、`main` は `deploy.yml` が自動デプロイ）。
> 詳細は [`docs/ci-cd.md`](docs/ci-cd.md) を参照。

## スタック

- **Vite 5 + React 19 + TypeScript 7 (strict)** — フロント (`apps/web`) → Cloudflare Workers (Static Assets)
- **Hono + Cloudflare Workers** — API (`apps/api`)。 認可をアプリ層に集約
- **Cloudflare D1** — DB (Drizzle ORM / `drizzle-orm/d1`)
- **Google OAuth + JWT** — `/api/auth/google`, `AUTH_JWT_SECRET`, `GOOGLE_CLIENT_*`
- **Cloudflare R2** — 教材配信・アップロード (Workers R2 バインディング + 公開 URL)
- **Tailwind CSS v4 + shadcn/ui** (`apps/web/src/components/ui/`)
- **Radix UI** プリミティブ
- **Bun** (パッケージマネージャ / Workspaces)
- **VS Code 拡張** (`saedgewell.stella-lms` / `apps/vscode`) — 課題の手元での確認と提出
- **AI**: Anthropic Claude（提出コードの書き方の確認）

## セットアップ（実データ開発・既定）

日常の開発は **API + ローカル D1 + Google ログイン** を既定とする。
`VITE_SERVER_URL` 未設定のモック単体起動は [デモ専用](#デモ専用モック単体) を参照。

```bash
bun install
cp apps/web/.env.local.example apps/web/.env.local
cp apps/api/.dev.vars.example apps/api/.dev.vars
```

必須（ローカル）:

| ファイル | 変数 | 値の目安 |
|---------|------|---------|
| `apps/web/.env.local` | `VITE_SERVER_URL` | `http://127.0.0.1:8787`（example のまま） |
| `apps/api/.dev.vars` | `AUTH_JWT_SECRET` | 任意の長いランダム文字列（example のままでも可） |
| `apps/api/.dev.vars` | `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google Cloud Console の OAuth クライアント |

任意: `ANTHROPIC_API_KEY`（提出コードの書き方の確認）、`VITE_MATERIALS_BASE_URL`（R2 教材）。

### DB 初期化

1. ローカル D1 は同梱設定の専用 ID を使う。本番の新規作成・既存データ移行は [Phase C 移行手順](docs/stella-infrastructure-migration.md) を参照。`deploy:prepare` が新名の DB の実 ID を取得する。
2. ローカル D1:

   ```bash
   bun run db:migrate      # wrangler d1 migrations apply --local
   bun run db:seed         # packages/content の TypeScript 研修 → D1
   bun run smoke:d1        # テーブル確認
   ```

   seed に含まれる `seed-admin` / `seed-learner` / `seed-learner2` はキューや一覧確認用の固定ユーザーです。Google ログインした本人とは別です。自分のアカウントの招待・ロール昇格は下記「初回ログインとロール昇格」を参照してください。

   受講登録まわりは 2 人の受講者で見分けます。`seed-learner` は全ステージに登録済みで、その行は **自己開始の履歴** の形（`assigned_by = seed-learner` / `required = 0` / 期限なし）です — Phase 3b で管理者からの割り当ては廃止したので、登録が生まれる道は受講者自身の「始める」だけになりました。`seed-learner2` は **受講登録が 0 件** で、「まだ何も始めていない人」の画面（ホームのプレースメント案内、スキルマップの推奨、受講状況の空表示）を確認するための固定ユーザーです。`bun run db:seed` を 2 回流しても、この 2 人の登録件数は変わりません（`seed-learner` は全ステージ、`seed-learner2` は 0 件のまま）:

   ```bash
   bunx wrangler d1 execute stella-db --local --command \
     "select user_id, count(*) from enrollments where user_id like 'seed-learner%' group by user_id"
   ```

   ステージ ID が安定 UUID に変わったあと、古いローカル D1 で seed が失敗する場合は `apps/api/.wrangler/state`（または同等のローカル D1 状態）を削除してから `bun run db:migrate && bun run db:seed` をやり直してください。リモート D1（`db:seed:remote:content`）も既存のランダムな stage ID は書き換えられないため、安定 UUID 導入前に seed 済みなら wipe/再作成するか、衝突する stages 行を消してから再 seed してください。

### 起動（既定）

```bash
# ターミナル 1: API (http://127.0.0.1:8787)
bun run dev:api

# ターミナル 2: フロント (http://localhost:5173)
bun run dev
```

`apps/web/.env.local` の `VITE_SERVER_URL` が API オリジンと一致していること。

```bash
bun run typecheck        # 全 workspace の tsc --noEmit（型はこちらが見る）
bun run build            # 成果物を出す workspace だけ（web = Vite / vscode = esbuild）
```

特定 workspace だけ動かす場合:

```bash
bun run --filter=@stella/web dev
bun run --filter=@stella/api dev
bun run --filter=@stella/shared typecheck
```

### 課題（VS Code 拡張）

学習者は VS Code 拡張 `saedgewell.stella-lms`（`apps/vscode`）で課題を受け取り、編集・確認して提出する。
Web はログイン・動画・ドキュメント・クイズ用。教材の正本はリポジトリに置き、Web に課題の編集画面は持たない。

**学習者**

1. Web にログインする
2. 拡張を入れる（Visual Studio Marketplace の「STELLA 研修」）
3. 問題レッスンや「単元の課題」で「VS Code で開く」を押す。ワンタイム接続コードを載せた `vscode://saedgewell.stella-lms/task?taskId=...&code=...` が開き、接続と課題の準備を行う。

JWT は拡張の SecretStorage（`stella.accessToken`）に入る。設定にトークンを貼らない。

**開発者**

`bun run dev:api` と `bun run dev` のあと、`apps/vscode` を VS Code で開いて F5 する（`.vscode/launch.json` の `extensionHost`。`--extensionDevelopmentPath` は `apps/vscode`）。モノレポルートを開いている場合は、同じ構成を `--extensionDevelopmentPath` が `apps/vscode` を指すようにしてから F5 する。
設定の既定は `stella.serverUrl` = `http://127.0.0.1:8787`、`stella.webUrl` = `http://127.0.0.1:5173`。
詳細は [`apps/vscode/README.md`](apps/vscode/README.md)。

**Marketplace 公開**

拡張の新しい版は `.github/workflows/release-vscode.yml` が GitHub Release のあとに OIDC で公開する。手順は [`apps/vscode/README.md`](apps/vscode/README.md) の「Marketplace 公開」を参照。

### 認証 (Google)

1. [Google Cloud Console](https://console.cloud.google.com/) の OAuth 2.0 クライアントに、承認済みのリダイレクト URI を追加する。
   - 本番: `https://stella.saedgewell.workers.dev/api/auth/callback/google`
2. 本番の API に `BETTER_AUTH_URL`（`apps/api/wrangler.toml`）、`BETTER_AUTH_SECRET`、`GOOGLE_CLIENT_ID`、`GOOGLE_CLIENT_SECRET` を置く。ローカルは Google ログインを使わず、開発用トークンを使う。
3. Better Auth は `/api/auth/callback/google` で HttpOnly Cookie のセッションを作り、画面の `/auth/callback` に戻す
   (SPA fallback は `apps/web/wrangler.toml` の `[assets] not_found_handling = "single-page-application"`)。

> **ログインできない場合**: 切り分け手順は
> [`docs/google-login-troubleshooting.md`](docs/google-login-troubleshooting.md) を参照
> (`/api/healthz` の `authConfigured`)。
> ユーザー向けにはサポートページ `/support` (FAQ + 問い合わせフォーム) を案内する。

### 初回ログインとロール昇格

所属は**招待制のみ**。
未招待のまま Google ログインすると招待必要画面になり、アプリには入れない。

先に `admin`（管理画面のユーザー招待）か、下記の開発用 SQL で
自分の Google メールを `profiles` + `auth_users`（同一 UUID）に登録してからログインする。
`profiles.tenant_id` は次の migration まで NOT NULL なので、入れる値は `ses`。
招待メール送信はない。先に未招待ログインしたあとで招待しても、再ログインで紐付く（救済）。

#### 開発ブートストラップ（ローカル D1）

seed の `seed-admin` 等は Google ログイン用ではない。自分の email を直接入れる例
（`<uuid>` は同じ値を両方に使う。メールは自分のものに置換）:

```bash
cd apps/api

wrangler d1 execute stella-db --local --command \
  "insert into auth_users (id, email, created_at) values ('<uuid>', 'you@example.com', unixepoch() * 1000)"

wrangler d1 execute stella-db --local --command \
  "insert into profiles (id, tenant_id, role, display_name, initials, email, disabled, created_at) values ('<uuid>', 'ses', 'admin', 'You', 'Y', 'you@example.com', 0, unixepoch() * 1000)"
```

既に `admin` で入れている場合は、管理画面の招待（単発 / CSV）で同じ email を追加してもよい。

#### ロール昇格（SQL）

管理者の画面を検証するとき（`apps/api` で実行）:

```bash
cd apps/api

# 管理者
wrangler d1 execute stella-db --local --command \
  "update profiles set role='admin' where email='you@example.com'"
```

ロールは `student` / `admin` の 2 つ、画面のロールは `learner` / `admin` の 2 つ。招待・ロール変更で選べるのは受講者と管理者。招待 CSV の `instructor`・`講師`・`メンター` はエラーになる。

昇格後はブラウザをリロードしてロールを反映させる。
認可は `/api/me` の `profiles.role` を参照するため、ロール変更だけの再ログインは不要。

JWT の有効期限は **24 時間**。失効後は再ログインが必要（サーバー側 denylist / refresh は無い）。

### 手動検証チェックリスト

実データ経路が通っていることの確認（Tweaks パネルは使わない）:

- [ ] `curl -s http://127.0.0.1:8787/api/healthz` が `ok: true`（できれば `jwtConfigured` / `googleOAuthConfigured` も true）
- [ ] 招待済み email で `http://localhost:5173` から Google ログインできる
- [ ] Learner（UI 名; DB は `profiles.role='student'`）としてステージ一覧など D1（seed）由来のデータが見える
- [ ] `admin` に上げたあと、Tweaks なしで管理画面（ユーザー / ステージ / レビュー等）が D1 データを表示する
- [ ] 管理画面「レポート」で種別・期間を切り替えると D1 由来の明細が出て、CSV をダウンロードできる

### ステージの案内を入れる（管理者）

ステージを案内するには、ステージ管理で Extra の星 →「ユーザーを割り当てる」を開き、割り当ての変更を先に保存します。「案内の内容」で案内元・期限・文を任意で入力し、対象人数を確認して「割り当て済みの全員に入れる」を押します。期限はその日の日本時間23:59:59です。「案内を消す」で内容を消せます。全員に同じ案内がある場合は、後から追加した人にも引き継がれます。受講者のホームでは最初の研修の案内と別の枠に並び、その枠から始めても学習フォーカスは変わりません。

### 課題・問題の完了状態を変更する（管理者）

ステージ管理 → ステージ詳細 →「受講者」（Extra は割り当て済みの行からも）→「完了状態の変更」で、受講者1人・ステージ1つの課題や問題を選びます。単元・課題単位でまとめて選べます。「完了にする」の理由は任意です（1,000文字まで）。「未完了に戻す」は管理者が完了にした項目に使えます。本人の提出やレビューで合格した課題では、現行版から消えた問題の完了記録だけを取り消せます。課題の合格や修了証が取り消される場合があります。一括操作は課題3つずつ送信するため、途中で止まった場合は反映件数と理由を確認してください。受講者には通常の完了・合格として表示します。本人があとから全問を解くか合格すると、課題の合格日も本人が合格した日になります。

### 認可・所属（#62）手動確認

- [ ] 未招待 Google ログイン → 招待必要画面（アプリには入れない）
- [ ] 招待後ログイン → 正しい role
- [ ] 未認証で `GET /api/submissions` が 401
- [ ] student で `GET /api/cms/stages` が 403

### コア学習ループの自動スモーク（#64）

ブラウザを使わず、起動中の API に HTTP だけでコア学習ループを 1 本流す E2E スモーク。
CI（`.github/workflows/ci.yml` の `core-loop` ジョブ）でも同じものが回る。

```bash
bun run dev:api      # ターミナル 1（migrate / seed 済みであること）
bun run smoke:core   # ターミナル 2
```

検証内容（43 ステップ）: ステージ作成 → 公開（draft は受講者に見えないことも確認）→
**受講者による自己開始**（割当が無くても道に星が出て「次の一歩」の候補になること / 開始が冪等で
期限も必須も付かないこと / 存在しない星は汎用文言の 400 / 管理者も自分で開始できる / 退役した割当 API
`POST /api/enrollments`・`/bulk`・プリセット適用が 410 を返すこと）→
割当プリセットの定義（同名の 409 / 退役した名前の再利用 / 教材削除で空になったプリセットの自動退役）→
レッスン進捗とクイズ・復習 → CMS の `assignment` レッスンの提出（同じ課題の 2 件が別々に保存されること）→
添削キュー表示 → 受講者による添削の 403 → 添削確定 → 通知と本人による結果の確認 →
修了条件の充足 → 修了証の自動発行（受講者の手動発行は 403 / staff 再発行のべき等性・未認証での検証）→
合格の取り消しと再合格に伴う修了証の更新 → 監査ログ記録の確認 → 後片付け。

認証は OAuth を通さず、`apps/api/.dev.vars` の `AUTH_JWT_SECRET` で seed ユーザーの JWT を
直接発行する（`SMOKE_BASE_URL` / `SMOKE_LEARNER_ID` などで上書き可）。
作成したステージと受講登録は最後に削除するが、提出物に削除 API がないため
`[smoke]` 付きの提出が 2 件残る（添削確定済みなのでキューには出ない）。

### コア学習ループ（#61）手動 E2E

UI を含めた確認。API レベルの検証は上記のスモークで代替できる。

前提: `dev:api` + `dev`、Google ログイン、必要なら admin 昇格。
受講登録は **学習者が自分で作る**（Phase 3b で管理者の割当は廃止）。

- [ ] Admin がステージを公開し、受講者がレッスンを開ける
- [ ] 受講登録が 0 件の学習者のホームに「学びの地図へようこそ」（プレースメント）が出て、
      ツリーの星の「ここから始める」を押すとそのステージが進行中になる（「あとで選ぶ」で閉じられる）
- [ ] ホームの「ステージの道」／スキルツリーで、解放済みの星から「ここから始める」で開始できる
      （ロック星・霧より先の星には出ない。旧腕試しで開いたステージも始められる）。
      管理者による前提の免除は 2026-12 に廃止 (migration 0116)。受講登録済みのステージは前提が未完了でも続けられる。
- [ ] スキルツリーで、実施できる星は名前がくっきり見え、1 歩先のロック星は名前がぼやけ（アイコンなし・解放条件を表示）、2 歩先は星が無く線だけが薄れて消え、
      3 歩以上先は何も出ない（開発者モードの FAB をオンにすると全部出る）
- [ ] Admin の「受講状況」画面が読み取り専用で、誰がどのステージをいつ開始したかを一覧・CSV 出力できる
      （割当・一括割当・プリセット適用のボタンが無いこと）
- [ ] 学習者がレッスン進捗・クイズ・課題提出を実行し、D1 に残る（再ログイン後も見える）
- [ ] 学習者が最後の修了条件を満たすと「ステージクリア！」ダイアログが出て、
      「スキルツリーを見る」で遷移した先に次の星が解放されている
      （修了証ページには自動発行済みの修了証が並び、「発行する」ボタンは無い）
- [ ] 管理者が ReviewQueue から添削確定でき、失敗時はエラートースト（成功時のみ「LMS通知」文言）
- [ ] VS Code で問題の「確認して提出」が通ると提出され、次の問題を開ける
- [ ] 問題の確認が通らないとき「管理者に相談」から送ったファイルと実行結果を、管理者がレビュー画面で読める
- [ ] 学習者 Dashboard / 通知から ReviewResultView で verdict・rubric・行コメント・要約が見える
- [ ] 未受講ステージのクイズは受験できない
- [ ] API 停止時に stages / announcements が fixtures に化けない（#60）
- [ ] 別ブラウザ（またはシークレット）で再ログイン後も進捗・提出履歴が見える

### デモ専用（モック単体）

`VITE_SERVER_URL` を空のまま `bun run dev` だけ起動すると、fixtures とモックログインで UI を試せる。
バックティック (`` ` ``) の Tweaks パネルでロール切替可能。状態は `localStorage` の `lms_state`。

**日常開発・ #58 以降の作業には使わない。** 障害調査や API なしの画面確認用のデモ経路である。

ロール別の画面一覧（参考）:

- **受講者 (Learner)** — ダッシュボード / ステージ一覧 / レッスン視聴 / Q&A / 修了証
- **管理者 (Admin)** — KPIダッシュボード / レビュー / AI下書き付き添削エディタ / 成績台帳 / ユーザー / ステージ管理 / 監査ログ

### Cloudflare R2 (教材配信・アップロード)

1. R2 バケット `stella-materials-public` は `apps/api/wrangler.toml` の `[[r2_buckets]]` で Workers にバインド済み。
   未作成の場合は Dashboard または `wrangler r2 bucket create stella-materials-public` で作成する。
2. Dashboard → R2 → バケット → **Settings** で **Public Development URL** (`r2.dev`) または
   **Custom Domain** を有効化し、 公開ベース URL を `VITE_MATERIALS_BASE_URL` に設定する
   (例: `https://pub-xxxx.r2.dev`)。
3. 教材の正本は `packages/content/stages/`。画像は `main` への push で R2 に配置される。
4. 既存オブジェクトを R2 へ移送する（必要なら）。

seed 教材パスは `tenant/ses/courses/{stageUuid}/...` 形式 (`courses/` は改名前からの R2 キーで、値は変えていない)。オブジェクトが R2 に無いと再生は失敗する。同キーへの教材の配置を確認する。

#### 孤児オブジェクトの棚卸し・掃除（#64）

教材の差し替えや削除時の R2 削除失敗（best-effort）で、DB から参照されない実体が残ることがある。

```bash
bun run r2:orphans              # 棚卸しのみ（既定・削除しない）
bun run r2:orphans -- --delete  # 一覧に出た孤児を削除
```

API の保守エンドポイント（`GET /api/admin/r2/orphans` / `POST /api/admin/r2/orphans/cleanup`、
`admin`）の薄いラッパ。1 リクエストの走査件数には上限があり、超える場合は
`next_cursor` を返す（CLI はカーソルを辿って全件走査する）。分割走査になったときは
「DB 行に対する実体なし判定」だけスキップする（そのページに出なかっただけの参照と区別できないため）。
走査・削除とも保存済みの `tenant/ses/` 配下に限定し、
参照判定にはレッスンの動画・スライド（`lessons.video_path` / `pdf_path`）も含める。DB に行があるのに実体が無いパスも併せて報告する。
削除は監査ログ（`r2_orphan_cleanup`）に残る。

本番に対して実行する場合は `API_BASE_URL` と、admin の JWT を `ADMIN_TOKEN` に渡す
（未指定ならローカルの `.dev.vars` から `seed-admin` の JWT を発行する）。

### 管理者レビュー (Issue #8)

CMS の `assignment` 型レッスンからのコード提出は、管理者のレビューキューに表示されます。
課題の問題から「管理者に相談」で送ったファイルと実行結果も、管理者がキューから確認できます。

- DB 永続化 (D1 設定時): `submissions` テーブル (`/api/submissions` 経由、 ログインが必要)

### レッスン進捗の永続化 (Issue #21)

レッスン視聴進捗 (動画の視聴秒数 / スライドの閲覧ページ / 完了フラグ) を保存します。

- デモ専用 (`VITE_SERVER_URL` 未設定): `localStorage` キー `lms_lesson_progress`
- DB 永続化 (D1 設定時): `lesson_progress` テーブル (`/api/lesson-progress` 経由、 ログインが必要)。
  ログイン中はサーバから進捗を取り込み (端末間は updated_at による Last-Write-Wins でマージ)、 以降の更新を自動 upsert します。
  管理者はアプリ層の認可により進捗を read できます (可視化 UI は別 Issue)。

### 学習アクティビティ (Issue #73)

`lesson_progress` はレッスンごとの最終状態しか持たないため、日別の学習履歴は
`study_activity` テーブル (`user_id` / `date` / `watched_sec` / `completed_lessons`) に別途積みます。

- `POST /api/lesson-progress` の upsert 時に、サーバが「反映前後の差分」
  (視聴秒数の増分 / 未完了 → 完了に変わったレッスン数) を当日分へ加算します。
  進捗と日別ログは D1 の batch で 1 トランザクションにまとめて書きます。
- 日付境界はアプリ基準 TZ (Asia/Tokyo) で切ります (`@stella/shared/study/activity`)。
- `GET /api/study-activity/mine?days=14` が欠損日を 0 埋めした系列と連続学習日数を返し、
  受講者ダッシュボードの「週間学習時間」チャートと「連続学習」KPI がこれを描画します。
  受講者は自分のログのみ参照できます。

### 成績台帳と修了証 (Issue #26)

ステージの **修了基準** (全レッスン完了 / 小テスト合格 / 課題 pass) を満たすと修了と判定し、
**修了証 (certificates)** を実データで発行・検証できます。

- ステージ編集画面 (管理者) の「修了基準」で、 必須にする条件と自動発行の可否をトグルできます。
- 自動発行が許可されたステージは、 修了条件を満たした時点で**サーバが自動的に修了証を発行**し、
  受講登録を completed にします (レッスン完了の同期 / 小テスト合格 / 課題の合格確定がトリガ)。
  クリア時は画面にダイアログが出て、 スキルツリーで解放された次のステージへ誘導します。
- 管理者は **成績台帳** (サイドバー → 成績台帳) で受講者ごとの達成状況を確認し、
  基準達成者へ修了証を承認発行できます (講師承認ステージはこちらが唯一の発行経路)。
- 受講者の **修了証** 一覧 (`/certificates`) は、発行済み・発行待ち・修了まであと少しを表示します。
  受講者の達成状況は `GET /api/certificates/completions` で一度に取得します (受講者による手動発行は廃止)。
- 詳細 (`/certificates/<id>`) では、証書だけを A4 横で印刷でき、印刷画面から PDF に保存できます。
  検証用のリンクのコピーと LinkedIn の資格欄への追加もできます。修了の内容は発行時の記録です。
- 公開検証ページは **ログイン不要**で `/verify/<CODE>` から到達し、真正性を確認できます
  (古い `/?cert=<CODE>` は転送されます)。検証は匿名エンドポイント `GET /api/certificates/verify/:code` 経由で、
  公開して良い情報のみ返し、有効なときだけ発行時の記録から修了の内容も返します。
- DB 永続化 (D1 設定時): `certificates` テーブル + 判定/発行/匿名検証 (`/api/certificates/*`)。
  デモ専用 (`VITE_SERVER_URL` 未設定) では修了証ページが静的デモ表示にフォールバックします。

### レポート (Issue #75)

管理画面サイドバーの **レポート** は、 期間を指定して明細を CSV に書き出す横断エクスポートです
(KPI ダッシュボード #28 の「今の状態」、 成績台帳 #26 の「ステージ単位の一覧」とは別の用途)。

- 種別: **受講状況** (受講登録ごとの進捗 / 期限 / 完了) · **成績** (小テスト受験 + 課題提出) ·
  **修了証** (発行済み一覧) · **監査** (操作証跡)。
- 期間: 今月 / 先月 / 直近30日 / 直近90日 / 年初来 / 全期間 / 日付指定。
  日付境界はアプリ基準 TZ (Asia/Tokyo) で切ります。
- 画面はプレビュー (先頭 200 件) を表示し、「CSV出力」は条件に一致する全件をページングで取得します。
  列定義は `@stella/shared/admin/reports` に集約しており、 プレビュー表と CSV は同じ変換を通ります。
- API: `GET /api/reports/:type?from=&to=&limit=&offset=` (from/to は ISO 日時 または `YYYY-MM-DD` · inclusive。
  日付だけを渡した場合はアプリ基準 TZ の日境界として解釈します)。
  `admin` のみ。
- 件数 (`total`) は各テーブルの `COUNT` で数えるため、 取得上限で明細が欠けることはありません
  (成績は小テストと課題を提出日時で併合するため、 ページ確定に必要な分だけ各表から読みます)。
- 出力は **CSV のみ** です (Issue #75 の受け入れ基準に合わせたスコープ。 Excel 形式は未対応)。
- デモ専用 (`VITE_SERVER_URL` 未設定) では実データが無いため、 デモ行は出さず案内のみ表示します。

### 提出コードの書き方の確認

テストを通過し、問題の書き方の条件に合わない提出を Anthropic の `claude-sonnet-5-6` で確認します。
ローカルで利用するときは `apps/api/.dev.vars` に `ANTHROPIC_API_KEY` を設定します。キーがない場合は「AI の確認なし」で完了します。
本番では GitHub Actions がキーを Worker Secret に同期します。接続先とモデルの設定は [AI レビューのプロバイダー](docs/ai-review-providers.md) を参照してください。

## デザイントークン

`apps/web/src/index.css` の `:root` に生トークン、 `@theme inline` で Tailwind ユーティリティに射影。

- Surface: warm off-white `oklch(98.5% 0.004 85)`
- Ink: near-black `oklch(22% 0.01 260)`
- Brand: deep indigo `oklch(46% 0.15 265)`
- Typography: Inter + Noto Sans JP + JetBrains Mono

## ロードマップ

| Phase | 内容 | Issue |
|---|---|---|
| **P0** | monorepo化 + js-review-prototype取り込み + 教材ストレージ | #2 |
| **P1** | 教材閲覧 (PDFスライドビューア + 動画プレイヤー + 進捗) | #3 |
| **P2** | コード演習統合 (VS Code 拡張 + AI チャット〔廃止〕) | #4 |
| **P3** | 講師添削ワークフロー (提出 → AI下書き → ルーブリック採点 → 確定) | #8 |
| **P5** | 教材管理 — 管理者がステージ・課題の詳細を確認 (教材の編集はリポジトリ) | #10 |

## デプロイ

**通常のデプロイは GitHub Actions が自動実行する**（手動 `wrangler` ではない）。
`pull_request` は `ci.yml` が lint/typecheck/test/build を検証ゲートとして実行し、
`main` への push は `deploy.yml` が同じ検証 → 教材の変更判定 → 教材画像の R2 アップロード → D1 migrate(remote) → API デプロイ → D1 seed(remote) → Web デプロイを直列実行する。seed は教材ファイルを正本として D1 を upsert / prune する。教材もスキーマも変わっていない push では教材まわり（画像 / PDF / seed）を丸ごと飛ばす。
GitHub リポジトリの Secrets（`CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`）と
Variables（`VITE_SERVER_URL` / `VITE_MATERIALS_BASE_URL`）の設定が必要。
詳細（ワークフロー一覧・必須チェック設定・OAuth Console 手順・失敗時の再デプロイ）は
[`docs/ci-cd.md`](docs/ci-cd.md) を参照。

Phase C の初回切替は [インフラ移行手順](docs/stella-infrastructure-migration.md) に従う。
全セッションが失効するため、告知とメンテナンス中の D1 / R2 移行を済ませてからマージする。
本番 API は公開 URL を持たず、Web のオリジン `https://stella.saedgewell.workers.dev` の `/api/*` から呼ぶ。

Deploy は教材処理の前に `bun run deploy:prepare` を実行し、`stella-db` の実 ID を取得する。
Git 上のゼロ UUID はローカル専用で、本番デプロイには使わない。
障害復旧で remote コマンドを直接実行するときも、`CLOUDFLARE_*` と `VITE_*` を設定し、
リポジトリルートで `deploy:prepare` を先に実行する。復旧手順は `docs/ci-cd.md` を参照。

**環境変数 / Secrets**

| 名前 | 種別 | 用途 |
|---|---|---|
| `AUTH_JWT_SECRET` | Secret | JWT 署名 (必須) |
| `GOOGLE_CLIENT_ID` | var / Secret | Google OAuth クライアント ID |
| `GOOGLE_CLIENT_SECRET` | Secret | Google OAuth シークレット |
| `ANTHROPIC_API_KEY` | Secret | Anthropic API |
| `DB` | D1 binding | データベース (`wrangler.toml`) |
| `MATERIALS_BUCKET` | R2 binding | 教材メディアの保守・ステージ削除時の旧添付の削除 |
| `ALLOWED_ORIGINS` | var | CORS 許可オリジン |

### バックエンド — 完全 Cloudflare

- **D1** — LMS データ
- **Workers** — API + Google OAuth 認証
- **R2** — 教材ファイル
- **Workers (Static Assets)** — フロント

詳細: [`docs/cloudflare-stack.md`](docs/cloudflare-stack.md)
