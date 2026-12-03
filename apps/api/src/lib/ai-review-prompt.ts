export interface CodingRuleText {
  id: string;
  title: string;
  statement: string;
  appliesTo: string;
  introducedIn: string;
  exception: string | null;
}

function renderRules(rules: CodingRuleText[]): string {
  return rules
    .map((r) =>
      [
        `## ${r.id} ${r.title}`,
        `- 規則: ${r.statement}`,
        `- 対象: ${r.appliesTo}`,
        `- 導入: ${r.introducedIn}`,
        ...(r.exception ? [`- 例外: ${r.exception}`] : []),
      ].join("\n"),
    )
    .join("\n\n");
}

/** 共通の規則とステージの規則の本文。プロンプトに入れた形のまま指紋を取る。 */
export function renderRuleBlocks(material: {
  commonRules: CodingRuleText[];
  courseRules: CodingRuleText[];
  courseSlug: string;
}) {
  return {
    common: `# プログラム共通のコーディング規則\n\n${renderRules(material.commonRules) || "(共通の規則はありません)"}`,
    course: `# 講座の追加規則 (${material.courseSlug})\n\n${renderRules(material.courseRules) || "(この講座の追加規則はありません)"}`,
  };
}

/** API 固有の形式を持たないテキスト。キャッシュ位置はアダプターで解釈する。 */
export interface ReviewTextBlock {
  type: "text";
  text: string;
  cacheBoundary?: true;
}

export interface BuiltReviewPrompt {
  system: ReviewTextBlock[];
  messages: { role: "user"; content: ReviewTextBlock[] }[];
}
