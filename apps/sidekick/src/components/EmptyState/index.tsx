import React from "react";

import { IconEmptyState } from "@app/components";

export const EmptyState: React.FC = () => {
  return (
    <div className="empty-state">
      <IconEmptyState />
      <h5 className="empty-state__text">
        Enhance everyday workflows with Sidekick Apps
      </h5>
    </div>
  );
};
