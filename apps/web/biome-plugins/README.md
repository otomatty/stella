# 画面全体の z-index 直書きを禁止する Biome プラグイン

- `no-raw-z-index.grit` は、文字列リテラル、テンプレートリテラル、JSX 属性の文字列 (`className="z-50"` など) の中のクラスから、任意値の z-index (`z-[...]` / `-z-[...]`) と 30 以上の数値 (`z-30` `z-40` `z-100` など) を検出する。`sm:z-50` や `data-[state=open]:z-[60]` のような variant 付きも対象。
- トークンのクラス (`z-chrome` / `z-fab` / `z-modal` / `z-floating` / `z-toast` / `z-devtools`) と、局所的な重なり (`z-0`〜`z-29`、`-z-10` など) は通す。

ルートの `biome.json` に登録しており、`bun run lint` で実行する。対象は `apps/web/src/**/*.ts` と `*.tsx` で、`*.test.ts` と `*.test.tsx` を除く。

リポジトリのルートで、このルールだけを実行できる。

```sh
bunx biome lint --only=plugin --max-diagnostics=none apps/web/src
```

フィクスチャの検証は `bun run test apps/web/scripts/z-index-lint.test.ts` で実行する。
