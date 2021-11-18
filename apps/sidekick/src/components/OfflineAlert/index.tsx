import React, { useEffect, useState } from "react";

import { OfflineCard } from "@app/components/OfflineCard";
import { useStore } from "@app/StoreContext";
import { StoreKey } from "@commure/sidekick-utils";

export const OfflineAlert: React.FC = () => {
  const [execOfflineAction, setExecOfflineAction] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const store = useStore();

  useEffect(() => {
    setExecOfflineAction(store?.execOfflineAction || false);
    setIsOffline(store?.isOffline || false);
  }, [store?.isOffline, store?.execOfflineAction]);

  const handleDismiss = () => {
    setExecOfflineAction(false);
    window.electron.updateElectronStoreValue(
      StoreKey.EXEC_OFFLINE_ACTION,
      false
    );
  };

  return (
    <div className="sk-offline-alert">
      {execOfflineAction && (
        <OfflineCard isOffline={isOffline} onDismiss={handleDismiss} />
      )}
    </div>
  );
};
