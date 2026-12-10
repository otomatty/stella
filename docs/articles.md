# 記事

作成日 2026-12-09 / 状態: 段階 A〜D を実装済み ([本と記事の復習クイズ](reading-review.md) の 8 節の段階 1〜4)

## 1. 位置づけ

ステージにまとめるほどの分量がない知識を、1 本の文章と復習クイズで届けます。2026-12-09 の見直しで、**誰でも書ける**ようにします。書いた人は、公開範囲を「自分だけ (下書き)」「グループ」「全体」から選びます。

```text
教材の重さ
ステージ (単元・課題・前提・修了) ＞ 記事 (1 本の文章と復習クイズ) ＞ お知らせ (読むだけ、復習なし)
```

```text
                ┌──────────── 書く人: 全員 (受講者・管理者) ─────────────┐
 手元 (任意)    │  Web の記事エディター                                  │
 ┌──────────┐  │  ┌──────────┐   ┌──────────┐   ┌──────────────┐    │
 │スキル①    │──┼─▶│ 本文      │   │ 問題      │◀──│スキル②       │    │
 │たたき台   │  │  │ 自分の言葉 │   │ 自分で作る │   │問題の案      │    │
 └──────────┘  │  └────┬─────┘   └────┬─────┘   └──────────────┘    │
                └───────┼──────────────┼──────────────────────────────┘
                        └──────┬───────┘
                               ▼
              🔒 下書き: 作者だけ
              👥 グループ: 選んだグループのメンバー
              🌐 全体: 有効な利用者全員
```

問題の形・採点・復習カード・復習に混ぜる決まりは、本と共通です ([本と記事の復習クイズ](reading-review.md) の 3・5・6 節)。この文書は記事だけの決まりを定めます。

## 2. 決めたこと

決定 (2026-12-09、オーナー決定)。2026-12-08 の「書く人は管理者だけ」「受講者が教材を作ることを前提から外す」「新着は通知ベルで知らせる」を置き換えます。

| 項目 | 決定 |
| --- | --- |
| 書く人 | 有効な利用者全員 (受講者・管理者) |
| 公開範囲 | 下書き (作者だけ)・グループ・全体 |
| 公開前の確認 | 管理者の確認は挟みません。問題のある記事は、読者の報告と管理者の取り下げで扱います |
| グループに出せる人 | そのグループのメンバー全員。管理者はグループごとに記事を止められます (`allow_articles`)。グループを作ったときはオフ。連携 API で作った選考のグループも、管理者がオンにできる |
| 新着の知らせ方 | 通知ベルは使いません。サイドバーの「記事」に未読の数をバッジで出します |
| 本文 | 作者が自分の言葉で書きます。AI で本文を書きません |
| 問題 | 作者が作ります。スキルで問題の案を作り、作者が直して採用できます |
| スキル | 「たたき台」と「問題の案」の 2 つを利用者に配布します |
| XP | 他人の記事のクイズに初めて合格したら 30 XP。XP が付くのは 1 日 3 本まで |
| ポイント | 記事の合格にポイントは付けません (2026-12-08 の決定を保ちます) |

## 3. 状態と公開範囲

### 3.1 状態

| 状態 | 読める人 | 移り方 |
| --- | --- | --- |
| `draft` (下書き) | 作者だけ | 作成時の状態。作者が「公開する」で `published` へ |
| `published` (公開中) | 公開範囲の人と作者 | 作者が「取り下げる」か、管理者が取り下げると `withdrawn` へ |
| `withdrawn` (取り下げ) | 作者だけ | 作者が取り下げたときは、作者が再公開できます。管理者が取り下げたときは、作者は再公開できません (編集と削除はできます) |

管理者は、管理画面で状態を問わずすべての記事を読めます。公開中の記事の内容は、作者がそのまま編集できます。編集は `revision` を 1 つ進めます。

### 3.2 公開範囲 (`audience`)

| 値 | 読める人 |
| --- | --- |
| `app` (全体) | 有効な利用者全員 |
| `groups` (グループ) | `article_groups` で指定したグループのうち、`allow_articles = 1` のグループのメンバー |

