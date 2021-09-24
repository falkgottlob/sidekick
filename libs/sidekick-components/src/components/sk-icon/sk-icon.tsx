import { FunctionalComponent, Component, h, Prop, Host } from "@stencil/core";
import clsx from "clsx";
import { Color } from "../../types/color.types";
import { IconName, IconSVGProps } from "../../types/icon.types";
import { getIcon } from "./helpers";

@Component({
  tag: "sk-icon",
  styleUrl: "sk-icon.scss",
  shadow: true
})
export class SkIcon {
  /**
   * Icon name
   */
  @Prop() icon: IconName;

  /**
   * Size of the icon
   */
  @Prop() size: number = 16;

  /**
   * Color of the icon
   */
  @Prop() color: Color = "neutral-600";

  private BASE_CLASS = "sk-icon";

  render() {
    try {
      const IconComponent: FunctionalComponent<IconSVGProps> = getIcon(
        this.icon
      );
      return (
        <Host class={this.BASE_CLASS}>
          <IconComponent
            baseClass={this.BASE_CLASS}
            size={this.size}
            color={this.color}
          />
        </Host>
      );
    } catch (e) {
      if (e instanceof Error) {
        // eslint-disable-next-line no-console
        console.error(e.message);
      }
      return <Host></Host>;
    }
  }

  getCssClassMap() {
    return clsx("sk-icon");
  }
}
