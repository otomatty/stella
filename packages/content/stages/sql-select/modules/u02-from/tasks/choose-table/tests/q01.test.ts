import { checkSelect } from "./select";

checkSelect(
  "q01",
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
    columns: { ticket_no: "integer" },
    example: [[11], [12]],
    other: [[34], [45], [59]],
  },
);
