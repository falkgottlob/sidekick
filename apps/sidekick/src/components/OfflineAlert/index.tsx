import React, { useEffect, useState } from "react";

import { OfflineCard } from "@app/components/OfflineCard";
import { useStore } from "@app/StoreContext";
import { StoreKey } from "@commure/sidekick-utils";

export const OfflineAlert: React.FC = () => {
  const [execOfflineAction, setExecOfflineAction] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const store = useStore();

  useEffect(() => {
    if (store?.execOfflineAction) {
      setExecOfflineAction(store?.execOfflineAction);
    }
    if (store?.isOffline) {
      setIsOffline(store?.isOffline);
    }
  }, [store]);

  const handleDismiss = () => {
    setExecOfflineAction(false);
    window.electron.updateReactStoreValue(StoreKey.EXEC_OFFLINE_ACTION, false);
  };

  return (
    <div className="sk-offline-alert">
      {execOfflineAction && (
        <OfflineCard isOffline={isOffline} onDismiss={handleDismiss} />
      )}
    </div>
  );
};
