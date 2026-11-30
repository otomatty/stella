# D1 のバインド上限を確認する Biome プラグイン

- `no-d1-in-array.grit` は `inArray` / `notInArray` の第 2 引数に配列リテラル以外を渡す呼び出しを検出する。定数を展開する `[...CONST]` も配列リテラルとして扱う。
- `no-d1-multi-row-insert.grit` は `.insert(...).values(...)` に `.map(...)`、`Array.from(...)`、配列リテラルを直接渡す呼び出しを検出する。変数を経由した実行時のバインド数は `src/db/monitor-d1-binds.ts` で監視する。

両方ともルートの `biome.json` に登録しており、`bun run lint` で実行する。対象は `apps/api/src/**/*.ts` で、`*.test.ts`、`apps/api/src/testing/**`、`apps/api/src/lib/sql-in.ts` を除く。

リポジトリのルートで、D1 のルールだけを実行できる。

```sh
bunx biome lint --only=plugin --max-diagnostics=none apps/api/src
```

フィクスチャの検証は `bun run test apps/api/scripts/d1-binds-lint.test.ts` で実行する。
