import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, screen } from "@testing-library/dom";
import { beforeEach, expect, test } from "vitest";
import { setupReservationChange } from "../src/q08-01-reservation-change.js";

const fields = [
  { label: "人数", message: "人数は2〜8の整数で入力してください。" },
  { label: "変更後の日付", message: "変更後の日付を入力してください。" },
  { label: "変更理由", message: "変更理由は5〜60文字で入力してください。" },
];
const valid = {
  人数: "2",
  変更後の日付: "2027-06-12",
  変更理由: " 予定の変更 ",
};
const alternate = {
  人数: "8",
  変更後の日付: "2027-06-14",
  変更理由:
    "文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文",
};
const invalid = {
  人数: ["1", "9", "2.5"],
  変更後の日付: [""],
  変更理由: [
    "日程変更",
    "文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文文",
  ],
};

beforeEach(() => {
  const html = readFileSync(
    join(import.meta.dirname, "..", "pages", "q08-check-b.html"),
    "utf8",
  );
  const page = new DOMParser().parseFromString(html, "text/html");
  document.body.innerHTML = page.body.innerHTML;
  setupReservationChange(document.querySelector("#exercise"));
});

function input(label, value) {
  fireEvent.input(screen.getByLabelText(label), { target: { value } });
}

function fill(values) {
  for (const [label, value] of Object.entries(values)) {
    input(label, value);
  }
}

function submit() {
  const button = screen.getByRole("button", { name: "変更する" });
  expect(fireEvent.submit(button.form)).toBe(false);
}

function result() {
  return screen.getByRole("status", { name: "変更結果" });
}

test("無効な送信を繰り返しても各欄のエラー文は一つずつ表示される", () => {
  submit();
  submit();

  for (const { label, message } of fields) {
    const field = screen.getByLabelText(label);
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription(message);
    expect(screen.getAllByText(message, { exact: true })).toHaveLength(1);
  }
  expect(result()).toBeEmptyDOMElement();
});

test.each(fields)(
  "有効に直した $label のエラーだけを消す",
  ({ label, message }) => {
    submit();
    const field = screen.getByLabelText(label);
    const descriptionId = field.getAttribute("aria-describedby");
    input(label, invalid[label][0]);
    expect(field).toHaveAccessibleDescription(message);
    expect(field).toHaveAttribute("aria-invalid", "true");

    input(label, valid[label]);

    expect(field).not.toHaveAccessibleDescription();
    expect(field).not.toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAttribute("aria-describedby", descriptionId);
    expect(screen.queryByText(message)).not.toBeInTheDocument();
    for (const other of fields.filter((entry) => entry.label !== label)) {
      expect(screen.getByLabelText(other.label)).toHaveAccessibleDescription(
        other.message,
      );
    }
    expect(result()).toBeEmptyDOMElement();
  },
);

test.each(fields)("無効な $label の入力を拒否する", ({ label, message }) => {
  for (const value of invalid[label]) {
    fill(valid);
    input(label, value);
    submit();
    expect(screen.getByLabelText(label)).toHaveAccessibleDescription(message);
    expect(result()).toBeEmptyDOMElement();
  }
});

test("初回送信まではエラーを出さず、条件を満たす二通りの入力を受け付ける", () => {
  input(fields[0].label, invalid[fields[0].label][0]);
  expect(
    screen.getByLabelText(fields[0].label),
  ).not.toHaveAccessibleDescription();
  fill(valid);
  submit();
  expect(result()).toHaveTextContent("予約の変更を受け付けました。");
  fill(alternate);
  expect(result()).toBeEmptyDOMElement();
  submit();
  expect(result()).toHaveTextContent("予約の変更を受け付けました。");
  for (const { label } of fields) {
    expect(screen.getByLabelText(label)).not.toHaveAttribute(
      "aria-invalid",
      "true",
    );
  }
});