- `allow_articles` は、グループを作ったときはオフです。管理者が管理画面でオンにします (連携のグループも同じ)。
- 作者は、自分がメンバーで `allow_articles = 1` のグループだけを選べます。1 本の記事に複数のグループを選べます。
- 作者がグループを抜けても、記事の公開範囲はそのまま残ります。そのグループを公開範囲に足し直すことはできません。
- メンバーがグループを抜けると、そのグループ向けの記事は読めなくなります。記事の復習カードも出題から外します (カードと履歴は残します)。
- 管理者がグループの `allow_articles` をオフにすると、そのグループ向けには新しく出せなくなります。すでに出ている記事も、そのグループのメンバーからは読めなくなります (ほかのグループや全体の範囲は変わりません)。
- グループで隠したメンバー (`group_members.hidden`) も、記事は読めます。隠したメンバーが記事を書くと、作者名が読者に見えます。エディターで注意を出します。

### 3.3 読めるかどうかの判定を 1 か所に置く

判定は `apps/api/src/lib/article-access.ts` にまとめ、次の経路すべてで同じ関数を使います。経路ごとに書き写しません。

| 経路 | 判定 |
| --- | --- |
| 一覧・記事の画面・クイズ・未読の数 | 公開中で、公開範囲に本人が入っている |
| 復習の出題 (`srs-access.ts` の `selectAccessibleCards`) と解答 (`POST /api/srs/answer`) | 同じ条件。今の「公開中かどうか」だけの判定を置き換えます |
| 作者の編集画面 | 作者本人 (状態を問わない) |

```sql
-- 読める公開中の記事 (:me は本人の profiles.id)
a.status = 'published' and (
  a.audience = 'app'
  or exists (
    select 1 from article_groups ag
    join groups g on g.id = ag.group_id and g.allow_articles = 1
    join group_members gm on gm.group_id = ag.group_id and gm.profile_id = :me
    where ag.article_id = a.id
  )
)
```

## 4. 書く流れ

### 4.1 エディター

受講者のサイドバーの「記事」から `/articles/new` と `/articles/mine` (自分の記事) を開きます。

1. 題・要約・要点・本文 (Markdown)・タグを書きます。左に入力欄、右にプレビューを出します。
2. 問題を作ります。1 問ずつ入力するか、スキル②が出した JSON を「問題を貼り付ける」に貼ります。貼った問題も、1 問ずつ直してから採用します。
3. 公開範囲を選び、「公開する」を押します。

下書きは、問題が 0 問でも保存できます。公開するときだけ、次をすべて確かめます。

- 形式の上限 (4.3 節)。
- たたき台の目印 `〔ここに書く〕` が本文に残っていないこと。
- 作者が「本文は自分の言葉で書きました」にチェックしたこと (`own_words_confirmed_at` に日時を残す)。

AI が書いたかどうかは、サーバーでは判定できません。スキルの作り (4.2 節) と、公開時の確認・書き方の案内で担保します。

同時に 2 つの画面で編集したときは、読み込んだときの `revision` を送り、現行と違えば 409 を返します。

### 4.2 配布するスキル

旧スキル `stella-article` は、本文を整えて取り込み用ファイルを作りました。本文を AI が書くことになるので、退役させました (2026-12-09)。代わりに次の 2 つを配ります。

| スキル | 入力 | 出力 | しないこと |
| --- | --- | --- | --- |
| ① `stella-article-outline` (たたき台) | テーマ・読者・手元のメモ | 見出しの案、各節で答える問い、想定する読者。各節の本文の位置に `〔ここに書く〕` を置いた Markdown | 本文の文章を書かない。メモの文を言い換えて本文にしない |
| ② `stella-article-quiz` (問題の案) | 作者が書いた本文 | 問題の JSON (`{"questions": [...]}`)。共通の問題の形 ([reading-review.md](reading-review.md) の 3 節) に従う | 本文に無い事実を問わない。本文を書き換えない |

