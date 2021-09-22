import { Component, Event, EventEmitter, h, Prop } from "@stencil/core";
import clsx from "clsx";
import { randomId } from "../../utils";

export interface CheckboxChangeEventDetail {
  isChecked: boolean;
  isIndeterminate: boolean;
  isDisabled: boolean;
  value: string;
}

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

  /** (optional) Input value */
  @Prop() value?: string = "";

  /**
   * If `true`, the checkbox will visually appear as indeterminate.
   */
  @Prop({ mutable: true }) isIndeterminate = false;

  /**
   * If `true`, the user cannot interact with the checkbox.
   */
  @Prop() isDisabled = false;

  /** Emitted when the value has changed. */
  @Event() skChange: EventEmitter<CheckboxChangeEventDetail>;

  handleChange = ev => {
    if (this.isIndeterminate) {
      this.isIndeterminate = false;
      this.isChecked = true;
      ev.target.checked = true;
    } else {
      this.isChecked = ev.target.checked;
    }

    const { isChecked, isIndeterminate, value, isDisabled } = this;

    this.skChange.emit({ isChecked, isIndeterminate, value, isDisabled });
  };

  private BASE_CLASS = "sk-checkbox";

  componentWillLoad() {
    if (this.name == null) {
      this.name = `sk-checkbox-${randomId()}`;
    }
  }

  render() {
    return (
      <label class={this.getCssClassMap()} htmlFor={this.name}>
        <input
          type="checkbox"
          part="input"
          id={this.name}
          value={this.value}
          disabled={this.isDisabled}
          checked={this.isChecked}
          indeterminate={this.isIndeterminate}
          onChange={this.handleChange}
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
