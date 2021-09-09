import { Component, Element, h, Host, Prop } from "@stencil/core";

@Component({
  tag: "sk-loader",
  styleUrl: "sk-loader.scss",
  shadow: true
})
export class SkLoader {
  @Element() el: HTMLElement;

  /** (optional) The size of the loader in px */
  @Prop() size?: number = 34;

  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  render() {
    this.el.style.setProperty("--sk-loader-size", `${this.size}px`);

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div class="sk-loader" />
      </Host>
    );
  }
}
