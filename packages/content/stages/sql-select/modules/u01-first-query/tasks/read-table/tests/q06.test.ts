import { checkSelect } from "./select";

checkSelect(
  "q06",
  {
    parcels: {
      columns: { parcel_no: "text", city: "text", address: "text", shipped_on: "date" },
      example: [
        ["007", "松本市", "4-6", "2026-04-02"],
        ["012", "高松市", "2-1", "2026-04-02"],
        ["013", "松本市", "3-3", "2026-04-03"],
      ],
      other: [
        ["000", "高松市", "1-1", "2026-06-01"],
        ["101", "高松市", "2-9", "2026-06-01"],
      ],
    },
  },
  {
    columns: { city: "text" },
    example: [["松本市"], ["高松市"], ["松本市"]],
    other: [["高松市"], ["高松市"]],
  },
);
