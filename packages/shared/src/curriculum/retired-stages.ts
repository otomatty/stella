/** 退役した教材と旧デモのステージ。引き継ぐ slug は含めない。
 * 安定 UUID だけを削除し、CMS の別 ID のステージは残す。
 * seed (`export-seed-sql.ts`) がこの一覧のステージを消す。 */
export const RETIRED_STAGES: ReadonlyArray<{ tenantId: string; slug: string }> = [
  // 開発ラボG 第1部は章別の10ステージと任意の発展問題へ分割 (2026-11)。
  { tenantId: "ses", slug: "devlab-ts-prework" },
  // 開発ラボG の発展問題は各章のステージの最後の単元へ移した (2026-11)。
  { tenantId: "ses", slug: "devlab-ts-extra" },
  { tenantId: "ses", slug: "it-basics" },
  { tenantId: "ses", slug: "modern-css-basics" },
  { tenantId: "ses", slug: "page-composition-basics" },
  { tenantId: "ses", slug: "typescript-basics" },
  { tenantId: "ses", slug: "typescript-node-basics" },
  { tenantId: "ses", slug: "node-basics" },
  { tenantId: "ses", slug: "db-design-basics" },
  { tenantId: "ses", slug: "cli-basics" },
  { tenantId: "ses", slug: "git-basics" },
  { tenantId: "ses", slug: "fetch-api-basics" },
  { tenantId: "ses", slug: "npm-build-basics" },
  { tenantId: "ses", slug: "web-a11y-basics" },
  { tenantId: "ses", slug: "frontend-testing-basics" },
  { tenantId: "ses", slug: "rest-api-basics" },
  { tenantId: "ses", slug: "web-security-basics" },
  { tenantId: "ses", slug: "docker-basics" },
  { tenantId: "ses", slug: "cicd-basics" },
  { tenantId: "ses", slug: "linux-ops-basics" },
  { tenantId: "ses", slug: "observability-basics" },
  // AI駆動開発の島 (2026-10)。Anthropic認定資格の島に置き換え、教材は作り直す。
  { tenantId: "ses", slug: "ai-fluency-basics" },
  { tenantId: "ses", slug: "claude-chat-basics" },
  { tenantId: "ses", slug: "claude-code-basics" },
  { tenantId: "ses", slug: "claude-code-skills" },
  { tenantId: "ses", slug: "claude-code-team" },
  { tenantId: "ses", slug: "claude-cowork-basics" },
  // オーナー決定で C# の基礎と C# の島を退役 (2026-12-03、#428)。
  { tenantId: "ses", slug: "csharp-foundations" },
  // オーナー決定で基本情報技術者試験の2ステージと情報処理資格の島を退役 (2026-12-04)。
  { tenantId: "ses", slug: "fe-kamoku-a" },
  { tenantId: "ses", slug: "fe-kamoku-b" },
  { tenantId: "ses", slug: "web-fundamentals" },
  { tenantId: "ses", slug: "ciso-basic" },
  { tenantId: "ses", slug: "react-intro" },
  { tenantId: "coach", slug: "safety-1" },
  { tenantId: "coach", slug: "comm-1" },
  { tenantId: "coach", slug: "first-aid" },
];
