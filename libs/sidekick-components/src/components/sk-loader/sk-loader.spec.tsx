import { newSpecPage } from "@stencil/core/testing";
import { SkLoader } from "./sk-loader";

describe("sk-loader", () => {
  it("renders", async () => {
    const { root } = await newSpecPage({
      components: [SkLoader],
      html: "<sk-loader></sk-loader>"
    });
    expect(root).toEqualHtml(`
      <sk-loader style="--sk-loader-size: 34px;">
        <mock:shadow-root>
          <div class="sk-loader"></div>
        </mock:shadow-root>
      </sk-loader>
    `);
  });

  it("renders with custom styles", async () => {
    const { root } = await newSpecPage({
      components: [SkLoader],
      html: `<sk-loader styles=".sk-loader { --sk-loader-size: 50px; }"></sk-loader>`
    });
    expect(root).toEqualHtml(`
      <sk-loader styles=".sk-loader { --sk-loader-size: 50px; }" style="--sk-loader-size: 34px;">
        <mock:shadow-root>
          <style>.sk-loader { --sk-loader-size: 50px; }</style>
          <div class="sk-loader"></div>
        </mock:shadow-root>
      </sk-loader>
    `);
  });
});
