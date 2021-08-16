import React, { createContext, useState, useEffect, useContext } from "react";

type Store = {
  [key: string]: any;
};
// @ts-ignore: An argument for 'defaultValue' was not provided.
const StoreContext = createContext<Store | undefined>();

const StoreProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [store, setStore] = useState<Store>();

  useEffect(() => {
    async function fetchInitialStoreValues() {
      setStore(await window.electron!.fetchStore());
    }
    fetchInitialStoreValues();
  }, []);

  useEffect(() => {
    window.electron!.electronToReact("updateStore", ([newValue]) => {
      setStore(newValue);
    });
  });

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
};

const useStore = (): Store | undefined => {
  return useContext(StoreContext);
};

export { StoreProvider, useStore };
