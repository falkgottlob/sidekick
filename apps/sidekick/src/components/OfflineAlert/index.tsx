import React, { useState } from "react";

import { OfflineCard } from "@app/components/OfflineCard";
import { useStore } from "@app/StoreContext";

export const OfflineAlert: React.FC = () => {
  const [cardVisible, setCardVisible] = useState(false);
  const store = useStore();

  const handleDismiss = () => {
    setCardVisible(false);
  };

  return (
    <div className="sk-offline-alert">
      {cardVisible && (
        <OfflineCard isOffline={store?.isOffline} onDismiss={handleDismiss} />
      )}
    </div>
  );
};
