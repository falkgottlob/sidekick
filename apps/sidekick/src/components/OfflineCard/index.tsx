import React, { ComponentProps } from "react";

import { SkIcon } from "@commure/sidekick-components-react";

type IconName = ComponentProps<typeof SkIcon>["icon"];

const OfflineBaseCard: React.FC<{
  title: string;
  text: string;
  icon: IconName;
}> = ({ title, text, icon }) => (
  <div className="sk-offline-card">
    <SkIcon icon={icon} color="neutral-white" />
    <div className="sk-offline-card__content">
      <h3 className="sk-offline-card__title">{title}</h3>
      <p className="sk-offline-card__text">{text}</p>
    </div>
  </div>
);

export const OfflineCard: React.FC<{
  isOffline?: boolean;
}> = ({ isOffline }) => (
  <>
    {isOffline ? (
      <OfflineBaseCard
        title="You are currently working offline"
        text="Some of the actions might be restricted"
        icon="CLOUD_CROSSED"
      />
    ) : (
      <OfflineBaseCard
        title="You are back online"
        text="Explore all that Sidekick has to offer"
        icon="CHECK"
      />
    )}
  </>
);
