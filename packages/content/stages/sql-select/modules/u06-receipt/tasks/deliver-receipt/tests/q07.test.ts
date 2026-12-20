import { checkSelect } from "./select";

checkSelect(
  "q07",
  {
    riders: {
      columns: { ticket_id: "integer", trip_code: "text", seat_no: "text", fare: "integer" },
      example: [
        [70, "003", "01", 600],
        [71, "003", "02", 600],
        [72, "008", "01", 1200],
      ],
      other: [
        [99, "A23", "07", 0],
        [95, "012", "08", 870],
      ],
    },
  },
  {
    columns: { trip_code: "text", seat_no: "text", ticket_id: "integer" },
    example: [
      ["003", "01", 70],
      ["003", "02", 71],
      ["008", "01", 72],
    ],
    other: [
      ["A23", "07", 99],
      ["012", "08", 95],
    ],
  },
);
