import { checkSelect } from "./select";

checkSelect(
  "q08",
  {
    staff: {
      columns: { staff_id: "integer", name: "text", team: "text" },
      example: [
        [35, "小林", "営業"],
        [39, "松井", "開発"],
        [43, "小林", "経理"],
      ],
      other: [
        [90, "三上", "開発"],
        [34, "大石", "総務"],
      ],
    },
    entries: {
      columns: { entry_no: "text", name: "text", team: "text", registered_on: "date" },
      example: [
        ["0007", "白井", "青", "2026-04-01"],
        ["0008", "青木", "緑", "2026-04-02"],
        ["0012", "白井", "青", "2026-04-01"],
      ],
      other: [
        ["0070", "谷", "黄", "2026-07-22"],
        ["0072", "中田", "白", "2026-08-17"],
      ],
    },
  },
  {
    columns: { registered_on: "date", name: "text", entry_no: "text" },
    example: [
      ["2026-04-01", "白井", "0007"],
      ["2026-04-02", "青木", "0008"],
      ["2026-04-01", "白井", "0012"],
    ],
    other: [
      ["2026-07-22", "谷", "0070"],
      ["2026-08-17", "中田", "0072"],
    ],
  },
);
