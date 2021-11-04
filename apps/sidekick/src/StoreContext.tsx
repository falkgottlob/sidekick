import React, { createContext, useState, useEffect, useContext } from "react";

import { ReactStore } from "@commure/sidekick-utils";

export const StoreContext = createContext<ReactStore | undefined>(undefined);

const StoreProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [store, setStore] = useState<ReactStore>();

  useEffect(() => {
    async function fetchInitialStoreValues(): Promise<ReactStore> {
      return await window.electron.fetchReactStore();
    }
    fetchInitialStoreValues()
      .then((store: ReactStore) => {
        setStore(store);
      })
      .catch((error: Error) => {
        console.error(error);
      });
  }, []);

  useEffect(() => {
    window.electron?.electronToReact<[ReactStore | undefined]>(
      "updateStore",
      ([newStoreValues]) => {
        setStore(newStoreValues);
      }
    );
  }, []);

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
};

const useStore = (): ReactStore | undefined => {
  return useContext(StoreContext);
};

export { StoreProvider, useStore };
