import { inArray, notInArray, type SQLWrapper, sql } from "drizzle-orm";

/** D1 の上限を避けるため、ID 一覧を JSON 1 個で渡し、json_each で展開する。 */
export function inIds(column: SQLWrapper, values: readonly (string | number)[]) {
  if (values.length === 0) return sql`0`;
  return sql`${column} in (select value from json_each(${JSON.stringify(values)}))`;
}

/** 除外する ID も json_each で展開し、配列の長さにかかわらずバインドを 1 個にする。 */
export function notInIds(column: SQLWrapper, values: readonly (string | number)[]) {
  if (values.length === 0) return sql`1`;
  return sql`${column} not in (select value from json_each(${JSON.stringify(values)}))`;
}

/** サブクエリが返す行を IN の候補にする。バインド数は行数に依存しない。 */
export function inSubquery(column: SQLWrapper, subquery: SQLWrapper) {
  return inArray(column, subquery);
}

/** サブクエリが返す行を NOT IN で除外する。バインド数は行数に依存しない。 */
export function notInSubquery(column: SQLWrapper, subquery: SQLWrapper) {
  return notInArray(column, subquery);
}
