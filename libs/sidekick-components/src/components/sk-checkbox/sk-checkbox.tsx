import { Component, h, Prop /*Watch*/ } from "@stencil/core";
import clsx from "clsx";
import { randomId } from "../../utils";

@Component({
  tag: "sk-checkbox",
  styleUrl: "sk-checkbox.scss",
  shadow: true
})
export class SkCheckbox {
  private id = `sk-checkbox-${randomId()}`;

  /** (optional) Checkbox label */
  @Prop() label?: string;

  /**
   * The name of the control, which is submitted with the form data.
   */
  @Prop() name: string = this.id;

  /**
   * If `true`, the checkbox is selected.
   */
  @Prop({ mutable: true }) isChecked = true;

  /**
   * If `true`, the checkbox will visually appear as indeterminate.
   */
  @Prop({ mutable: true }) isIndeterminate = false;

  /**
   * If `true`, the user cannot interact with the checkbox.
   */
  @Prop() isDisabled = false;

  private BASE_CLASS = "sk-checkbox";

  onClick() {
    this.isIndeterminate = false;
  }

  componentWillLoad() {
    if (this.name == null) {
      this.name = `sk-checkbox-${randomId()}`;
    }
  }

  render() {
    return (
      <label
        class={this.getCssClassMap()}
        htmlFor={this.name}
        onClick={this.onClick}
      >
        <input
          type="checkbox"
          id={this.name}
          disabled={this.isDisabled}
          checked={this.isChecked}
          indeterminate={this.isIndeterminate}
        />
        <span class={`${this.BASE_CLASS}__checkmark`} />
        {this.label && (
          <span class={`${this.BASE_CLASS}__label`}>{this.label}</span>
        )}
      </label>
    );
  }

  getCssClassMap() {
    return clsx(this.BASE_CLASS);
  }
}
