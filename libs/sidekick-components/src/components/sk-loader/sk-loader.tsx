import { Component, h, Host, Prop } from "@stencil/core";

@Component({
  tag: "sk-loader",
  styleUrl: "sk-loader.scss",
  shadow: true
})
export class SkLoader {
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div class="sk-loader" />
      </Host>
    );
  }
}
