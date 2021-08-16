import React, { createContext, useState, useEffect, useContext } from "react";
import { ElectronStore } from "@/renderer/types";

// @ts-ignore: An argument for 'defaultValue' was not provided.
const StoreContext = createContext<ElectronStore | undefined>();

const StoreProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [store, setStore] = useState<ElectronStore>();

  useEffect(() => {
    async function fetchInitialStoreValues(): Promise<ElectronStore | unknown> {
      return await window.electron.fetchStore();
    }
    fetchInitialStoreValues()
      .then(value => {
        setStore(value);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    window.electron.electronToReact("updateStore", ([newValue]) => {
      setStore(newValue);
    });
  });

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
};

const useStore = (): ElectronStore | undefined => {
  return useContext(StoreContext);
};

export { StoreProvider, useStore };
