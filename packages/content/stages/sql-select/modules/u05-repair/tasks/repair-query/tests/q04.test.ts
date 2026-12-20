import { checkSelect } from "./select";

checkSelect(
  "q04",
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
    columns: { shelf_code: "text", quantity: "integer" },
    example: [
      ["007", 65],
      ["012", 12],
      ["007", 0],
    ],
    other: [
      ["009", 32],
      ["A31", 9],
    ],
  },
);
