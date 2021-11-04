import { TERMS_AND_CONDITIONS_URL } from "@app/static";

import { BASE_CLASS, LinkProps } from "../constants";
import { openWindow } from "../helpers";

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
