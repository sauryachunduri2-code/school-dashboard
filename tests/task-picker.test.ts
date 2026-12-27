import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TaskPicker } from "@/components/focus/side-panels";

describe("TaskPicker", () => {
  it("offers Free focus even when nothing is due today", () => {
    const html = renderToStaticMarkup(createElement(TaskPicker, { items: [], lists: [], calendars: [], selectedId: null, suggestedId: null, onPick: () => {}, onPickFree: () => {} }));
    expect(html).toContain("Free focus");
    expect(html).toContain('aria-checked="true"');
  });
});
