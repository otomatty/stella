import { checkSelect } from "./select";

checkSelect(
  "q08",
  {
    lessons: {
      columns: { lesson_id: "integer", title: "text", starts_on: "date", room: "text" },
      example: [
        [8, "読書会", "2026-04-15", "A"],
        [9, "読書会", "2026-04-15", "B"],
        [13, "工作", "2026-05-01", "A"],
      ],
      other: [
        [17, "写真", "2026-03-09", "C"],
        [18, "合唱", "2026-10-10", "A"],
      ],
    },
  },
  {
    columns: { starts_on: "date", title: "text", room: "text", lesson_id: "integer" },
    example: [
      ["2026-04-15", "読書会", "A", 8],
      ["2026-04-15", "読書会", "B", 9],
      ["2026-05-01", "工作", "A", 13],
    ],
    other: [
      ["2026-03-09", "写真", "C", 17],
      ["2026-10-10", "合唱", "A", 18],
    ],
  },
);