- ②は、同梱の検査スクリプトで問題の形を確かめてから渡します。旧スキルの検査を引き継ぎ、`article-quiz.mjs` で検査します。
- どちらのスキルも、本文に社外秘・個人情報・認証情報が無いかを確かめます。見つけたときは、その箇所を引用せずに伝えて作業を止めます。旧 `stella-article` の「守ること」を引き継ぎました。
- 配布: `apps/web/vite-plugins/pack-article-skills.ts` がビルドのたびに zip を作り、`/skills/<名前>.zip` で配ります。Web の静的ファイルとして出します。エディターに「スキルを入手」のリンクを置き、Claude アプリへの入れ方を案内します。同じ配信元からの読み込みなので、CSP に配信元を足す必要はありません。
- 置き場所: `.claude/skills/stella-article-outline/` と `.claude/skills/stella-article-quiz/`。

### 4.3 形式の上限

2026-12-08 の上限を保ちます。

| 項目 | 上限 |
| --- | --- |
| 題 | 1〜200 文字 |
| 要約 | 1〜300 文字 |
| 要点 | 3〜5 個、各 1〜200 文字 |
| 本文 | 1〜20,000 文字 (Markdown) |
| タグ | 0〜10 個、各 1〜30 文字、重複不可 |
| 問題 | 3〜10 問 (共通の問題の形) |

画像・リンク・生の HTML は描きません (`ExplanationMarkdown` の `skipHtml` と `disallowedElements`)。画像の記法は、今と同じく形式の誤りにします。

### 4.4 投稿の上限

1 人あたりの上限を置きます。数は運用を見て見直します。

| 項目 | 上限 |
| --- | --- |
| 下書きと取り下げの記事 | 合わせて 20 本 |
| 公開 (初めて公開した回数) | 日本時間の 1 日 5 本 |

## 5. 作者と権限

| 操作 | 作者 | 管理者 | ほかの利用者 |
| --- | --- | --- | --- |
| 下書きを読む・編集する | ○ | 読むだけ | × |
| 公開・公開範囲の変更 | ○ | × | × |
| 取り下げ | ○ | ○ (理由を付ける) | × |
| 削除 | ○ | ○ | × |
| 報告 | × | × | ○ (読める記事だけ) |

- 作者は `articles.author_id` です。編集・削除の API は、作者が本人であることを UPDATE / DELETE の条件で確かめます。旧取り込みは `package_id` の upsert で作者を確かめていなかったので、この経路は退役させました (8.2 節)。
- 作者を消すと、記事も消えます (`author_id` の CASCADE)。ほかの人の進み具合・受験記録・復習カードも CASCADE で消えます。期が終わったら応募者のデータを消す、という受講者の削除の方針に合わせます。
- 監査ログには、管理者の取り下げ (`article_withdraw`。理由は文字数だけ)・報告の解決 (`article_reports_resolve`)・削除を残します。過去の `article_publish`・`article_unpublish` はラベルだけ残します。作者自身の操作は監査ログに残しません (記事の行の日時と `revision` で追えます)。

### 5.1 報告

- 読者は「問題を報告」から理由 (500 文字まで) を送ります。1 人が同じ記事に送れるのは 1 回です。
- 管理画面「記事」に、全記事を出します。未解決の報告のある記事を、報告数の多い順に先頭へ並べます。管理者のサイドバーの「記事」に、未解決の報告のある記事の数をバッジで出します (通知ベルは使いません)。
- 管理者ができるのは次の 2 つと削除だけです。公開・下書きに戻す操作は作者のもので、管理者にはありません。
  - **取り下げ**: 公開中の記事に、理由 (1〜500 文字) を付けて取り下げます。理由は作者に表示されます。取り下げた管理者のアカウントを消しても、理由が残る限り作者は公開し直せません。その記事の未解決の報告は同じ操作で解決済みになります。
  - **問題なしとして閉じる**: 取り下げずに、未解決の報告を解決済みにします。
- 解決済みの報告も残します。同じ人が同じ記事をもう一度報告することはできません。
- 報告者を消すと、その報告も消えます。報告者の名前は管理者には見えますが、作者には見せません。

## 6. 新着の知らせ方 (未読のバッジ)

通知ベルの `article_published` は使いません。新しい記事を公開しても、通知を作りません。

