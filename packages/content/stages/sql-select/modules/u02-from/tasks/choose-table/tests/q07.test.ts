import { checkSelect } from "./select";

checkSelect(
  "q07",
  {
    shops: {
      columns: { shop_id: "integer", name: "text", opened_on: "date" },
      example: [
        [701, "北店", "2023-01-03"],
        [702, "南店", "2024-10-13"],
      ],
      other: [[811, "港店", "2025-12-06"]],
    },
    sales: {
      columns: { sale_id: "integer", shop_id: "integer", amount: "integer" },
      example: [
        [4001, 701, 650],
        [4002, 701, 720],
        [4003, 701, 650],
      ],
      other: [
        [9001, 811, 1600],
        [9002, 811, 1600],
      ],
    },
  },
  {
    columns: { shop_id: "integer" },
    example: [[701], [701], [701]],
    other: [[811], [811]],
  },
);
