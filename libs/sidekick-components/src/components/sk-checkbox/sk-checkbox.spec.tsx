import { newSpecPage } from "@stencil/core/testing";
import { SkCheckbox } from "./sk-checkbox";

describe("sk-checkbox", () => {
  it("renders", async () => {
    const { root } = await newSpecPage({
      components: [SkCheckbox],
      html: "<sk-checkbox name='sk-checkbox-1'></sk-checkbox>"
    });
    expect(root).toEqualHtml(`
    <sk-checkbox name='sk-checkbox-1'>
      <mock:shadow-root>
        <label class=\"sk-checkbox\" htmlfor=\"sk-checkbox-1\">
          <input checked=\"\" id=\"sk-checkbox-1\" part=\"input\"  type=\"checkbox\" value=\"\">
          <span class=\"sk-checkbox__checkmark\"></span>
        </label>
      </mock:shadow-root>
    </sk-checkbox>
    `);
  });
});
