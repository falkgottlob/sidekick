import {
  ElectronStore,
  ReactStore,
  StoreValue,
  StoreKey
} from "@sidekick/sidekick-utils";
import Store from "electron-store";

const store = new Store<ElectronStore>({ watch: true });

const getReactStoreKey = (key: StoreKey) => `${StoreKey.REACT_STORE}.${key}`;

export class StoreManager {
  static getElectronStoreValue(key: StoreKey): StoreValue {
    return store.get(key);
  }

  static getReactStoreValue(key: StoreKey): StoreValue {
    const reactStoreKey = getReactStoreKey(key);
    return store?.get(reactStoreKey);
  }

  static setElectronStoreValue(key: StoreKey, value: StoreValue) {
    store.set(key, value);
  }

  static setReactStoreValue(key: StoreKey, value: StoreValue) {
    const reactStoreKey = getReactStoreKey(key);
    store?.set(reactStoreKey, value);
  }

  static deleteFromReactStore(key: StoreKey) {
    const reactStoreKey = getReactStoreKey(key);
    store.delete(reactStoreKey);
  }

  static deleteFromElectronStore(key: StoreKey) {
    store.delete(key);
  }

  static getReactStore(): ReactStore {
    return store.get(StoreKey.REACT_STORE);
  }

  static getElectronStore(): ElectronStore {
    return store.store;
  }

  static getStoreObject(): Store<ElectronStore> {
    return store;
  }
}
