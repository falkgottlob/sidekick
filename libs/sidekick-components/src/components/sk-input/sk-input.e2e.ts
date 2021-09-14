import { newE2EPage } from "@stencil/core/testing";

describe("sk-input", () => {
  it("renders", async () => {
    const page = await newE2EPage();

    await page.setContent("<sk-input></sk-input>");
    const element = await page.find("sk-input");
    expect(element).toHaveClass("hydrated");
  });
});
