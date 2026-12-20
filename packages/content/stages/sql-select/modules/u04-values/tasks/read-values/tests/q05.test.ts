import { checkSelect } from "./select";

checkSelect(
  "q05",
  {
    visitors: {
      columns: { visit_id: "integer", name: "text", staff_id: "integer" },
      example: [
        [65, "星野", 35],
        [66, "長野", 35],
      ],
      other: [
        [144, "吉田", 90],
        [141, "吉田", 34],
        [151, "本田", 34],
      ],
    },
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
  },
  {
    columns: { staff_id: "integer", name: "text" },
    example: [
      [35, "小林"],
      [39, "松井"],
      [43, "小林"],
    ],
    other: [
      [90, "三上"],
      [34, "大石"],
    ],
  },
);
