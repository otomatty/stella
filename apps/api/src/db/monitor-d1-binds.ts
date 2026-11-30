export const D1_BIND_WARN_THRESHOLD = 80;

// SQL に直接書かれた値も伏せる。SQLite では二重引用符も文字列に使える。
// 識別子と番号付きプレースホルダーはまとめて読み、途中の数字を値として扱わない。
const SQL_LOG_TOKENS =
  /(--[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|[xX]?'(?:[^']|'')*(?:'|$)|"(?:[^"]|"")*(?:"|$)|0[xX][\da-fA-F_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?)|[a-zA-Z_\u0080-\uFFFF][\w$\u0080-\uFFFF]*|\?\d+|`(?:[^`]|``)*`|\[[^\]]*\]/g;

const preparedTargets = new WeakMap<D1PreparedStatement, D1PreparedStatement>();

function monitorStatement(statement: D1PreparedStatement, query: string): D1PreparedStatement {
  const monitored = new Proxy(statement, {
    get(target, key) {
      if (key === "bind") {
        return (...params: unknown[]) => {
          if (params.length >= D1_BIND_WARN_THRESHOLD) {
            const preview = query.replace(SQL_LOG_TOKENS, (token, sensitive) =>
              sensitive === undefined ? token : "?",
            );
            console.warn("[d1-binds]", { count: params.length, sql: preview.slice(0, 200) });
          }
          return target.bind(...params);
        };
      }
      const value = Reflect.get(target, key, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
  preparedTargets.set(monitored, statement);
  return monitored;
}

export function monitorD1Binds(binding: D1Database): D1Database {
  return new Proxy(binding, {
    get(target, key) {
      if (key === "prepare") {
        return (query: string) => monitorStatement(target.prepare(query), query);
      }
      if (key === "batch") {
        // bind() の結果は元の文。未バインドの文も元に戻して D1 に渡す。
        return (statements: D1PreparedStatement[]) =>
          target.batch(statements.map((statement) => preparedTargets.get(statement) ?? statement));
      }
      const value = Reflect.get(target, key, target);
      return typeof value === "function" ? value.bind(target) : value;
    },
  });
}
