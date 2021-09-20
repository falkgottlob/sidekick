import { Component, h, Host, Prop, Listen, Element } from "@stencil/core";
import { hasShadowDom } from "../../utils";
import clsx from "clsx";

const BASE_CLASS = "sk-button";

@Component({
  tag: "sk-button",
  styleUrl: "sk-button.scss",
  shadow: true
})
export class SkButton {
  @Element() hostElement: HTMLSkButtonElement;

  /** (optional) The size of the button */
  @Prop() size: "small" | "large" = "large";
  /** (optional) The size adjustment of the button */
  @Prop() fit: "tight" | "loose" = "tight";
  /** (optional) Button variant */
  @Prop() variant: "primary" | "secondary" = "primary";
  /** (optional) whether the button is on a primary color surface */
  @Prop() isOnPrimary?: boolean = false;
  /**(optional) if `true`, cursor will be set to `default` rather than `pointer`*/
  @Prop() isCursorDefault?: boolean = false;
  /** (optional) If `true`, the button is disabled */
  @Prop() isDisabled?: boolean = false;
  /** (optional) Button type */
  @Prop() type?: "reset" | "submit" | "button";
  /** (optional) Set to `true` when the button contains only an icon */
  @Prop() isIconOnly?: boolean = false;
  /** (optional) Icon position related to the label */
  @Prop({ reflect: true }) iconPosition: "before" | "after" = "before";
  /** (optional) aria-label attribute needed for icon-only buttons */
  @Prop() ariaLabel: string;
  /** (optional) When present, an <a> tag will be used */
  @Prop() href?: string;
  /** (optional) The target attribute for the <a> tag */
  @Prop() target?: string = "_self";
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) If `true`, a download is triggered */
  @Prop() isDownload?: boolean = false;

  /**
   * Prevent clicks from being emitted from the host
   * when the component is `disabled`.
   */
  @Listen("click", { capture: true })
  handleHostClick(event: Event) {
    if (this.isDisabled === true) {
      event.stopImmediatePropagation();
    }
  }

  /**
   * Hack to make the button behave has expected when inside forms.
   * @see https://github.com/ionic-team/ionic-framework/blob/master/core/src/components/button/button.tsx#L155-L175
   */
  private handleClick = (ev: Event) => {
    // No need to check for `disabled` because disabled buttons won't emit clicks
    if (hasShadowDom(this.hostElement)) {
      const form = this.hostElement.closest("form");
      if (form) {
        ev.preventDefault();

        const fakeButton = document.createElement("button");
        if (this.type) {
          fakeButton.type = this.type;
        }
        fakeButton.style.display = "none";
        form.appendChild(fakeButton);
        fakeButton.click();
        fakeButton.remove();
      }
    }
  };

  connectedCallback() {
    this.setIconPositionProp();
  }

  /**
   * Detect whether the last node is an element (not text).
   * If so, it's probably an icon, so we set `iconPosition` to `after`.
   */
  private setIconPositionProp() {
    const nodes = Array.from(this.hostElement.childNodes).filter(node => {
      // ignore empty text nodes, which are probably due to formatting
      return !(node.nodeType === 3 && node.nodeValue.trim() === "");
    });
    if (
      !this.isIconOnly &&
      nodes[nodes.length - 1].nodeName.substr(0, 10) === "SK-ICON"
    ) {
      this.iconPosition = "after";
    }
  }

  render() {
    const basePart = clsx(
      "base",
      this.variant && `${this.variant}`,
      this.isIconOnly && "icon-only",
      !this.isIconOnly && this.iconPosition,
      this.isDisabled && "disabled"
    );

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        {this.href ? (
          <a
            class={this.getCssClassMap()}
            href={this.href}
            download={this.isDownload}
            target={this.target}
            rel={this.target === "_blank" ? "noopener noreferrer" : undefined}
            aria-label={this.ariaLabel}
            part={basePart}
          >
            <slot />
          </a>
        ) : (
          <button
            class={this.getCssClassMap()}
            onClick={this.handleClick}
            disabled={this.isDisabled}
            type={this.type}
            aria-label={this.ariaLabel}
            part={basePart}
          >
            <slot />
          </button>
        )}
      </Host>
    );
  }

  private getCssClassMap() {
    return clsx(
      BASE_CLASS,
      this.size && !this.isIconOnly && `${BASE_CLASS}--size-${this.size}`,
      this.fit && !this.isIconOnly && `${BASE_CLASS}--fit-${this.fit}`,
      this.variant && !this.isIconOnly && `${BASE_CLASS}--${this.variant}`,
      this.isOnPrimary && `${BASE_CLASS}--on-primary`,
      this.isIconOnly && `${BASE_CLASS}--icon-only`,
      this.isCursorDefault
        ? `${BASE_CLASS}--cursor-default`
        : `${BASE_CLASS}--cursor-pointer`,
      !this.isIconOnly &&
        this.iconPosition &&
        `${BASE_CLASS}--icon-${this.iconPosition}`,
      this.isDisabled && !this.href && `${BASE_CLASS}--disabled`
    );
  }
}
