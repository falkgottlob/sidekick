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

        <svg
          class="sk-loader"
          width="34"
          height="34"
          viewBox="0 0 34 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            class="sk-loader__bg"
            d="M34 17C34 26.3888 26.3888 34 17 34C7.61116 34 0 26.3888 0 17C0 7.61116 7.61116 0 17 0C26.3888 0 34 7.61116 34 17ZM1.7 17C1.7 25.45 8.55004 32.3 17 32.3C25.45 32.3 32.3 25.45 32.3 17C32.3 8.55004 25.45 1.7 17 1.7C8.55004 1.7 1.7 8.55004 1.7 17Z"
            fill="#D4DCFC"
          />
          <path
            class="sk-loader__path"
            d="M17 -7.43094e-07C19.2325 -8.40678e-07 21.4431 0.439715 23.5056 1.29405C25.5682 2.14838 27.4422 3.40059 29.0208 4.97918C30.5994 6.55778 31.8516 8.43185 32.706 10.4944C33.5603 12.5569 34 14.7675 34 17L32.3 17C32.3 14.9908 31.9043 13.0012 31.1354 11.1449C30.3665 9.28866 29.2395 7.602 27.8187 6.18127C26.398 4.76053 24.7113 3.63354 22.8551 2.86464C20.9988 2.09575 19.0092 1.7 17 1.7L17 -7.43094e-07Z"
            fill="#4369F4"
          />
        </svg>
      </Host>
    );
  }
}
