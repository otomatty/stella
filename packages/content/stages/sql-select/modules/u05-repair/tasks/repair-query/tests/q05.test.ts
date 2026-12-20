import { checkSelect } from "./select";

checkSelect(
  "q05",
  {
    reservations: {
      columns: {
        reservation_id: "integer",
        booked_on: "date",
        pickup_date: "date",
        shelf_code: "text",
        memo: "text",
      },
      example: [
        [31, "2026-04-01", "2026-04-03", "007", "包装"],
        [32, "2026-04-02", "2026-04-03", "007", "確認済"],
        [33, "2026-04-02", "2026-04-05", "015", "電話待ち"],
      ],
      other: [
        [60, "2026-12-29", "2027-01-03", "001", "急ぎ"],
        [42, "2026-05-19", "2026-06-08", "B02", "連絡済"],
      ],
    },
  },
  {
    columns: { reservation_id: "integer", pickup_date: "date" },
    example: [
      [31, "2026-04-03"],
      [32, "2026-04-03"],
      [33, "2026-04-05"],
    ],
    other: [
      [60, "2027-01-03"],
      [42, "2026-06-08"],
    ],
  },
);
