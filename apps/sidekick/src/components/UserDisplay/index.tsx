import React from "react";

import { useStore } from "@app/StoreContext";
import { SkAvatar } from "@commure/sidekick-components-react";

export const UserDisplay: React.FC = () => {
  const store = useStore();

  const openChannelUserInfo = store?.openChannelUserInfo;
  return (
    <div className="user-display-container">
      {openChannelUserInfo && (
        <>
          <SkAvatar />
          <div className="user-info">
            <div className="user-info_name">{openChannelUserInfo.name}</div>
            <div className="user-info_email">{openChannelUserInfo.email}</div>
          </div>
        </>
      )}
    </div>
  );
};
