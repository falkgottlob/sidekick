import React, { ComponentProps } from "react";

import { SkIcon } from "@commure/sidekick-components-react";

type IconName = ComponentProps<typeof SkIcon>["icon"];

const OfflineBaseCard: React.FC<{
  title: string;
  text: string;
  icon: IconName;
  onDismiss?: () => void;
}> = ({ title, text, icon, onDismiss }) => (
  <div className="sk-offline-card">
    <SkIcon icon={icon} color="neutral-white" />
    <div className="sk-offline-card__content">
      <h3 className="sk-offline-card__title">{title}</h3>
      <p className="sk-offline-card__text">{text}</p>
    </div>
    <button className="sk-offline-card__dismiss" onClick={onDismiss}>
      <SkIcon icon="CLOSE" />
    </button>
  </div>
);

export const OfflineCard: React.FC<{
  isOffline?: boolean;
  onDismiss?: () => void;
}> = ({ isOffline, onDismiss }) => (
  <>
    {isOffline ? (
      <OfflineBaseCard
        title="You are currently working offline"
        text="Some of the actions might be restricted"
        icon="CLOUD_CROSSED"
        onDismiss={onDismiss}
      />
    ) : (
      <OfflineBaseCard
        title="You are back online"
        text="Explore all that Sidekick has to offer"
        icon="CHECK"
        onDismiss={onDismiss}
      />
    )}
  </>
);
