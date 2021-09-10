import { newSpecPage } from "@stencil/core/testing";
import { SkInput } from "./sk-input";

describe("sk-input", () => {
  it("renders", async () => {
    const { root } = await newSpecPage({
      components: [SkInput],
      html: "<sk-input></sk-input>"
    });
    expect(root).toEqualHtml(`
      <sk-input>
        <mock:shadow-root>
          <div>input</div>
        </mock:shadow-root>
      </sk-input>
    `);
  });
});
