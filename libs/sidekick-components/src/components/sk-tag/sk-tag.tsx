import { Component, h, Prop } from "@stencil/core";
import clsx from "clsx";
import { Color } from "../../types/color.types";
import { IconName, IconPosition } from "../../types/icon.types";

@Component({
  tag: "sk-tag",
  styleUrl: "sk-tag.scss",
  shadow: true
})
export class SkIcon {
  /**
   * Tag text
   */
  @Prop() text: string;

  /**
   * Background color
   */
  @Prop() backgroundColor?: Color = "neutral-600";

  /**
   * Text color
   */
  @Prop() textColor?: Color = "neutral-white";

  /**
   * Tag icon
   */
  @Prop() icon?: IconName;

  /**
   * Tag icon position
   */
  @Prop() iconPosition?: IconPosition = "left";

  private BASE_CLASS = "sk-tag";

  render() {
    return (
      <div class={this.getCssClassMap()}>
        {this.icon && (
          <sk-icon
            class={`${this.BASE_CLASS}__icon`}
            color={this.textColor}
            data-testid="tag-icon"
            icon={this.icon}
            size={16}
          />
        )}
        <span data-testid="tag-text" class={`${this.BASE_CLASS}__text`}>
          {this.text}
        </span>
      </div>
    );
  }

  getCssClassMap() {
    return clsx(
      this.BASE_CLASS,
      `${this.BASE_CLASS}--color-${this.textColor}`,
      `${this.BASE_CLASS}--background-${this.backgroundColor}`,
      `${this.BASE_CLASS}--position-${this.iconPosition}`,
      !this.text && `${this.BASE_CLASS}--only-icon`
    );
  }
}