| 項目 | 決まり |
| --- | --- |
| 数える記事 | 本人が読める公開中の記事のうち、本人が作者でなく、まだ開いていない (`article_progress.opened_at` が無い) もの |
| 数える期間 | 公開日時が「本人のアカウントの作成日時」と「30 日前」の遅いほう以降のもの。古い記事が大量に未読として数えられるのを防ぎます |
| 表示 | 受講者のサイドバーの「記事」に数字のバッジ (今の `SidebarMenuBadge`)。100 以上は「99+」 |
| 取り直し | 画面の移動ごと。「特訓」の数と同じ扱い |
| API | `GET /api/articles/unread-count` → `{ "count": 3 }` |

一覧 (`/articles`) では、数えた記事に「新着」の印を付けます。すでにある `article_published` の通知は消さず、通知センターの表示 (`NotificationCenter.tsx`) も残します。

## 7. クイズ・復習・XP

| 項目 | 他人の記事 | 自分の記事 |
| --- | --- | --- |
| クイズ | 採点し、受験と進み具合を記録します | 採点だけ返します (「試しに解く」)。受験・進み具合・復習カードを記録しません |
| 復習カード | 共通の決まりで作ります | 作りません |
| XP | 初めて合格したら 30 XP。XP が付くのは日本時間の 1 日 3 本まで | 付きません |
| 学習ログ (`study_activity`) | 初めて合格したら 1 件 (1 日の上限なし) | 付きません |
| 合格の印 | 付けます | 付けません |

XP は今と同じく件数から計算します (`apps/api/src/lib/skill-map-data.ts`)。記事の分は、作者が本人でない合格を日本時間の日ごとに数え、1 日 3 本で切ってから合計します。

```sql
select coalesce(sum(min(n, 3)), 0) from (
  select count(*) as n from article_progress p
  join articles a on a.id = p.article_id
  where p.user_id = :me and p.passed_at is not null
    and (a.author_id is null or a.author_id <> :me)
  group by date(p.passed_at / 1000 + 9 * 3600, 'unixepoch')
)
```

- 本の章の合格 (30 XP) は、今までどおり上限なしで数えます。`passedReadingQuizzes` は本の章と記事の分を分けて数えてから足します。
- 記事が消えると、その合格の XP も消えます。今と同じ扱いです。

## 8. データと API

### 8.1 表の変更

| 表 | 変更 |
| --- | --- |
| `articles` | `author_id` (`profiles` を参照、削除時 CASCADE、NULL 可)・`audience` (`app` / `groups`、既定 `app`)・`withdrawn_by` (`profiles` を参照、削除時 SET NULL)・`withdraw_reason` (500 文字まで)・`own_words_confirmed_at` を足します。`created_by` は使わなくなります |
| `article_groups` (新規) | `article_id` (CASCADE)・`group_id` (CASCADE)。主キーは 2 列の組。`group_id` に索引を付けます |
| `groups` | `allow_articles` (0 / 1、**既定 0**) を足します |
| `article_reports` (新規、migration 0125) | `article_id` (CASCADE)・`reporter_id` (CASCADE)・`reason` (1〜500 文字)・`resolved_at`・`created_at`。主キーは (`article_id`, `reporter_id`)。`reporter_id` と (`resolved_at`, `article_id`) に索引 |

- `author_id` は `ALTER TABLE ADD COLUMN` で足します。D1 は外部キーを常に有効にするので、`articles` を作り直すと進み具合・受験記録・復習カードが CASCADE で消えます。そのため作り直しません。既存の行は `created_by` の値を写します。作成者が消えて `NULL` の記事は、作者のいない記事は、管理者が閲覧・取り下げ・削除できます (編集の API は作者本人しか通りません)。
- 下書きの問題は 0 問でも保存できます (今の `questions` 列は `NOT NULL` の JSON なので `[]` を入れます)。
- 既存の記事は `audience = 'app'` のまま残ります。

### 8.2 API

