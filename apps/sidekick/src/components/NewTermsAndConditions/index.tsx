import { PrivacyPolicyLink, TermsAndConditionsLink } from "../LegalLinks";
import { TcIllustration } from "../ModalIcons";

const BASE_CLASS = "terms-and-conditions";

export const AGREE_TO_TERMS = "Accept and Continue";

export const NewTermsAndConditions: React.FC = () => {
  return (
    <section className={`${BASE_CLASS}__center`}>
      <div className={`${BASE_CLASS}__icon`}>
        <TcIllustration />
      </div>
      <div className={`${BASE_CLASS}__header`}>We've updated our Terms</div>
      <div className={`${BASE_CLASS}__subtext`}>
        To continue, please confirm that you agree to our{" "}
        <TermsAndConditionsLink size="large" /> and have read our{" "}
        <PrivacyPolicyLink size="large" />
      </div>
    </section>
  );
};
