import { describe, expect, it } from "vitest";
import { splitLinks } from "@/lib/links";

describe("splitLinks", () => {
  it("leaves plain text alone", () => {
    expect(splitLinks("Show this at The Yard.")).toEqual([{ text: "Show this at The Yard." }]);
  });
  it("turns [label](https://...) into a link", () => {
    expect(splitLinks("Buy here: [Get your ticket](https://checkout.square.site/x) then enter YARD50.")).toEqual([
      { text: "Buy here: " },
      { text: "Get your ticket", href: "https://checkout.square.site/x" },
      { text: " then enter YARD50." },
    ]);
  });
  it("shows a bare https address as its site name, without trailing punctuation", () => {
    expect(splitLinks("Order at https://www.fleurkitchen.com.au/.")).toEqual([
      { text: "Order at " },
      { text: "fleurkitchen.com.au", href: "https://www.fleurkitchen.com.au/" },
      { text: "." },
    ]);
  });
  it("never links anything but https", () => {
    expect(splitLinks("[Click](javascript:alert(1)) and [x](http://a.com)")).toEqual([{ text: "[Click](javascript:alert(1)) and [x](http://a.com)" }]);
  });
});
