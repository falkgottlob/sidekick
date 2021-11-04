import { BASE_CLASS } from "../constants";
import { PrivacyPolicyLink, TermsAndConditionsLink } from "../Links";
import { TcIllustration } from "../ValueIcons";

export const TermsAndConditionsBody: React.FC = () => {
  return (
    <section className={`${BASE_CLASS}__center`}>
      <div className={`${BASE_CLASS}__icon`}>
        <TcIllustration />
      </div>
      <div className={`${BASE_CLASS}__header light`}>
        We've updated our Terms
      </div>
      <div className={`${BASE_CLASS}__subtext`}>
        To continue, please confirm that you agree to our{" "}
        <TermsAndConditionsLink size="large" /> and have read our{" "}
        <PrivacyPolicyLink size="large" />
      </div>
    </section>
  );
};
