import {
  ElectronStore,
  ReactStore,
  StoreValue
} from "@sidekick/sidekick-utils";
import Store from "electron-store";

import { REACT_STORE } from "../utils/constants";

const store = new Store<ElectronStore>({ watch: true });

const getReactStoreKey = (key: string) => `${REACT_STORE}.${key}`;

export class StoreManager {
  static getElectronStoreValue(key: string): StoreValue {
    return store.get(key);
  }

  static getReactStoreValue(key: string): StoreValue {
    const reactStoreKey = getReactStoreKey(key);
    return store?.get(reactStoreKey);
  }

  static setElectronStoreValue(key: string, value: StoreValue) {
    store.set(key, value);
  }

  static setReactStoreValue(key: string, value: StoreValue) {
    const reactStoreKey = getReactStoreKey(key);
    store?.set(reactStoreKey, value);
  }

  static deleteFromReactStore(key: string) {
    const reactStoreKey = getReactStoreKey(key);
    store.delete(reactStoreKey);
  }

  static deleteFromElectronStore(key: string) {
    store.delete(key);
  }

  static getReactStore(): ReactStore {
    return store.get(REACT_STORE);
  }

  static getElectronStore(): ElectronStore {
    return store.store;
  }

  static getStoreObject(): Store<ElectronStore> {
    return store;
  }
}
