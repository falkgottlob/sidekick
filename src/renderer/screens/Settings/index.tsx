import React, { useEffect, useState } from "react";
import { UserDisplay } from "@/renderer/components";
import { DisplayUserInfo } from "@/renderer/types";

const SETTINGS_TEXT = "Settings";

export const Settings: React.FC = () => {
  const [userInfo, setUserInfo] = useState<DisplayUserInfo>();

  useEffect(() => {
    async function fetchCurrentUser() {
      const result = await window.electron!.getUserInfo();
      console.log("result", result);
      setUserInfo(result);
    }

    fetchCurrentUser();
  }, []);

  return (
    <div className="settings-wrapper">
      <h1>{SETTINGS_TEXT}</h1>
      {userInfo && (
        <UserDisplay
          userName={userInfo.userName}
          userEmail={userInfo.userEmail}
        />
      )}
    </div>
  );
};
