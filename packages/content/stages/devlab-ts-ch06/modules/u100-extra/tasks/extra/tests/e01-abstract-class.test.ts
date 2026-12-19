import source from "../src/e01-abstract-class.ts?raw";
import { concrete } from "./syntax";
import { expectTypeOf, describe, expect, test } from "vitest";
import { Report, SalesReport, TodoReport, renderReports } from "../src/e01-abstract-class";

describe("Report", () => {
  test("抽象クラスは new できない", () => {
    const make = () => {
      // @ts-expect-error 抽象クラスからは new できない
      new Report();
    };
    expect(typeof make).toBe("function");
  });

  test("子クラスは Report として扱える", () => {
    const reports: Report[] = [new SalesReport([100]), new TodoReport([])];
    expect(reports.map((r) => r.title())).toEqual(["売上レポート", "ToDo"]);
  });
});

describe("SalesReport", () => {
  test("render", () => {
    expect(new SalesReport([100, 200, 300]).render()).toBe("# 売上レポート\n- 件数 3\n- 合計 600");
  });
});

describe("TodoReport", () => {
  test("render", () => {
    expect(new TodoReport(["買い物", "掃除"]).render()).toBe("# ToDo\n- 買い物\n- 掃除");
    expect(new TodoReport([]).render()).toBe("# ToDo\n- なし");
  });
});

test("renderReports の確認", () => {
  expectTypeOf(renderReports).toEqualTypeOf<
    (reports: readonly Report[], include: (title: string) => boolean) => string
  >();
  class Memo extends Report {
    title(): string {
      return "メモ";
    }
    body(): string[] {
      return ["提出"];
    }
  }
  const reports = [new TodoReport([]), new SalesReport([1, 2]), new Memo()];
  expect(renderReports(reports, (s) => s !== "ToDo")).toBe(
    "# 売上レポート\n- 件数 2\n- 合計 3\n\n# メモ\n- 提出",
  );
  expect(renderReports(reports, () => false)).toBe("");
  expect(renderReports([], () => true)).toBe("");
});

test("レポートの継承", () => {
  expect(concrete(source, "SalesReport").parent).toBe("Report");
  expect(concrete(source, "TodoReport").parent).toBe("Report");
});
