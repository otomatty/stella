/**
 * 監査ログの操作種別 (action) と日本語ラベル。
 *
 * 監査ログ画面 (#27) とレポートの監査種別 (#75) の双方が同じ語で表示するよう、
 * ラベルはここを唯一の定義とする。 配色などの表示上の属性は画面側に持たせる。
 *
 * API 側 (`apps/api/src/lib/audit.ts`) の `recordAudit()` は `AuditAction` を受け取るため、
 * ここに無い action を記録しようとすると型エラーになる。 記録側とラベル側のズレ
 * (Issue #64 — `role_change` ラベルに対し記録は `user_role_change` だった) を構造的に防ぐ。
 */

const LABELS = {
  integration_request: "連携 API の呼び出し",
  integration_client_create: "連携クライアントの作成",
  integration_client_update: "連携クライアントの変更",
  integration_token_rotate: "連携トークンの再発行",
  group_create: "グループの作成",
  group_update: "グループ設定の変更",
  group_delete: "グループの削除",
  group_members_update: "グループの所属を変更",
  group_peer_name_update: "グループ内の呼び名を変更",
  group_member_hidden_update: "グループのメンバーを仲間から隠す設定を変更",
  group_self_join: "管理者がグループに参加",
  group_self_leave: "管理者がグループから離脱",
  group_weekly_goal: "グループの週次目標を変更",
  group_stages_replace: "グループのステージ設定を変更",
  // 認証
  login: "ログイン",
  // ユーザー管理 (#22)
  user_invite: "ユーザー招待",
  user_role_change: "ロール変更",
  user_books_toggle: "本の利用設定を変更",
  user_disable: "ユーザー無効化",
  user_enable: "ユーザー復帰",
  user_delete: "ユーザーの削除",
  // 記事
  article_withdraw: "記事の取り下げ",
  article_delete: "記事の削除",
  article_reports_resolve: "記事の報告の解決",
  // ステージ (CMS #10)
  // 改名前に記録した `course_*` の行は `DEPRECATED_LABELS` 側で拾う
  // (過去ログの書き換えはしない)。
  stage_publish: "ステージ公開",
  stage_unpublish: "ステージ非公開",
  stage_status_change: "ステージ状態変更",
  stage_delete: "ステージ削除",
  stage_purchase: "ステージをポイントと交換",
  stage_offer_update: "ステージの提供方法を更新",
  stage_offer_delete: "ステージの提供を終了",
  lesson_comment_delete: "動画コメントの削除",
  // 受講登録 (#20)
  //
  // Phase 3b で **割当を廃止** した。 登録を作る入口は受講者の自己開始だけで、
  // 退役した割当の action は `DEPRECATED_LABELS` にある (記録側の型から外して、
  // 「もう記録できない」 を型で担保する)。 更新 / 解除は staff の運用操作として残る。
  placement_pass: "飛び級テスト合格",
  stage_self_start: "ステージの自己開始",
  stage_grants_replace: "Extra ステージの割当",
  stage_grants_guidance_update: "ステージの案内を更新",
  stage_grants_update: "Extra の割り当てを変更",
  enrollment_update: "受講登録の更新",
  enrollment_delete: "受講登録の解除",
  // 割当プリセット (定義の CRUD だけ残置。 適用は退役)
  enrollment_preset_create: "割当プリセットの作成",
  enrollment_preset_update: "割当プリセットの更新",
  enrollment_preset_delete: "割当プリセットの削除",
  // 課題・提出
  reflection_hide: "共有された振り返りを隠す",
  reflection_unhide: "共有された振り返りを表示に戻す",
  task_manual_complete: "課題・問題を完了に変更",
  task_manual_revoke: "課題・問題を未完了に変更",
  // 修了証 (#26)
  certificate_issue: "修了証発行",
  // 合格の取り消しで修了条件が崩れたとき、自動発行の修了証を巻き戻した記録 (PR #288)。
  certificate_reclaim: "修了証の自動取り消し",
  // ストレージ保守 (#64)
  r2_orphan_cleanup: "教材ストレージの孤児削除",
} as const;

