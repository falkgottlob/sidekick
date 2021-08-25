import React from "react";
import { IconAvatar } from "@app/components";
import { useStore } from "@app/storeContext";

export const UserDisplay: React.FC = () => {
  const store = useStore();
  const userInfo = store?.userInfo;
  return (
    <div className="user-display-container">
      {userInfo && (
        <>
          <IconAvatar className="user-avatar" />
          <div className="user-info">
            <div className="user-info_name">{userInfo.userName}</div>
            <div className="user-info_email">{userInfo.userEmail}</div>
          </div>
        </>
      )}
    </div>
  );
};