| 対象 | API | 動き |
| --- | --- | --- |
| 全員 | `GET /api/articles` | 読める公開中の記事。各項目に `isNew` を足します。作者名を足します |
| 全員 | `GET /api/articles/unread-count` | 未読の数 (6 節) |
| 全員 | `GET /api/articles/mine` | 自分の記事 (全状態) |
| 全員 | `POST /api/articles` | 下書きを作ります |
| 作者 | `GET /api/articles/:id/edit` | 正解を含む編集用の内容 |
| 作者 | `PATCH /api/articles/:id` | 内容・公開範囲・状態を変えます。`revision` が現行と違えば 409 |
| 作者・管理者 | `DELETE /api/articles/:id` | 削除します |
| 読める人 | `GET /api/articles/:id` | 今と同じ。作者は下書きも読めます |
| 読める人 | `POST /api/articles/:id/quiz` | 今と同じ。作者は記録しません (7 節) |
| 読める人 (作者以外) | `POST /api/articles/:id/report` | `{ reason }` (1〜500 文字) で報告します。2 回目は 409。`GET /api/articles/:id` は `reported` を返します |
| 管理者 | `GET /api/admin/articles` | 全記事 (状態を問わない)。作者名・公開範囲・グループ名・未解決の報告の数 (`openReports`)。報告のある記事が先頭 |
| 管理者 | `GET /api/admin/articles/report-count` | 未解決の報告のある記事の数 |
| 管理者 | `GET /api/admin/articles/:id` | 状態・公開範囲を問わず、正解つきの問題と報告の一覧を返します |
| 管理者 | `PATCH /api/admin/articles/:id` | `{ action: "withdraw", reason }` で取り下げ (公開中だけ。報告も解決)。`{ action: "resolve" }` で報告を問題なしとして閉じます |
| 管理者 | `DELETE /api/admin/articles/:id` | 削除します |
| 管理者 | `PATCH /api/admin/groups/:id` | `allowArticles` を足します。連携のグループでも変更できます |

管理者の `POST /api/admin/articles/import` は退役させました (2026-12-09)。

## 9. 段階

| 段階 | 内容 | D1 |
| --- | --- | --- |
| A | 読める範囲の判定 (`article-access.ts`) を一覧・画面・クイズ・復習に入れる。通知ベルを止め、未読のバッジを出す。実装済み | `articles` の列、`article_groups`、`groups.allow_articles` |
| B | 記事エディターと作者の API。投稿の上限。自分の記事のクイズを記録しない。XP の 1 日 3 本。実装済み | なし |
| C | スキル 2 つと配布。`stella-article` と管理者の取り込みを退役。実装済み | なし |
| D | 報告と管理画面の見回り。実装済み | `article_reports` (migration 0125) |

段階 A の時点では書くのは管理者だけなので、範囲の判定を先に入れても受講者の見え方は変わりません。段階 B で受講者が書けるようになります。

## 10. 未決

| 項目 | 決めること |
| --- | --- |
| 記事からステージへまとめる手順 | タグを目印にまとめるときの手順 (2026-12-08 から持ち越し) |

## 11. 参照

