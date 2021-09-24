import { ElectronStore, ReactStore, StoreKey } from "@commure/sidekick-utils";
import Store from "electron-store";

const store = new Store<ElectronStore>({ watch: true });

const getReactStoreKey = (key: StoreKey) => `${StoreKey.REACT_STORE}.${key}`;

export class StoreManager {
  static getElectronStoreValue<Key extends keyof ElectronStore>(
    key: Key
  ): ElectronStore[Key] {
    return store.get(key);
  }

  static getReactStoreValue<Key extends keyof ReactStore>(
    key: Key
  ): ReactStore[Key] {
    const reactStoreKey = getReactStoreKey(key);
    return store?.get(reactStoreKey) as ReactStore[Key];
  }

  static setElectronStoreValue<Key extends keyof ElectronStore>(
    key: Key,
    value: ElectronStore[Key]
  ) {
    store.set(key, value);
  }

  static setReactStoreValue<Key extends keyof ReactStore>(
    key: Key,
    value: ReactStore[Key]
  ) {
    const reactStoreKey = getReactStoreKey(key);
    store?.set(reactStoreKey, value);
  }

  static deleteFromReactStore(key: keyof ReactStore) {
    const reactStoreKey = getReactStoreKey(key);
    // @ts-ignore The typings for electron-store do not recognize dot notation
    store.delete(reactStoreKey);
  }

  static deleteFromElectronStore(key: keyof ElectronStore) {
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
