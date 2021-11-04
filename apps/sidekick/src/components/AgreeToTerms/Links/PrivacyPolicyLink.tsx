import { PRIVACY_POLICY_URL } from "@app/static";

import { BASE_CLASS, LinkProps } from "../constants";
import { openWindow } from "../helpers";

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
