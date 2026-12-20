/**
 * 教材の解答例が実際に使っている操作を PostgreSQL の構文木から拾う。
 * 受講者の解答は実行結果で判定する。ここで選んだ構文は受講者には要求しない。
 */
import { loadModule, parseSync, scanSync } from "libpg-query";
import { irregularSpaces } from "../../src/starter-whitespace-check.js";

export const prepareSqlParser = loadModule;

/** SQLの区切りに紛れた空白だけを指摘する。日本語の題名・値・引用した列名はそのまま保つ。 */
export function sqlStarterWhitespaceIssues(sql: string): string[] {
  const spaces = [...irregularSpaces(sql)];
  if (!spaces.length) return [];
  const literals = scanSync(sql).tokens.filter(
    ({ tokenName, text }) =>
      tokenName.endsWith("_COMMENT") ||
      ["SCONST", "USCONST", "UIDENT"].includes(tokenName) ||
      (tokenName === "IDENT" && text.startsWith('"')),
  );
  return spaces.flatMap(({ line, column, index, label }) => {
    // PostgreSQLの位置はUTF-8のバイト数。表示する行・列は雛形検査と同じ数え方にする。
    const byte = Buffer.byteLength(sql.slice(0, index));
    return literals.some(({ start, end }) => start <= byte && byte < end)
      ? []
      : [`雛形の${line}行${column}列に${label}があります。SQLの区切りは半角にしてください`];
  });
}

type Json = Record<string, unknown>;
function object(value: unknown): Json {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Json)
    : {};
}
function lastName(value: unknown): string | undefined {
  const name = object(object(Array.isArray(value) ? value.at(-1) : null).String).sval;
  return typeof name === "string" ? name : undefined;
}

export type SqlEvidence = {
  skills: Set<string>;
  columns: Set<string>;
  tables: Set<string>;
  shape: string;
};

const actions: Record<string, string> = {
  InsertStmt: "INSERT",
  UpdateStmt: "UPDATE",
  DeleteStmt: "DELETE",
  CreateStmt: "CREATE TABLE",
  AlterTableStmt: "ALTER TABLE",
  ViewStmt: "CREATE VIEW",
  IndexStmt: "CREATE INDEX",
  ExplainStmt: "EXPLAIN",
  CommonTableExpr: "WITH",
  CaseExpr: "CASE",
  CoalesceExpr: "COALESCE",
  NullTest: "IS NULL",
  SubLink: "副問い合わせ",
};

export function sqlEvidence(sql: string): SqlEvidence {
  const statements = parseSync(sql).stmts ?? [];
  const skills = new Set<string>();
  const columns = new Set<string>();
  const tables = new Set<string>();
  // 位置と文の長さを除くと空白・改行・コメントだけの変更を区別しない。
  const shape = JSON.stringify(statements, (key, value: unknown) => {
    if (["location", "stmt_location", "stmt_len"].includes(key)) return undefined;
    const node = object(value);
    if (Object.hasOwn(actions, key)) skills.add(actions[key]);
    // UNION・EXCEPT などの左右は SelectStmt で包まず、larg / rarg に直接入る。
    if ((key === "SelectStmt" || key === "larg" || key === "rarg") && node.fromClause) {
      skills.add("SELECT");
      if (Array.isArray(node.targetList) && node.targetList.length >= 2) skills.add("複数列");
    }
    if (key === "relname" && typeof value === "string") tables.add(value);
    if (key === "ColumnRef") {
      const column = lastName(node.fields);
      if (column) columns.add(column);
    }
    if (key === "colname" && typeof value === "string") columns.add(value);
    if (key === "IndexElem" && typeof node.name === "string") columns.add(node.name);
    if (key === "cols" && Array.isArray(value)) {
      for (const col of value) {
        const name = object(object(col).ResTarget).name;
        if (typeof name === "string") columns.add(name);
      }
    }
    if (key === "whereClause") skills.add("WHERE");
    if (key === "sortClause") skills.add("ORDER BY");
    if (key === "SortBy" && node.sortby_dir === "SORTBY_DESC") skills.add("DESC");
    if (key === "limitCount") skills.add("LIMIT");
    if (key === "groupClause") skills.add("GROUP BY");
    if (key === "havingClause") skills.add("HAVING");
    if (key === "distinctClause" || (key === "agg_distinct" && value)) skills.add("DISTINCT");
    if (key === "returningClause") skills.add("RETURNING");
    if (key === "over") skills.add("OVER");
    if (key === "partitionClause") skills.add("PARTITION BY");
    if (
      key === "op" &&
      typeof value === "string" &&
      value.startsWith("SETOP_") &&
      value !== "SETOP_NONE"
    ) {
      skills.add("集合演算");
      skills.add(value.slice(6));
    }
    if (key === "JoinExpr") {
      skills.add("JOIN");
      if (node.jointype === "JOIN_LEFT") skills.add("LEFT JOIN");
    }
    if (key === "FuncCall") {
      const name = lastName(node.funcname);
      if (name) skills.add(name.toUpperCase());
    }
    if (key === "Constraint" && typeof node.contype === "string") skills.add(node.contype);
    if (key === "TransactionStmt") skills.add("トランザクション");
    if (key === "BoolExpr") skills.add("複数条件");
    if (key === "A_Expr") {
      const operator = lastName(node.name);
      if (node.kind === "AEXPR_LIKE") skills.add("LIKE");
      if (node.kind === "AEXPR_IN") skills.add("IN");
      if (node.kind === "AEXPR_NULLIF") skills.add("NULLIF");
      if (operator && ["+", "-", "*", "/"].includes(operator)) skills.add("四則演算");
      if (operator && ["<", ">", "<=", ">="].includes(operator)) skills.add("範囲");
    }
    return value;
  });
  return { skills, columns, tables, shape: statements.length ? shape : "" };
}

function common(a: Set<string>, b: Set<string>) {
  return [...a].filter((item) => b.has(item));
}

/** 高度な操作どうしでは、どちらにも SELECT があるというだけで復習関係を認めない。 */
export function sharedSqlSkills(current: SqlEvidence, previous: SqlEvidence): string[] {
  const overlap = common(current.skills, previous.skills);
  const concrete = overlap.filter((skill) => skill !== "SELECT" && skill !== "複数列");
  if (concrete.length) return concrete;
  if (
    overlap.includes("SELECT") &&
    [current, previous].some(({ skills }) =>
      [...skills].every((skill) => skill === "SELECT" || skill === "複数列"),
    )
  )
    return overlap;
  // 更新や表設計の直前には、同じ表と列を使って対象行・型を確認する。
  if (
    common(current.tables, previous.tables).length ||
    (current.skills.has("CREATE TABLE") && previous.skills.has("SELECT"))
  )
    return common(current.columns, previous.columns).map((name) => `列 ${name}`);
  return [];
}
