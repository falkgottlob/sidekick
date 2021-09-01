import { Component, h, Prop, Host } from "@stencil/core";
import clsx from "clsx";

@Component({
  tag: "sk-avatar",
  styleUrl: "sk-avatar.scss",
  shadow: true
})
export class SkAvatar {
  /**
   * Path to the avatar image to display.
   */
  @Prop() src: string;

  /** (optional) Injected CSS styles */
  @Prop() styles?: string;

  render() {
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div class={this.getCssClassMap()} aria-hidden="true">
          {this.src && (
            <img class="sk-avatar__img" alt="Avatar image" src={this.src} />
          )}
          {!this.src && (
            <svg
              class="sk-avatar__svg"
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse cx="18.0002" cy="18" rx="18" ry="18" fill="#D4DCFC" />
              <mask
                id="mask0"
                mask-type="alpha"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="37"
                height="36"
              >
                <ellipse cx="18.0002" cy="18" rx="18" ry="18" fill="#D4DCFC" />
              </mask>
              <g mask="url(#mask0)">
                <circle cx="18.0001" cy="15.2308" r="5.53846" fill="#ECF0FE" />
                <path
                  d="M7.48903 27.1884C6.13901 28.3455 5.06812 29.7193 4.33749 31.2312C3.15104 33.6863 5.44131 36 8.1681 36L27.3705 36C30.0972 36 32.3875 33.6863 31.2011 31.2312C30.4704 29.7193 29.3995 28.3455 28.0495 27.1884C26.6995 26.0312 25.0968 25.1133 23.3329 24.487C21.569 23.8608 19.6785 23.5385 17.7693 23.5385C15.8601 23.5385 13.9695 23.8608 12.2056 24.487C10.4418 25.1133 8.83905 26.0312 7.48903 27.1884Z"
                  fill="#ECF0FE"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="17.5"
                  stroke="#092795"
                  stroke-opacity="0.1"
                />
              </g>
            </svg>
          )}
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return clsx("sk-avatar");
  }
}
