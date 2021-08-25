import React, { createContext, useState, useEffect, useContext } from "react";
import { ElectronStore, ElectronStoreValue } from "@sidekick/sidekick-utils";

// @ts-ignore: An argument for 'defaultValue' was not provided.
const StoreContext = createContext<ElectronStore | undefined>();

const StoreProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [store, setStore] = useState<ElectronStore>();

  useEffect(() => {
    async function fetchInitialStoreValues(): Promise<ElectronStore | unknown> {
      return (await window.electron.fetchStore()) as Promise<
        ElectronStoreValue | unknown
      >;
    }
    fetchInitialStoreValues()
      // @ts-ignore: unmatched type (value: unknown) => void | PromiseLike<void>'
      .then((store: ElectronStore) => {
        setStore(store);
      })
      .catch((error: Error) => {
        console.error(error);
      });
  }, []);

  useEffect(() => {
    window.electron?.electronToReact("updateStore", ([newValue]) => {
      setStore(newValue as ElectronStore);
    });
  }, []);

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
};

const useStore = (): ElectronStore | undefined => {
  return useContext(StoreContext);
};

export { StoreProvider, useStore };
