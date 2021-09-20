import React from "react";

import { useStore } from "@app/storeContext";
import { SkAvatar } from "@commure/sidekick-components-react";

export const UserDisplay: React.FC = () => {
  const store = useStore();
  const userInfo = store?.userInfo;
  return (
    <div className="user-display-container">
      {userInfo && (
        <>
          <SkAvatar src={userInfo.userPhoto} />
          <div className="user-info">
            <div className="user-info_name">{userInfo.userName}</div>
            <div className="user-info_email">{userInfo.userEmail}</div>
          </div>
        </>
      )}
    </div>
  );
};
