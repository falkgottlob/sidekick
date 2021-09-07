import { newSpecPage } from "@stencil/core/testing";
import { SkLoader } from "./sk-loader";

describe("sk-loader", () => {
  it("renders", async () => {
    const { root } = await newSpecPage({
      components: [SkLoader],
      html: "<sk-loader></sk-loader>"
    });
    expect(root).toEqualHtml(`
      <sk-loader>
        <mock:shadow-root>
          <div>
            Hello, World! I'm
          </div>
        </mock:shadow-root>
      </sk-loader>
    `);
  });

  it("renders with values", async () => {
    const { root } = await newSpecPage({
      components: [SkLoader],
      html: `<sk-loader first="Stencil" last="'Don't call me a framework' JS"></sk-loader>`
    });
    expect(root).toEqualHtml(`
      <sk-loader first="Stencil" last="'Don't call me a framework' JS">
        <mock:shadow-root>
          <div>
            Hello, World! I'm Stencil 'Don't call me a framework' JS
          </div>
        </mock:shadow-root>
      </sk-loader>
    `);
  });
});
