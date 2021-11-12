import React, { createContext, useState, useEffect, useContext } from "react";

import { ReactStore } from "@commure/sidekick-utils";

import { useListener } from "./screens/helpers";

export const StoreContext = createContext<ReactStore | undefined>(undefined);

const StoreProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [store, setStore] = useState<ReactStore>();

  useEffect(() => {
    async function fetchInitialStoreValues(): Promise<ReactStore> {
      return await window.electron.getReactStoreValues();
    }
    fetchInitialStoreValues()
      .then((store: ReactStore) => {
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

const useStore = (): ReactStore | undefined => {
  return useContext(StoreContext);
};

export { StoreProvider, useStore };
