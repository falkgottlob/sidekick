import { newSpecPage } from "@stencil/core/testing";
import { SkInput } from "./sk-input";

describe("sk-input", () => {
  let page;
  const TEST_VALUE = "Test Value";

  beforeEach(async () => {
    page = await newSpecPage({
      components: [SkInput],
      html: `<sk-input></sk-input>`
    });
  });

  it("should reflect attributes/props being set", async () => {
    const specPage = await newSpecPage({
      components: [SkInput],
      html: `<sk-input
                 type ="email"
                 name ="name"
                 label ="label"
                 max-length="2"
                 min-length="1"
                 size ="size"
                 has-error ="true"
                 placeholder ="placeholder"
                 is-disabled ="true"
                 is-required ="true"
                 value ="value"
                 input-id ="sk-input-1"
                 styles ="styles"
              ></sk-input>`
    });

    expect(specPage.rootInstance.type).toBe("email");
    expect(specPage.rootInstance.name).toBe("name");
    expect(specPage.rootInstance.label).toBe("label");
    expect(specPage.rootInstance.size).toBe("size");
    expect(specPage.rootInstance.maxLength).toBe(2);
    expect(specPage.rootInstance.minLength).toBe(1);
    expect(specPage.rootInstance.hasError).toBe(true);
    expect(specPage.rootInstance.placeholder).toBe("placeholder");
    expect(specPage.rootInstance.isDisabled).toBe(true);
    expect(specPage.rootInstance.isRequired).toBe(true);
    expect(specPage.rootInstance.value).toBe("value");
    expect(specPage.rootInstance.styles).toBe("styles");
    expect(specPage.rootInstance.inputId).toBe("sk-input-1");
    expect(specPage.rootInstance.hasFocus).toBe(false);
  });

  it("should handle focus with right hasFocus state", async () => {
    const textField = new SkInput();
    textField.hasFocus = false;
    textField.handleFocus();
    expect(textField.hasFocus).toBeTruthy();
  });

  it("should handle blur with right hasFocus state", async () => {
    const textField = new SkInput();
    textField.hasFocus = true;
    textField.handleBlur();
    expect(textField.hasFocus).toBeFalsy();
  });

  it("should handle helperText prop", async () => {
    page.root.helperText = "help";
    await page.waitForChanges();
    expect(page.rootInstance.helperText).toBe("help");
  });

  it("should handle maxLength prop", async () => {
    page.root.maxLength = 15;
    await page.waitForChanges();
    expect(page.rootInstance.maxLength).toBe(15);
  });

  it("should handle minLength prop", async () => {
    page.root.minLength = 5;
    await page.waitForChanges();
    expect(page.rootInstance.minLength).toBe(5);
  });

  it("should emit on input", async () => {
    const inputSpy = jest.fn();
    page.doc.addEventListener("skInput", inputSpy);
    const inputField = page.root.shadowRoot.querySelector("input");
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event("input"));
    await page.waitForChanges();
    expect(inputSpy).toHaveBeenCalled();
  });

  it("should react on change event", async () => {
    // const changeSpy = jest.fn();
    // page.doc.addEventListener('skChange', changeSpy);
    const inputField = page.root.shadowRoot.querySelector("input");
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event("change"));
    await page.waitForChanges();
    expect(page.rootInstance.value).toBe("Test Value");
    inputField.value = "";
    await inputField.dispatchEvent(new Event("change"));
    await page.waitForChanges();
    expect(page.rootInstance.value).toBe("");
    // expect(changeSpy).toHaveBeenCalled();
  });

  it("should emit on change", async () => {
    const emitSpy = jest.fn();
    const emitSpyLegacy = jest.fn();
    page.doc.addEventListener("skChange", emitSpy);
    page.rootInstance.emitChange();
    await page.waitForChanges();
    expect(emitSpy).toHaveBeenCalled();
  });

  it("should emit on focus", async () => {
    const focusSpy = jest.fn();
    page.doc.addEventListener("skFocus", focusSpy);
    const inputField = page.root.shadowRoot.querySelector("input");
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event("focus"));
    await page.waitForChanges();
    expect(focusSpy).toHaveBeenCalled();
  });

  it("should emit on blur", async () => {
    const blurSpy = jest.fn();
    page.doc.addEventListener("skBlur", blurSpy);
    const inputField = page.root.shadowRoot.querySelector("input");
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event("blur"));
    await page.waitForChanges();
    expect(blurSpy).toHaveBeenCalled();
  });

  it("should emit on keydown", async () => {
    const keyDownSpy = jest.fn();
    page.doc.addEventListener("skKeyDown", keyDownSpy);
    const inputField = page.root.shadowRoot.querySelector("input");
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event("keydown"));
    await page.waitForChanges();
    expect(keyDownSpy).toHaveBeenCalled();
  });

  it("should handle css classes", () => {
    const element = new SkInput();

    element.type = "email";
    expect(element.getCssClassMap()).toContain("sk-input--type-email");

    element.hasFocus = true;
    expect(element.getCssClassMap()).toContain("sk-input--has-focus");

    element.isDisabled = true;
    expect(element.getCssClassMap()).toContain("sk-input--disabled");

    element.hasError = true;
    expect(element.getCssClassMap()).toContain("sk-input--error");

    element.size = "small";
    expect(element.getCssClassMap()).toContain("sk-input--size-small");
  });

  it("should handle hasFocus right", () => {
    const element = new SkInput();
    element.handleFocus();
    expect(element.hasFocus).toBeTruthy();
    element.handleBlur();
    expect(element.hasFocus).toBeFalsy();
  });
});
