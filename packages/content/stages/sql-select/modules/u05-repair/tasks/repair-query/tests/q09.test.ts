import { checkSelect } from "./select";

checkSelect(
  "q09",
  {
    repairs: {
      columns: {
        repair_id: "integer",
        item_code: "text",
        accepted_on: "date",
        due_on: "date",
        fee: "integer",
      },
      example: [
        [56, "002", "2026-03-30", "2026-04-01", 500],
        [57, "012", "2026-03-31", "2026-04-01", 500],
      ],
      other: [
        [63, "031", "2026-05-03", "2026-05-08", 670],
        [65, "X13", "2026-06-02", "2026-06-09", 340],
        [71, "031", "2026-06-12", "2026-06-20", 0],
      ],
    },
  },
  {
    columns: { item_code: "text", due_on: "date", repair_id: "integer" },
    example: [
      ["002", "2026-04-01", 56],
      ["012", "2026-04-01", 57],
    ],
    other: [
      ["031", "2026-05-08", 63],
      ["X13", "2026-06-09", 65],
      ["031", "2026-06-20", 71],
    ],
  },
);
