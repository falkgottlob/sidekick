import React, { createContext, useState, useEffect, useContext } from "react";

import { ElectronStore } from "@commure/sidekick-utils";

import { useListener } from "./screens/helpers";

export const StoreContext = createContext<ElectronStore | undefined>(undefined);

const StoreProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [store, setStore] = useState<ElectronStore>();

  useEffect(() => {
    async function fetchInitialStoreValues(): Promise<ElectronStore> {
      return await window.electron.getElectronStoreValues();
    }
    fetchInitialStoreValues()
      .then((store: ElectronStore) => {
        setStore(store);
      })
      .catch((error: Error) => {
        console.error(error);
      });
  }, []);

  useListener(window.electron.UpdateStoreChannel, newStoreValues => {
    setStore(newStoreValues);
  });

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
};

const useStore = (): ElectronStore | undefined => {
  return useContext(StoreContext);
};

export { StoreProvider, useStore };
