import { LegalLink } from "../LegalLinks";
import { TcIllustration } from "../ModalIcons";

const BASE_CLASS = "terms-and-conditions";

export const NewTermsAndConditions: React.FC = () => {
  return (
    <section className={`${BASE_CLASS}__center`}>
      <div className={`${BASE_CLASS}__icon`}>
        <TcIllustration />
      </div>
      <div className={`${BASE_CLASS}__header`}>We've updated our Terms</div>
      <div className={`${BASE_CLASS}__subtext`}>
        To continue, please confirm that you agree to our{" "}
        <LegalLink size="large" type="TERMS" /> and have read our{" "}
        <LegalLink size="large" type="PRIVACY" />
      </div>
    </section>
  );
};
