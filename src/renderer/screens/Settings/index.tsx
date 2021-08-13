import React from "react";
import { useParams } from "react-router-dom";
import { UserDisplay } from "@/renderer/components";

const SETTINGS_TEXT = "Settings";

export const Settings: React.FC = () => {
  // @ts-ignore: Property 'userInfo' does not exist on type '{}'
  const { userInfo } = useParams();
  const formatParams = userInfo?.split("-");

  return (
    <div className="settings-wrapper">
      <h1>{SETTINGS_TEXT}</h1>
      {formatParams.length && (
        <UserDisplay userName={formatParams[0]} userEmail={formatParams[1]} />
      )}
    </div>
  );
};
