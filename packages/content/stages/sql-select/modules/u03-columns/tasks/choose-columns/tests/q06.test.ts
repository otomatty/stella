import { checkSelect } from "./select";

checkSelect(
  "q06",
  {
    products: {
      columns: {
        product_id: "integer",
        code: "text",
        name: "text",
        price: "integer",
        cost: "integer",
      },
      example: [
        [7, "007", "ペン", 180, 90],
        [12, "012", "付箋", 240, 110],
        [23, "023", "ペン", 180, 100],
      ],
      other: [
        [31, "A31", "消しゴム", 95, 44],
        [1, "001", "メモ帳", 260, 160],
      ],
    },
  },
  {
    columns: { name: "text", price: "integer" },
    example: [
      ["ペン", 180],
      ["付箋", 240],
      ["ペン", 180],
    ],
    other: [
      ["消しゴム", 95],
      ["メモ帳", 260],
    ],
  },
);
