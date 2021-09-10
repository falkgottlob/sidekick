import { newSpecPage } from "@stencil/core/testing";
import { SkTag } from "./sk-tag";

describe("sk-tag", () => {
  it("renders", async () => {
    const { root } = await newSpecPage({
      components: [SkTag],
      html: "<sk-tag text='Hello Artun!'></sk-tag>"
    });
    expect(root).toEqualHtml(`
    <sk-tag text=\"Hello Artun!\">
      <mock:shadow-root>
        <div class=\"sk-tag sk-tag--background-neutral-600 sk-tag--color-neutral-white sk-tag--position-left\">
          <span class=\"sk-tag__text\">
            Hello Artun!
          </span>
        </div>
      </mock:shadow-root>
    </sk-tag>
    `);
  });
});
