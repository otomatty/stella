import type { RunnerId } from "../../shared/src/tasks/runners.js";
import { javascriptCorrectness, reactRules, type Rules, typescriptRules } from "./rules.js";

type Env = Readonly<Partial<Record<"builtin" | "node" | "browser", boolean>>>;
type Plugin = "typescript" | "react";

// 入れ子の設定として VS Code が読める項目だけを扱う。型情報は CLI の --type-aware で有効にする。
type Override = {
  files: readonly string[];
  rules?: Rules;
  env?: Env;
  plugins?: readonly Plugin[];
  options?: never;
};

type Config = {
  plugins: readonly Plugin[];
  ignorePatterns: readonly string[];
  rules?: Rules;
  overrides: readonly Override[];
  options?: never;
};

type OxlintConfig = Config & {
  $schema: string;
  categories: { correctness: "off" };
  env: Env;
};

type Layer = {
  ignorePatterns?: Config["ignorePatterns"];
  files?: Override["files"];
  plugins?: Override["plugins"];
  rules?: Rules;
  overrides?: Config["overrides"];
  options?: never;
};

const coverageIgnores = [".stella/", "coverage/"];
const playwrightIgnores = ["test-results/", "playwright-report/"];
const node = { node: true } satisfies Env;
const browser = { browser: true } satisfies Env;

type JavaScriptSettings = {
  env: Env;
  files?: string;
  nodeFiles?: readonly string[];
  ignorePatterns?: readonly string[];
  react?: boolean;
  options?: never;
};

function javascript({
  env,
  files = "**/*.js",
  nodeFiles,
  ignorePatterns = coverageIgnores,
  react = false,
}: JavaScriptSettings): Config {
  return {
    plugins: react ? ["react"] : [],
    ignorePatterns,
    ...(react ? { rules: reactRules } : {}),
    overrides: [
      {
        files: [files],
        rules: {
          ...javascriptCorrectness,
          // 宣言されていない変数を検出し、名前の打ち間違いを知らせる。TS では型検査が担う。
          "no-undef": "error",
        },
        env,
      },
      // 画面用のコードではブラウザーのグローバルを使い、テストと設定では Node.js も使う。
      ...(nodeFiles ? [{ files: nodeFiles, env: node }] : []),
    ],
  };
}

const nodeConfig = javascript({ env: node });
const reactSettings = {
  env: browser,
  files: "**/*.{js,jsx}",
  nodeFiles: ["*.config.js", "vitest.setup.js", "tests/**/*.{js,jsx}"],
  react: true,
} satisfies JavaScriptSettings;
const runners: Partial<Record<RunnerId, Config>> = {
  "node-test": nodeConfig,
  "api-test": nodeConfig,
  "http-mock": nodeConfig,
  db: nodeConfig,
  "dom-test": javascript({
    env: browser,
    nodeFiles: ["*.config.js", "vitest.setup.js", "tests/**/*.js"],
  }),
  e2e: javascript({
    env: browser,
    nodeFiles: ["*.config.js", "tests/**/*.js"],
    ignorePatterns: [".stella/", "dist/", ...playwrightIgnores],
  }),
  "react-test": javascript({ ...reactSettings, ignorePatterns: [...coverageIgnores, "dist/"] }),
  storybook: javascript({
    ...reactSettings,
    ignorePatterns: [...coverageIgnores, "dist/", "storybook-static/"],
  }),
  "next-app": javascript({
    env: { ...browser, ...node },
    files: "**/*.{js,jsx,mjs}",
    ignorePatterns: [".stella/", ".next/", ...playwrightIgnores],
    react: true,
  }),
  "ts-test": {
    plugins: [],
    ignorePatterns: [...coverageIgnores, "vitest.config.js"],
    overrides: [
      {
        files: ["src/**/*.ts", "tests/**/*.ts"],
        rules: { ...javascriptCorrectness, ...typescriptRules },
        plugins: ["typescript"],
      },
    ],
  },
};

const returnTypeRule = "typescript/explicit-function-return-type";
// 問題文で求める戻り値の型注釈は解く対象のソースで確認する。
// 配布テスト・provided/・セットアップにも従来の規則は適用する。
const devlabReturnTypes: Override = {
  files: ["src/**/*.{ts,tsx}"],
  rules: { [returnTypeRule]: "error" },
  plugins: ["typescript"],
};
const devlabTs: Layer = {
  rules: {
    // type と interface は問題ごとに使い分ける。インデックス型 (02章) と Record (07章) も両方教える。
    "typescript/consistent-type-definitions": "off",
    "typescript/consistent-indexed-object-style": "off",
    // 比較は === と !== だけを使う。
    eqeqeq: "error",
    // if や for の本体が1行でも {} を付ける。
    curly: "error",
    // 文字列の組み立てにはテンプレートリテラルを使う。
    "prefer-template": "error",
    // { name: name } は { name } と書く。
    "object-shorthand": "error",
    // 引数に値を入れ直さない。
    "no-param-reassign": "error",
    // 条件には boolean を使い、switch ではユニオン型の値をすべて扱う。
    "typescript/strict-boolean-expressions": "error",
    "typescript/switch-exhaustiveness-check": "error",
  },
  overrides: [devlabReturnTypes],
};

