import { checkSelect } from "./select";

checkSelect(
  "q03",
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
    columns: { shelf_code: "text", item_name: "text" },
    example: [
      ["007", "封筒"],
      ["012", "切手"],
      ["007", "便箋"],
    ],
    other: [
      ["009", "伝票"],
      ["A31", "封筒"],
    ],
  },
);
