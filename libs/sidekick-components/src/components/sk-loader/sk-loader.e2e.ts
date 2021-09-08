import { newE2EPage } from "@stencil/core/testing";

describe("sk-loader", () => {
  it("renders", async () => {
    const page = await newE2EPage();

    await page.setContent("<sk-loader></sk-loader>");
    const element = await page.find("sk-loader");
    expect(element).toHaveClass("hydrated");
  });
});
