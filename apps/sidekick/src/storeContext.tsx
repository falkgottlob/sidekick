import React, { createContext, useState, useEffect, useContext } from "react";
import { ReactStore } from "@sidekick/sidekick-utils";

// @ts-ignore: An argument for 'defaultValue' was not provided.
const StoreContext = createContext<ReactStore | undefined>();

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
    window.electron.electronToReact("updateStore", ([newStoreValues]) => {
      setStore(newStoreValues);
    });
  }, []);

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
};

const useStore = (): ReactStore | undefined => {
  return useContext(StoreContext);
};

export { StoreProvider, useStore };
