import { defineConfig } from "vitest/config";

// 配布テストに加え、受講者が問題フォルダーで書くテストを実行する。型の確認 (expectTypeOf) は tsc の手順が見る。
// 結果の出力形式は STELLA の拡張が実行時に指定するので、ここでは決めない。
export default defineConfig({
  test: {
    include: ["tests/week-total.test.ts", "src/week-total/**/*.test.ts"],
    environment: "node",
  },
});
