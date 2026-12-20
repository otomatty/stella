import { checkSelect } from "./select";

checkSelect(
  "q05",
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
    columns: { name: "text" },
    example: [["ペン"], ["付箋"], ["ペン"]],
    other: [["消しゴム"], ["メモ帳"]],
  },
);
