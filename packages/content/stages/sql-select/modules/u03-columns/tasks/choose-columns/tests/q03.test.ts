import { checkSelect } from "./select";

checkSelect(
  "q03",
  {
    orders: {
      columns: { order_id: "integer", customer_id: "integer", amount: "integer", status: "text" },
      example: [
        [101, 1, 3000, "支払済み"],
        [102, 1, 3000, "支払済み"],
        [103, 2, 4500, "支払済み"],
        [104, 3, 8000, "キャンセル"],
        [105, 2, 2800, "支払済み"],
      ],
      other: [
        [232, 4, 5400, "未払い"],
        [207, 5, 0, "支払済み"],
        [211, 4, 5400, "支払済み"],
      ],
    },
  },
  {
    columns: { order_id: "integer", amount: "integer" },
    example: [
      [101, 3000],
      [102, 3000],
      [103, 4500],
      [104, 8000],
      [105, 2800],
    ],
    other: [
      [232, 5400],
      [207, 0],
      [211, 5400],
    ],
  },
);
