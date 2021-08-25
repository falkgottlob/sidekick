import React from "react";
import { SvgProps } from "@sidekick/sidekick-utils";

export const IconAvatar: React.FC<SvgProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <ellipse cx="18" cy="18" rx="18" ry="18" fill="white" fillOpacity="0.3" />
      <mask id="mask0" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0">
        <ellipse cx="18" cy="18" rx="18" ry="18" fill="white" />
      </mask>
      <g mask="url(#mask0)">
        <ellipse
          cx="17.9994"
          cy="15.2308"
          rx="5.53846"
          ry="5.53846"
          fill="#F8FAFC"
        />
        <path
          d="M7.48794 27.1884C6.13792 28.3455 5.06703 29.7193 4.3364 31.2312C3.14996 33.6863 5.44022 36 8.16701 36L27.3694 36C30.0961 36 32.3864 33.6863 31.2 31.2312C30.4693 29.7193 29.3984 28.3455 28.0484 27.1884C26.6984 26.0312 25.0957 25.1133 23.3318 24.487C21.5679 23.8608 19.6774 23.5385 17.7682 23.5385C15.859 23.5385 13.9684 23.8608 12.2046 24.487C10.4407 25.1133 8.83796 26.0312 7.48794 27.1884Z"
          fill="#F8FAFC"
        />
      </g>
    </svg>
  );
};
