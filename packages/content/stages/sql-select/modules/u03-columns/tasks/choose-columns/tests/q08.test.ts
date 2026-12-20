import { checkSelect } from "./select";

checkSelect(
  "q08",
  {
    books: {
      columns: { book_no: "text", title: "text", shelf: "text" },
      example: [
        ["0004", "海の地図", "E07"],
        ["0005", "海の地図", "E07"],
        ["0041", "風の図鑑", "N03"],
      ],
      other: [
        ["0142", "鉄道案内", "W01"],
        ["0109", "野鳥観察", "W01"],
      ],
    },
  },
  {
    columns: { book_no: "text", title: "text" },
    example: [
      ["0004", "海の地図"],
      ["0005", "海の地図"],
      ["0041", "風の図鑑"],
    ],
    other: [
      ["0142", "鉄道案内"],
      ["0109", "野鳥観察"],
    ],
  },
);
