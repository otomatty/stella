import { checkSelect } from "./select";

checkSelect(
  "q02",
  {
    deliveries: {
      columns: {
        delivery_id: "integer",
        order_id: "integer",
        amount: "integer",
        delivered_on: "date",
      },
      example: [
        [82, 101, 1200, "2026-04-05"],
        [83, 101, 1800, "2026-04-06"],
        [84, 102, 3000, "2026-04-06"],
      ],
      other: [
        [99, 232, 500, "2026-12-30"],
        [98, 211, 410, "2026-12-30"],
      ],
    },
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
    columns: { order_id: "integer", delivered_on: "date", amount: "integer" },
    example: [
      [101, "2026-04-05", 1200],
      [101, "2026-04-06", 1800],
      [102, "2026-04-06", 3000],
    ],
    other: [
      [232, "2026-12-30", 500],
      [211, "2026-12-30", 410],
    ],
  },
);
