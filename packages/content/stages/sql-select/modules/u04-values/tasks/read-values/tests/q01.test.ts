import { checkSelect } from "./select";

checkSelect(
  "q01",
  {
    stock: {
      columns: { id: "integer", item_name: "text", shelf_code: "text", quantity: "integer" },
      example: [
        [7, "封筒", "007", 65],
        [12, "切手", "012", 12],
        [15, "便箋", "007", 0],
      ],
      other: [
        [9, "伝票", "009", 32],
        [31, "封筒", "A31", 9],
      ],
    },
  },
  {
    columns: { id: "integer", quantity: "integer" },
    example: [
      [7, 65],
      [12, 12],
      [15, 0],
    ],
    other: [
      [9, 32],
      [31, 9],
    ],
  },
);
