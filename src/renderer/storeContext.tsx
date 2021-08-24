import React, {
  createContext,
  useEffect,
  useContext,
  useReducer,
  Reducer
} from "react";
import { ReactStore } from "@/renderer/types";

// @ts-ignore: An argument for 'defaultValue' was not provided.
const StoreContext = createContext<ReactStore | undefined>();

function reducer(
  state: ReactStore | undefined,
  action: ReactStore
): ReactStore {
  return {
    ...state,
    ...action
  };
}

const StoreProvider: React.FC<{
  children: React.ReactChild;
}> = ({ children }) => {
  const [store, dispatch] = useReducer<
    Reducer<ReactStore | undefined, ReactStore>
  >(reducer, undefined);

  useEffect(() => {
    async function fetchInitialStoreValues(): Promise<ReactStore> {
      return await window.electron.fetchReactStore();
    }
    fetchInitialStoreValues()
      .then((store: ReactStore) => {
        dispatch(store);
      })
      .catch((error: Error) => {
        console.error(error);
      });
  }, []);

  useEffect(() => {
    window.electron.electronToReact("updateStore", ([newStoreValues]) => {
      dispatch(newStoreValues);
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
