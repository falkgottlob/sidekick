import { newE2EPage } from "@stencil/core/testing";

describe("sk-avatar", () => {
  it("renders", async () => {
    const page = await newE2EPage();

    await page.setContent("<sk-avatar></sk-avatar>");
    const element = await page.find("sk-avatar");
    expect(element).toHaveClass("hydrated");
  });

  it("renders changes to the src data", async () => {
    const page = await newE2EPage();

    await page.setContent("<sk-avatar src='https://example.com/image1.png'></sk-avatar>");
    const component = await page.find("sk-avatar");
    const element = await page.find("sk-avatar >>> img");

    component.setProperty(
      "src",
      "https://example.com/image2.png"
    );
    await page.waitForChanges();
    expect(element.getProperty("src")).toEqual(
      `https://example.com/image2.png`
    );
  });
});
