import { describe, expect, it } from "vitest";
import { isStudyDate, studyWeekStart } from "./week.js";

describe("isStudyDate", () => {
  it.each(["2026-02-29", "2026-04-31", "2026-13-01", "2026-1-01", "bad"])(
    "実在しない日付%sを拒否する",
    (value) => expect(isStudyDate(value)).toBe(false),
  );
  it("うるう日を受け付ける", () => {
    expect(isStudyDate("2028-02-29")).toBe(true);
  });
});

it.each([
  ["2026-10-05", "2026-10-05"],
  ["2026-10-11", "2026-10-05"],
  ["2027-01-01", "2026-12-28"],
])("%s の週の月曜は %s", (date, monday) => {
  expect(studyWeekStart(date)).toBe(monday);
});
