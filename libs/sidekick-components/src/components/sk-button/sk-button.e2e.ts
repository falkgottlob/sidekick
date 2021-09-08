import { newE2EPage } from "@stencil/core/testing";

describe("sk-button", () => {
  it("renders", async () => {
    const page = await newE2EPage();

    await page.setContent("<sk-button></sk-button>");
    const element = await page.find("sk-button");
    expect(element).toHaveClass("hydrated");
  });
});
