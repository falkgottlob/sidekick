import { PRIVACY_POLICY_URL, TERMS_AND_CONDITIONS_URL } from "@app/static";

const BASE_CLASS = "terms-link";
interface LinkProps {
  type: "PRIVACY" | "TERMS";
  size?: "small" | "large";
}
const openWindow = (url: string) => {
  window.electron.openDocumentLink(url);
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
      role={`link-to-terms-${type}__${size}`}
      onClick={() => {
        openWindow(link);
      }}
    >
      {text}
    </button>
  );
};