- [本と記事の復習クイズ](reading-review.md) (共通の問題の形は 3 節、復習カードは 5 節、復習に混ぜる決まりは 6 節、これまでの段階は 8 節)
- [グループ機能](groups.md) (表は 3 節、編集の権限は 4 節、仲間への公開は 5 節)
- [本の設計書](books.md) (ポイントと XP の考え方は 7.1 節)
- 今の実装。`apps/api/src/routes/articles.ts`、`apps/api/src/routes/admin-articles.ts`、`apps/api/drizzle/0120_articles.sql`、`packages/shared/src/articles/`
- 復習の出題。`apps/api/src/lib/srs-access.ts`
- XP の計算。`apps/api/src/lib/skill-map-data.ts`、`packages/shared/src/skill-map/xp.ts`
- サイドバーのバッジ。`apps/web/src/components/shell/sidebar-nav.ts`、`apps/web/src/components/shell/AppSidebar.tsx`、`apps/web/src/components/shell/AppShell.tsx`
- 本文の描画。`apps/web/src/components/learner/ExplanationMarkdown.tsx`
- スキル。`.claude/skills/stella-article-outline/`、`.claude/skills/stella-article-quiz/`、`packages/shared/scripts/pack-skill.ts`
- D1 の外部キー。[Foreign keys](https://developers.cloudflare.com/d1/sql-api/foreign-keys/)
- スキルの導入。[Use Skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

## 付録 A. 旧仕様 (2026-12-08、退役済み) の記録

取り込み (`.stellaarticle.json`) と `stella-article` は 2026-12-09 に退役させました。

これは見直し前の旧仕様の記録で、今の仕様ではありません。今の仕様は 3〜8 節です。見直しの実装までの記事の仕様を、[本と記事の復習クイズ](reading-review.md) の 4 節から移したものです (2026-12-09)。

### A.1 形式

1 本を 1 つの JSON ファイルにします。ファイル名は慣習として `<名前>.stellaarticle.json` とし、ファイル全体は UTF-8 で 300,000 バイトまでです。`format` は `"stella-article"`、`version` は `1` です。`id` は UUID です。同じ `id` のファイルを取り込むと、その記事の更新になります。

| 項目 | 内容 |
| --- | --- |
| `title` | 記事の題。1〜200 文字 |
| `summary` | 一覧に出す 1〜2 文。1〜300 文字 |
| `keyPoints` | 要点 3〜5 個。各 1〜200 文字 |
| `body` | Markdown の本文。1〜20,000 文字 |
| `tags` | 0〜10 個。各 1〜30 文字で重複不可。あとで記事をステージにまとめるときの目印 |
| `questions` | 共通の形の問題 3〜10 問 |

本と同じ画像の検査を使います。本文・要約・要点・問題文・選択肢・解説に Markdown の画像の記法を入れると誤りになります。本番の CSP が外部画像の読み込みを止めるためです。画面に生の HTML は描きません。

```json
{
  "format": "stella-article",
  "version": 1,
  "id": "e61ad4d4-28a6-4f26-8d8e-4324bda632e8",
  "title": "ファイル名で版を見分ける",
  "summary": "ファイル名に日付と版を入れ、必要な資料を探しやすくします。",
  "keyPoints": ["日付は年・月・日の順に書く", "版は v1、v2 のように付ける", "名前の付け方をそろえる"],
  "body": "## 名前の付け方\n\n共有する資料は `2026-12-08-meeting-v2.md` のように名付けます。日付を先頭に置くと、名前順で日付を追えます。同じ日の修正では版の番号を増やします。",
  "tags": ["ファイル操作"],
  "questions": [
    {
      "id": "q01",
      "kind": "single",
      "prompt": "日付を名前順で追うには、どの順で書きますか。",
      "options": [{ "label": "年・月・日", "correct": true }, { "label": "日・月・年" }],
      "explanation": "大きい単位から書くと、名前順で日付を追えます。"
    },
    {
      "id": "q02",
      "kind": "single",
      "prompt": "同じ日の資料を v1 から修正しました。次の版は何ですか。",
      "options": [{ "label": "v1" }, { "label": "v2", "correct": true }],
      "explanation": "修正したら版の番号を 1 つ増やします。"
    },
    {
      "id": "q03",
      "kind": "multiple",
      "prompt": "名前に入れると資料の新旧を見分ける手がかりになるものをすべて選びます。",
      "options": [
        { "label": "日付", "correct": true },
        { "label": "版の番号", "correct": true },
        { "label": "ファイルを置いた画面の幅" }
      ],
      "explanation": "日付と版の番号から、いつの何版かが分かります。"
    }
  ]
}
```

### A.2 書く流れと状態

1. 管理者が手元で本文を書きます。
2. Claude のスキル `stella-article` で問題を下書きし、ファイルを検査します。記事と本にはそれぞれ `stella-article` と `stella-book` を使います。
3. 管理画面の「記事」 (`/admin/articles`) にファイルをドロップします。`dryRun` で形式の誤りや更新の内容を確かめます。
4. 新しい記事は下書きとして保存します。内容を読み直し、「公開する」を押します。

Claude Code では STELLA のチェックアウトで `bun run skills:install stella-article` を実行します。Claude アプリでは `bun run skills:pack stella-article` でできる `dist/skills/stella-article.zip` をスキルとしてアップロードします。

リポジトリでは `bun run article`、導入したスキルでは `node <スキルのフォルダー>/scripts/article.mjs` に続けて、次のコマンドを実行できます。

- `new <ファイル> --title <題>` で記事のひな形を作ります。
- `check <ファイル>` で取り込み形式を検査します。
- `preview <ファイル> [--out <ファイル>]` で読み直し用の Markdown を書き出します。

状態は「下書き」「公開中」「取り下げ」です。取り下げると、受講者の一覧・記事の画面・復習から外れます。カードと履歴は残ります。記事を削除すると、カードと復習ログも CASCADE で消えます。

### A.3 データ

| 表 | 内容 |
| --- | --- |
| `articles` | 内部 ID (`id`)・ファイルの UUID (`package_id`、一意)・題・要約・要点 (JSON)・本文・タグ (JSON)・問題 (JSON)・内容のハッシュ (`content_hash`)・状態・公開日時・取り込み回数 (`revision`)・作成者・更新日時 |
| `article_progress` | 記事と利用者の組ごとに、初めて開いた日時・初めて合格した日時・最高点 |
| `article_quiz_attempts` | 記事・利用者・点数・合否・各問の選択と正誤 (JSON)・受験日時 |

記事の URL には内部 ID を使います。本と同じく、問題と選択肢は記事の 1 行に JSON で持ちます。取り込み時に D1 が書く行数を抑えるためです。D1 のバインドは 1 文につき 100 個までです。記事や利用者の削除で、対応する進み具合と受験記録は CASCADE で消えます。

### A.4 API

| 対象 | API | 応答と動き |
| --- | --- | --- |
| 受講者 | `GET /api/articles` | 公開中の記事の題・要約・タグ・公開日と、自分の進み具合を `ArticleSummary[]` で返します |
| 受講者 | `GET /api/articles/:id` | 要点・本文・問題・`contentHash` を `ArticleView` で返し、初めて開いた日時を記録します。正解と解説は採点後に返します |
| 受講者 | `POST /api/articles/:id/quiz` | 公開中の記事の全問を採点し、受験と進み具合を記録します。得点・合否・各問の正誤・正解・解説を `ArticleQuizResult` で返します |
| 管理者 | `GET /api/admin/articles` | すべての状態の記事の一覧を `AdminArticleSummary[]` で返します |
| 管理者 | `POST /api/admin/articles/import` | ファイルを取り込みます。`?dryRun=1` では書き込まず確認結果を `ArticleImportPreview` で返します |
| 管理者 | `PATCH /api/admin/articles/:id` | 公開・取り下げなど、状態を変更します |
| 管理者 | `DELETE /api/admin/articles/:id` | 記事を削除します |

監査ログに取り込み・公開・取り下げ・削除を残します。管理者も、受講者の画面で公開中の記事を読み、クイズを解けます。進み具合は本人の行に記録します。受講者向けの集計は `learnerOnly` を使い、受講者だけを数えます。

### A.5 画面と通知

| 画面 | 表示と操作 |
| --- | --- |
| 受講者のサイドバー | 「記事」から一覧を開きます |
| `/articles` | 記事をカードで並べます。未読・合格の印を出し、タグで絞り込めます |
| `/articles/$articleId` | 要点 → 本文 → 「クイズに進む」。問題は 1 問ずつ出します。全問の回答を送ったあと、各問の解説を出します |
| `/admin/articles` | 一覧・取り込み・公開・取り下げを行います |

初めて公開したとき (更新前の `published_at` が NULL のとき)、有効な受講者 (`role = student` で無効化されていない人) 全員に `article_published` を 1 人 1 通送り、通知ベルに「新しい記事」として出します。押すと `/articles/$articleId` を開きます。通知は `INSERT … SELECT` の 1 文で、状態の更新と同じ batch の先頭に置きます。通知 ID は `article-published:<記事 ID>:<受講者 ID>` で、payload には記事の ID と題だけを入れます。取り込み直し、取り下げ後の再公開、管理者には送りません。
