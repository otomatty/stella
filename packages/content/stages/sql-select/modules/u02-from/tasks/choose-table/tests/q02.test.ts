import { checkSelect } from "./select";

checkSelect(
  "q02",
  {
    morning: {
      columns: { ticket_no: "integer", staff: "text" },
      example: [
        [11, "森"],
        [12, "林"],
      ],
      other: [
        [34, "中村"],
        [45, "中村"],
        [59, "山田"],
      ],
    },
    afternoon: {
      columns: { ticket_no: "integer", staff: "text" },
      example: [
        [21, "本田"],
        [22, "本田"],
        [23, "井上"],
      ],
      other: [
        [66, "池田"],
        [62, "鈴木"],
      ],
    },
  },
  {
    columns: { staff: "text" },
    example: [["本田"], ["本田"], ["井上"]],
    other: [["池田"], ["鈴木"]],
  },
);
