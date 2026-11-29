/** SQL 文に含まれる複合 SELECT のうち、最も多い項数を返す。 */
export function maxCompoundSelectTerms(sql: string): number {
  // 文字列・識別子・コメントの中にある括弧や演算子を読み飛ばす。
  const tokens =
    /--[^\r\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"|`(?:``|[^`])*`|\[[^\]]*\]|[();]|\b(?:union|intersect|except)\b/gi;
  const termsAtDepth = [1];
  let max = 1;
  for (const [token] of sql.matchAll(tokens)) {
    switch (token.toLowerCase()) {
      case "(":
        termsAtDepth.push(1);
        break;
      case ")":
        termsAtDepth.pop();
        break;
      case ";":
        termsAtDepth[0] = 1;
        break;
      case "union":
      case "intersect":
      case "except": {
        const depth = termsAtDepth.length - 1;
        const terms = (termsAtDepth[depth] ?? 1) + 1;
        termsAtDepth[depth] = terms;
        max = Math.max(max, terms);
        break;
      }
    }
  }
  return max;
}
