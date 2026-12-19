// このファイルは書き換えないでください
import source from "../src/q07-19-status-color.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { statusColor, notify } from "../src/q07-19-status-color";
test("問19 statusColor", () => {
  expect(statusColor("online")).toBe("green");
  expect(statusColor("busy")).toBe("red");
  expect(statusColor("offline")).toBe("gray");
  expectTypeOf(statusColor).parameters.toEqualTypeOf<["online" | "busy" | "offline"]>();
  expectTypeOf(statusColor).returns.toEqualTypeOf<"green" | "red" | "gray">();
});

test("notify の確認", () => {
  expect(notify("online", " hi ", false)).toBe("送信");
  expect(notify("busy", "hi", false)).toBe("保留");
  expect(notify("busy", "hi", true)).toBe("送信");
  expect(notify("offline", "hi", true)).toBe("保留");
  expect(notify("online", " ", true)).toBe("破棄");
  expectTypeOf(notify).toEqualTypeOf<
    (
      status: "online" | "busy" | "offline",
      message: string,
      urgent: boolean,
    ) => "送信" | "保留" | "破棄"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["statusColor", "notify"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
});
