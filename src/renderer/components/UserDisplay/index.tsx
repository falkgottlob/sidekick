import React from "react";
import { IconAvatar } from "@/renderer/components";
import { useStoredUser } from "@/renderer/screens";

export const UserDisplay: React.FC = () => {
  const userInfo = useStoredUser();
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
