import { readFileSync } from "node:fs";
import path from "node:path";
import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { validateRequired } from "../src/q02-01-validate-required.js";
import { setupPreview } from "../src/shared/preview.js";

test("必須は空欄や空白だけを無効とする", () => {
  expect(validateRequired("")).toBe("入力してください。");
  expect(validateRequired("  \t ")).toBe("入力してください。");
  expect(validateRequired(" 佐藤 ")).toBe("");
});

test("確認フォームで必須入力のエラー文と成功を試せる", async () => {
  // 配布された pages/q02-validators.html を読み込み、確認フォームを組み立てる。
  const file = path.join(import.meta.dirname, "..", "pages", "q02-validators.html");
  const html = readFileSync(file, "utf8");
  const page = new DOMParser().parseFromString(html, "text/html");
  document.body.innerHTML = page.body.innerHTML;
  setupPreview(document.querySelector("#exercise"));

  const user = userEvent.setup();
  const name = screen.getByLabelText("名前");
  const button = screen.getByRole("button", { name: "必須入力を確認" });
  const result = screen.getByRole("status", { name: "検証結果" });
  await user.click(button);
  expect(name).toHaveAccessibleDescription("入力してください。");
  expect(result).toBeEmptyDOMElement();

  await user.type(name, " 佐藤 ");
  await user.click(button);
  expect(name).not.toHaveAccessibleDescription();
  expect(result).toHaveTextContent(/^入力を確認しました。$/);
});
