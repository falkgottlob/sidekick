import { PRIVACY_POLICY_URL } from "@app/static";

import { openWindow } from "./helpers";
import { LinkProps } from "./types";

const BASE_CLASS = "terms-link";

export const PrivacyPolicyLink: React.FC<LinkProps> = ({ size = "small" }) => {
  return (
    <button
      className={`${BASE_CLASS}--link-${size}`}
      onClick={() => {
        openWindow(PRIVACY_POLICY_URL);
      }}
    >
      Privacy Policy
    </button>
  );
};
