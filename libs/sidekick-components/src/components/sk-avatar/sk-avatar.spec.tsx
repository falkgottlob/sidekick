import { newSpecPage } from "@stencil/core/testing";
import { SkAvatar } from "./sk-avatar";

describe("sk-avatar", () => {
  it("renders", async () => {
    const { root } = await newSpecPage({
      components: [SkAvatar],
      html: "<sk-avatar></sk-avatar>"
    });
    expect(root).toEqualHtml(`
      <sk-avatar>
        <mock:shadow-root>
          <div aria-hidden="true" class="sk-avatar">
            <svg class="sk-avatar__svg" fill="none" height="36" viewBox="0 0 36 36" width="36" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="18.0002" cy="18" fill="#D4DCFC" rx="18" ry="18"></ellipse>
              <mask height="36" id="mask0" mask-type="alpha" maskUnits="userSpaceOnUse" width="37" x="0" y="0">
                <ellipse cx="18.0002" cy="18" fill="#D4DCFC" rx="18" ry="18"></ellipse>
              </mask>
              <g mask="url(#mask0)">
                <circle cx="18.0001" cy="15.2308" fill="#ECF0FE" r="5.53846"></circle>
                <path d="M7.48903 27.1884C6.13901 28.3455 5.06812 29.7193 4.33749 31.2312C3.15104 33.6863 5.44131 36 8.1681 36L27.3705 36C30.0972 36 32.3875 33.6863 31.2011 31.2312C30.4704 29.7193 29.3995 28.3455 28.0495 27.1884C26.6995 26.0312 25.0968 25.1133 23.3329 24.487C21.569 23.8608 19.6785 23.5385 17.7693 23.5385C15.8601 23.5385 13.9695 23.8608 12.2056 24.487C10.4418 25.1133 8.83905 26.0312 7.48903 27.1884Z" fill="#ECF0FE"></path>
                <circle cx="18" cy="18" r="17.5" stroke="#092795" stroke-opacity="0.1"></circle>
              </g>
           </svg>
          </div>
        </mock:shadow-root>
      </sk-avatar>
    `);
  });

  it("renders with values", async () => {
    const { root } = await newSpecPage({
      components: [SkAvatar],
      html: `<sk-avatar src="https://avatars.githubusercontent.com/u/39318269"></sk-avatar>`
    });
    expect(root).toEqualHtml(`
      <sk-avatar src="https://avatars.githubusercontent.com/u/39318269">
        <mock:shadow-root>
          <div aria-hidden="true" class="sk-avatar">
            <img alt="Avatar image" class="sk-avatar__img" src="https://avatars.githubusercontent.com/u/39318269">
          </div>
        </mock:shadow-root>
      </sk-avatar>
    `);
  });
});
