import { PRIVACY_POLICY_URL, TERMS_AND_CONDITIONS_URL } from "@app/static";
import { EventScreen, EventType } from "@commure/sidekick-utils";

const BASE_CLASS = "terms-link";
interface LinkProps {
  type: "PRIVACY" | "TERMS";
  size?: "small" | "large";
}
const openWindow = (url: string, type: string) => {
  window.electron.openDocumentLink(url);
  window.electron.trackEvent(EventType.OPEN_LEGAL_LINK, EventScreen.MAIN, {
    type
  });
};

export const LegalLink: React.FC<LinkProps> = ({ type, size = "small" }) => {
  const dispatcher = {
    PRIVACY: {
      link: PRIVACY_POLICY_URL,
      text: "Privacy Policy"
    },
    TERMS: {
      link: TERMS_AND_CONDITIONS_URL,
      text: "Terms & Conditions"
    }
  };
  const { link, text } = dispatcher[type];
  return (
    <button
      className={`${BASE_CLASS}--link-${size}`}
      data-testid={`link-to-terms-${type}__${size}`}
      onClick={() => {
        openWindow(link, type);
      }}
    >
      {text}
    </button>
  );
};
