import { ElectronStore, ReactStore, StoreValue } from "@/renderer/types";
import Store from "electron-store";

import * as C from "./constants";

const store = new Store<ElectronStore>({ watch: true });

const getReactStoreKey = (key: string) => `${C.REACT_STORE}.${key}`;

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
    return store.get(C.REACT_STORE);
  }

  static getElectronStore(): ElectronStore {
    return store.store;
  }

  static getStoreObject(): Store<ElectronStore> {
    return store;
  }
}
