import { TERMS_AND_CONDITIONS_URL } from "@app/static";

import { openWindow } from "./helpers";
import { LinkProps } from "./types";

const BASE_CLASS = "terms-link";

export const TermsAndConditionsLink: React.FC<LinkProps> = ({
  size = "small"
}) => {
  return (
    <button
      className={`${BASE_CLASS}--link-${size}`}
      onClick={() => {
        openWindow(TERMS_AND_CONDITIONS_URL);
      }}
    >
      Terms &amp; Conditions
    </button>
  );
};
