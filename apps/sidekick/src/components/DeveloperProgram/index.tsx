import { DEVELOPER_PROGRAM_VALUES } from "./constants";

interface ValueProp {
  title: string;
  icon: React.FC;
}
const BASE_CLASS = "developer-program";
export const AGREE_AND_JOIN = "Join as a Developer";
// eslint-disable-next-line @typescript-eslint/naming-convention
const Value: React.FC<ValueProp> = ({ title, icon: Icon }) => {
  return (
    <div className={`${BASE_CLASS}__value`}>
      <Icon />
      <div className={`${BASE_CLASS}__value-text`}>{title}</div>
    </div>
  );
};

export const DeveloperProgram: React.FC = () => {
  return (
    <section>
      <div className={`${BASE_CLASS}__header`}>Join the Developer Program</div>
      <div className={`${BASE_CLASS}__subtext`}>
        To continue, please review and accept the terms and conditions below.
      </div>
      {DEVELOPER_PROGRAM_VALUES.map(value => (
        <Value title={value.title} icon={value.icon} key={value.title} />
      ))}
    </section>
  );
};