const trainingReact: Layer = {
  ignorePatterns: [...coverageIgnores, "dist/", "vitest.config.js"],
  files: ["src/**/*.{ts,tsx}", "tests/**/*.{ts,tsx}", "vitest.setup.ts"],
  plugins: ["typescript", "react"],
  rules: reactRules,
};

function inferReturnType(...files: string[]): Layer {
  return { overrides: [{ files, rules: { [returnTypeRule]: "off" }, plugins: ["typescript"] }] };
}

const units: Partial<Record<string, Layer>> = {
  // この単元では関数の戻り値を含め、型推論を使う練習をする。
  "devlab-ts-ch01/u03-type-inference": inferReturnType(...devlabReturnTypes.files),
  "devlab-training/u03-confirm-record": trainingReact,
  "devlab-training/u05-confirmed-total": {
    ...trainingReact,
    files: [
      "src/**/*.{ts,tsx}",
      "provided/**/*.{ts,tsx}",
      "tests/**/*.{ts,tsx}",
      "vitest.setup.ts",
    ],
  },
};

const tasks: Partial<Record<string, Layer>> = {
  // as const が作るリテラル型を、戻り値の型推論で確かめる。
  "devlab-ts-ch03/u07-const-assertions/q07": inferReturnType(
    "src/q07-16-status-text.ts",
    "src/q07-as-const.ts",
  ),
  // 定義済みの関数から ReturnType で戻り値の型を取り出す。
  "devlab-ts-ch07/u01-typeof/q01": inferReturnType("src/q01-12-item.ts"),
  // 配布済みの関数から ReturnType と Awaited で型を組み立てる。
  "devlab-ts-ch07/u100-extra/extra": inferReturnType("src/e02-utility-types.ts"),
  // mapWithLimit の公開シグネチャは型変数を使う。内部の worker の戻り値は推論に任せる。
  "devlab-ts-ch08/u100-extra/extra": inferReturnType("src/e01-concurrency-limit.ts"),
  // JSX の表示とイベント処理を練習する。配布済みの App も JSX の戻り値は推論する。
  "devlab-training/u03-confirm-record/confirm-record": inferReturnType(
    "src/RecordList.tsx",
    "src/App.tsx",
  ),
  // Hono が登録したルートに応じて作る型を推論に任せる。
  "devlab-training/u04-records-api/records-api": inferReturnType("src/app.ts"),
  // 既存の画面で集計する条件を変更する課題。コンポーネントの戻り値は推論に任せる。
  "devlab-training/u05-confirmed-total/confirmed-total": inferReturnType("src/App.tsx"),
};

function applyLayer(config: Config, layer: Layer): Config {
  const [main, ...other] = config.overrides;
  if (!main) throw new Error("runner の lint 対象がありません");
  const { files, plugins, rules, overrides, ignorePatterns } = layer;
  return {
    ...config,
    ignorePatterns: ignorePatterns ?? config.ignorePatterns,
    overrides: [
      {
        ...main,
        files: files ?? main.files,
        ...(rules ? { rules: { ...main.rules, ...rules } } : {}),
        ...(plugins ? { plugins } : {}),
      },
      ...other,
      ...(overrides ?? []),
    ],
  };
}

export function lintConfig(
  runner: RunnerId,
  stage = "",
  unit = "",
  task = "",
): OxlintConfig | undefined {
  let config = runners[runner];
  if (!config) return undefined;
  const stageLayer =
    runner === "ts-test" && /^devlab-ts-ch0[0-9]$/.test(stage)
      ? devlabTs
      : runner === "ts-test" && stage === "devlab-training"
        ? { overrides: [devlabReturnTypes] }
        : undefined;
  for (const layer of [stageLayer, units[`${stage}/${unit}`], tasks[`${stage}/${unit}/${task}`]]) {
    if (layer) config = applyLayer(config, layer);
  }

  const { plugins, ignorePatterns, rules, overrides } = config;
  return {
    $schema: "./node_modules/oxlint/configuration_schema.json",
    plugins,
    // ESLint から移した規則だけを有効にし、oxlint の既定セットとは混ぜない。
    categories: { correctness: "off" },
    env: { builtin: true },
    ignorePatterns,
    ...(rules ? { rules } : {}),
    overrides,
  };
}
