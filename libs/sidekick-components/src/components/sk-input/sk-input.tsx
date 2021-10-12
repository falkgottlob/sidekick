import {
  Component,
  Prop,
  Event,
  h,
  EventEmitter,
  Host,
  State
} from "@stencil/core";
import clsx from "clsx";

import { randomId } from "../../utils";

export interface InputChangeEventDetail {
  value: string | number | boolean | undefined | null;
}

const BASE_CLASS = "sk-input";

@Component({
  tag: "sk-input",
  styleUrl: "sk-input.scss",
  shadow: true
})
export class SkInput {
  /** (optional) Input type */
  @Prop({ mutable: true }) type?:
    | "email"
    | "hidden"
    | "number"
    | "password"
    | "tel"
    | "text"
    | "date"
    | "url" = "text";
  /** (optional) Input name */
  @Prop({ mutable: true }) name?: string = "";
  /** (optional) Input label */
  @Prop({ mutable: true }) label = "";
  /** (optional) Input size */
  @Prop({ mutable: true }) size?: "normal" | "medium" | "small" = "normal";
  /** (optional) The size adjustment of the input */
  @Prop({ mutable: true }) fit: "tight" | "loose" = "tight";
  /** (optional) Input helper text */
  @Prop({ mutable: true }) helperText?: string = "";
  /** (optional) Input error status */
  @Prop({ mutable: true }) hasError?: boolean = false;
  /** (optional) Input max length */
  @Prop() maxLength?: number;
  /** (optional) Input min length */
  @Prop() minLength?: number;
  /** (optional) Input placeHolder */
  @Prop({ mutable: true }) placeholder?: string = "";
  /** (optional) Input disabled */
  @Prop({ mutable: true }) isDisabled?: boolean;
  /** (optional) Input readonly */
  @Prop() isReadonly?: boolean;
  /** (optional) Input required */
  @Prop() isRequired?: boolean;
  /** (optional) Input value */
  @Prop({ mutable: true }) value?: string | number | null = "";
  /** (optional) Input checkbox id */
  @Prop({ mutable: true }) inputId?: string;

  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  /** Emitted when a keyboard input occurred. */
  @Event() skInput: EventEmitter<KeyboardEvent>;
  /** Emitted when the value has changed. */
  @Event() skChange: EventEmitter<InputChangeEventDetail>;
  /** Emitted when the input has focus. */
  @Event() skFocus: EventEmitter<void>;
  /** Emitted when the input loses focus. */
  @Event() skBlur: EventEmitter<void>;
  /** Emitted on keydown. */
  @Event() skKeyDown: EventEmitter<KeyboardEvent>;

  /** Whether the input element has focus */
  @State() hasFocus = false;
  /** Whether the input element is connected to dom */
  @State() isDomConnected = false;

  connectedCallback() {
    this.isDomConnected = true;
  }

  disconnectedCallback() {
    this.isDomConnected = false;
  }

  componentWillLoad() {
    if (this.inputId == null) {
      this.inputId = `sk-input-${randomId()}`;
    }
  }

  // We're not watching `value` like we used to
  // because we get unwanted `skChange` events
  // because how we keep this.value up-to-date for type="select"
  // `this.value = selectedValue`
  private emitChange() {
    this.skChange.emit({
      value: this.value == null ? this.value : this.value.toString()
    });
  }

  private handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (target) {
      this.value = target.value || "";
      this.emitChange();
    }
    this.skInput.emit(event as KeyboardEvent);
  };

  private handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement | null;
    if (target) {
      this.value = target.value || "";
      this.emitChange();
    }
  };

  private handleFocus = () => {
    if (this.isDomConnected) {
      this.skFocus.emit();
    }
    this.hasFocus = true;
  };

  private handleBlur = () => {
    if (this.isDomConnected) {
      this.skBlur.emit();
    }
    this.hasFocus = false;
  };

  private handleKeyDown = (event: KeyboardEvent) => {
    this.skKeyDown.emit(event);
  };

  render() {
    const ariaInvalidAttr = this.hasError ? { "aria-invalid": true } : {};
    const helperTextId = `helper-message-${randomId()}`;
    const ariaDescribedByAttr = { "aria-describedBy": helperTextId };

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div class={this.getCssClassMap()}>
          {/* Accessibility: label should be always *before* the actual input */}
          <label class="sk-input__label" htmlFor={this.inputId}>
            {this.label}
          </label>
          <input
            type={this.type}
            class="sk-input__control"
            value={this.value}
            {...(this.name ? { name: this.name } : {})}
            required={this.isRequired}
            minLength={this.minLength}
            maxLength={this.maxLength}
            id={this.inputId}
            onInput={this.handleInput}
            onChange={this.handleChange}
            onFocus={this.handleFocus}
            onBlur={this.handleBlur}
            onKeyDown={this.handleKeyDown}
            {...(this.placeholder ? { placeholder: this.placeholder } : {})}
            disabled={this.isDisabled}
            readonly={this.isReadonly}
            {...ariaInvalidAttr}
            {...(this.helperText ? ariaDescribedByAttr : {})}
          />

          {this.helperText && (
            <div
              class="sk-input__meta"
              id={helperTextId}
              aria-live="polite"
              aria-relevant="additions removals"
            >
              <div class="sk-input__helper-text">{this.helperText}</div>
            </div>
          )}
        </div>
      </Host>
    );
  }

  private getCssClassMap() {
    return clsx(
      BASE_CLASS,
      this.type && `${BASE_CLASS}--type-${this.type}`,
      this.hasFocus && `${BASE_CLASS}--has-focus`,
      this.isDisabled && `${BASE_CLASS}--disabled`,
      this.hasError && `${BASE_CLASS}--error`,
      this.size && `${BASE_CLASS}--size-${this.size}`,
      this.fit && `${BASE_CLASS}--fit-${this.fit}`,
      this.isReadonly && `${BASE_CLASS}--readonly`
    );
  }
}
