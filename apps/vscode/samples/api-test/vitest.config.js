import { defineConfig } from "vitest/config";

// 配布したテスト (tests/) だけを実行する。API はポートを開かずに app.request() で呼ぶ。
// 結果の出力形式は STELLA の拡張が実行時に指定するので、ここでは決めない。
export default defineConfig({
  test: {
    include: ["tests/**/*.test.{js,ts}"],
    environment: "node",
  },
});
