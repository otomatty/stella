import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import html from "../../../index.html?raw";
import { AppSplash } from "./AppSplash";

it("起動時の HTML と AppSplash のクラス名が同じ順序で並ぶ", () => {
  const root = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<script/)?.[1] ?? "";
  const splash = renderToStaticMarkup(createElement(AppSplash, { label: "読み込み中" }));
  const classes = (markup: string) =>
    Array.from(markup.matchAll(/\bclass="([^"]+)"/g), ([, value]) => value);

  expect(root).toContain('class="app-splash"');
  expect(classes(root)).toEqual(classes(splash));
});
