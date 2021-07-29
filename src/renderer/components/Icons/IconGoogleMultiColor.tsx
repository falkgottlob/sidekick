import React from "react";

type GoogleMulticolorIconProps = { size?: number; className?: string };
const IconGoogleMultiColor: React.FC<GoogleMulticolorIconProps> = ({
  size = 30,
  className
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.68 8.18153C15.68 7.61426 15.6291 7.0688 15.5345 6.54517H8V9.63971H12.3055C12.12 10.6397 11.5564 11.487 10.7091 12.0543V14.0615H13.2945C14.8073 12.6688 15.68 10.6179 15.68 8.18153Z"
        fill="#4285F4"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.99968 16C10.1597 16 11.9706 15.2836 13.2942 14.0618L10.7088 12.0545C9.9924 12.5345 9.07604 12.8181 7.99968 12.8181C5.91604 12.8181 4.1524 11.4109 3.52331 9.51996H0.850586V11.5927C2.16695 14.2072 4.8724 16 7.99968 16Z"
        fill="#34A853"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.52364 9.51983C3.36364 9.03983 3.27273 8.5271 3.27273 7.99983C3.27273 7.47256 3.36364 6.95983 3.52364 6.47983V4.4071H0.850909C0.309091 5.4871 0 6.70892 0 7.99983C0 9.29074 0.309091 10.5126 0.850909 11.5926L3.52364 9.51983Z"
        fill="#FBBC05"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.99968 3.18182C9.17422 3.18182 10.2288 3.58545 11.0579 4.37818L13.3524 2.08364C11.9669 0.792727 10.156 0 7.99968 0C4.8724 0 2.16695 1.79273 0.850586 4.40727L3.52331 6.48C4.1524 4.58909 5.91604 3.18182 7.99968 3.18182Z"
        fill="#EA4335"
      />
    </svg>
  );
};

export default IconGoogleMultiColor;