/**
 * もう記録されないが、 過去ログには残っている action。
 *
 * course → stage のリネーム (Phase 0) 以前に記録された行は action コードが `course_*`
 * のままで、 書き換えはしない。 ラベルだけ残しておかないと監査画面で生の
 * `course_publish` が並ぶ。 Phase 3b で退役した **割当** の action と、 廃止した
 * 面談対策・スキルシート・殿堂・組織マスタ・テストモード・発見教材の action も同じ扱い。
 * `LABELS` と分けてあるのは、 記録側 (`recordAudit()`) が `AuditAction` で縛られている
 * 以上、 旧 action を再び記録できるようにしないため — 絞り込みの選択肢は
 * `AUDIT_ACTION_FILTER_LABELS` が両方を混ぜて作るので、 定義が 2 か所に割れることもない。
 */
const DEPRECATED_LABELS: Record<string, string> = {
  // 管理者の記事の取り込みは 2026-12-09 に退役した (過去の記録の表示用)。
  article_import: "記事の取り込み (旧)",
  // 管理者による公開・下書きに戻す操作は、取り下げと報告の解決だけに絞った (過去の記録の表示用)。
  article_publish: "記事の公開",
  article_unpublish: "記事を下書きに戻す",
  material_withdraw: "配布資料を配信から外す",
  material_restore: "配布資料を配信に戻す",
  course_publish: "ステージ公開 (旧)",
  course_unpublish: "ステージ非公開 (旧)",
  course_status_change: "ステージ状態変更 (旧)",
  course_delete: "ステージ削除 (旧)",
  // Phase 3b で退役した割当 (今の入口は `stage_self_start`)。
  enrollment_create: "受講登録の割当 (旧)",
  enrollment_bulk_create: "受講登録の一括割当 (旧)",
  enrollment_bulk_delete: "受講登録の一括解除 (旧)",
  enrollment_preset_apply: "割当プリセットの適用 (旧)",
  // 廃止した面談対策 (想定質問・音声・個別回答の型) とスキルシート。
  interview_prep_assign: "面談対策の割当 (旧)",
  interview_tts_generate: "面談対策 質問音声の生成 (旧)",
  interview_question_edit: "面談対策 想定質問の編集 (旧)",
  answer_template_generated: "回答の型の AI 生成 (旧)",
  answer_template_edited: "回答の型の編集 (旧)",
  skill_sheet_upload: "スキルシートのアップロード (旧)",
  skill_sheet_update: "スキルシートの更新 (旧)",
  // 廃止した殿堂 (Phase 5)。辞退・取り下げはもともと記録していない。
  hof_nominate: "殿堂への推薦 (旧)",
  hof_submit: "殿堂への掲載申請 (旧)",
  hof_publish: "殿堂の公開 (旧)",
  hof_close: "殿堂の非公開化 (旧)",
  // 廃止した組織マスタとテストモード。過去の行はラベルのまま読める。
  org_create: "組織作成 (旧)",
  org_update: "組織更新 (旧)",
  test_mode_enable: "テストモード有効化 (旧)",
  test_mode_disable: "テストモード無効化 (旧)",
  discovery_generate: "発見教材の下書き生成",
  discovery_material_edit: "発見教材の内容編集",
  discovery_review: "発見教材のレビュー",
};

/** 記録しうる監査アクション。 記録側・表示側の双方がこの型を共有する。 */
export type AuditAction = keyof typeof LABELS;

export const AUDIT_ACTION_LABELS: Record<AuditAction, string> = LABELS;

/**
 * 監査ログの絞り込み選択肢。 過去ログを引けるよう、 廃止済み action も含む
 * (記録側の型は `AuditAction` のままなので、 新規記録には使えない)。
 */
export const AUDIT_ACTION_FILTER_LABELS: Record<string, string> = {
  ...LABELS,
  ...DEPRECATED_LABELS,
};

/** 既知の action は日本語ラベル、 未知の action は素のまま返す。 */
export function auditActionLabel(action: string): string {
  return (LABELS as Record<string, string>)[action] ?? DEPRECATED_LABELS[action] ?? action;
}
