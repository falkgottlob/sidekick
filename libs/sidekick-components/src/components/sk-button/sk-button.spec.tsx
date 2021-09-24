import { newSpecPage, SpecPage } from "@stencil/core/testing";
import { SkButton } from "./sk-button";

describe("sk-button", () => {
  let element;

  beforeEach(async () => {
    element = new SkButton();
  });

  it("renders", async () => {
    const { root } = await newSpecPage({
      components: [SkButton],
      html: "<sk-button>Label</sk-button>"
    });
    expect(root).toEqualHtml(`
      <sk-button icon-position="before">
        <mock:shadow-root>
          <button class="sk-button sk-button--cursor-pointer sk-button--fit-tight sk-button--icon-before sk-button--primary sk-button--size-large" part="base primary before">
            <slot></slot>
          </button>
        </mock:shadow-root>
        Label
      </sk-button>
    `);
  });

  it("renders with icon", async () => {
    const { root } = await newSpecPage({
      components: [SkButton],
      html: "<sk-button icon='SETTINGS'>Label</sk-button>"
    });
    expect(root).toEqualHtml(`
      <sk-button icon=\"SETTINGS\" icon-position=\"before\">
        <mock:shadow-root>
          <button class=\"sk-button sk-button--cursor-pointer sk-button--fit-tight sk-button--icon-before sk-button--primary sk-button--size-large\" part=\"base primary before\">
            <sk-icon icon=\"SETTINGS\"></sk-icon>
            <slot></slot>
          </button>
        </mock:shadow-root>
        Label
      </sk-button>
    `);
  });

  it("should handle css classes", () => {
    element.size = "small";
    expect(element.getCssClassMap()).toContain("sk-button--size-small");

    element.variant = "primary";
    expect(element.getCssClassMap()).toContain("sk-button--primary");

    element.isDisabled = true;
    expect(element.getCssClassMap()).toContain("sk-button--disabled");
  });

  it("should handle click", async () => {
    const page = await newSpecPage({
      components: [SkButton],
      html: `
      <sk-button>
      Label
      </sk-button>`
    });
    simulateMouseEvent(page, "click", "button");
  });
});

/**
 * - Helper function for the onMouseEvents
 * @param page = The component, in this case the rating star component
 * @param eventType = The MouseEvent that should be executed on the element
 * @param element = Id of the element on which the MouseEvent is to be executed
 * @param callBack = Testing function
 */
async function simulateMouseEvent(
  page: SpecPage,
  eventType: string,
  element: string
) {
  const event = new MouseEvent(eventType, {
    view: window,
    bubbles: true,
    cancelable: true
  });
  const myTarget = page.root.shadowRoot.querySelector(element);
  const canceled = !myTarget.dispatchEvent(event);
  if (canceled) {
    alert("canceled");
  } else {
    alert("not canceled");
  }
}
