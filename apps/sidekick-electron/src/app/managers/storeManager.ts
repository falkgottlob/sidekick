import { ElectronStore } from "@commure/sidekick-utils";
import Store from "electron-store";

const store = new Store<ElectronStore>({ watch: true });

export class StoreManager {
  get<Key extends keyof ElectronStore>(key: Key): ElectronStore[Key] {
    return store.get(key);
  }

  set<Key extends keyof ElectronStore>(key: Key, value: ElectronStore[Key]) {
    store.set(key, value);
  }

  delete(key: keyof ElectronStore) {
    store.delete(key);
  }

  getElectronStore(): ElectronStore {
    return store.store;
  }

  registerOnChangeCallback(callback: (electronStore: ElectronStore) => void) {
    store.onDidAnyChange(
      electronStore => electronStore && callback(electronStore)
    );
  }
}

export const storeManager = new StoreManager();
