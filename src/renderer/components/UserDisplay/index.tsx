import React from "react";
import { IconAvatar } from "@/renderer/components";

type UserDisplayProps = {
  userEmail: string;
  userName: string;
};
export const UserDisplay: React.FC<UserDisplayProps> = ({
  userName,
  userEmail
}) => {
  return (
    <div className="user-display-container">
      <IconAvatar className="user-avatar" />
      <div className="user-info">
        <div className="user-info_name">{userName}</div>
        <div className="user-info_email">{userEmail}</div>
      </div>
    </div>
  );
};
