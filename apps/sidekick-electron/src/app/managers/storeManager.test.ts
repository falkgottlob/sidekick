/* eslint-disable import/first */
const mockStore = {
  get: jest.fn(),
  set: jest.fn(),
  delete: jest.fn(),
  store: { wholeStore: true }
};

import { StoreKey } from "@commure/sidekick-utils";

import { StoreManager } from "./storeManager";

jest.mock("electron-store", () => jest.fn(() => mockStore));

beforeEach(() => jest.clearAllMocks());

describe("StoreManager", () => {
  describe("getElectronStoreValue", () => {
    beforeEach(() => {
      mockStore.get.mockReturnValue({ hello: true });
    });

    it("should return a value from the store", () => {
      const returnValue = StoreManager.getElectronStoreValue(
        StoreKey.UNIQUE_DEVICE_ID
      );

      expect(returnValue).toEqual({
        hello: true
      });
    });

    it("should retrieve the right key from the store", () => {
      StoreManager.getElectronStoreValue(StoreKey.UNIQUE_DEVICE_ID);

      expect(mockStore.get).toBeCalledWith(StoreKey.UNIQUE_DEVICE_ID);
    });
  });

  describe("getReactStoreValue", () => {
    beforeEach(() => {
      mockStore.get.mockReturnValue({ hello: true });
    });

    it("should return a value from the store", () => {
      const returnValue = StoreManager.getReactStoreValue(
        StoreKey.OPEN_CHANNEL_USER_INFO
      );

      expect(returnValue).toEqual({
        hello: true
      });
    });

    it("should retrieve the right key from the store", () => {
      StoreManager.getReactStoreValue(StoreKey.OPEN_CHANNEL_USER_INFO);

      expect(mockStore.get).toBeCalledWith(
        `${StoreKey.REACT_STORE}.${StoreKey.OPEN_CHANNEL_USER_INFO}`
      );
    });
  });

  describe("setElectronStoreValue", () => {
    it("should set the given key and value in the store", () => {
      StoreManager.setElectronStoreValue(StoreKey.UNIQUE_DEVICE_ID, "test");

      expect(mockStore.set).toBeCalledWith(StoreKey.UNIQUE_DEVICE_ID, "test");
    });
  });

  describe("setReactStoreValue", () => {
    it("should set the right key and value in the store", () => {
      StoreManager.setReactStoreValue(StoreKey.AUTHENTICATED_WITH_GOOGLE, true);

      expect(mockStore.set).toBeCalledWith(
        `${StoreKey.REACT_STORE}.${StoreKey.AUTHENTICATED_WITH_GOOGLE}`,
        true
      );
    });
  });

  describe("deleteFromReactStore", () => {
    it("should the delete the right key from the store", () => {
      StoreManager.deleteFromReactStore(StoreKey.AUTHENTICATED_WITH_GOOGLE);

      expect(mockStore.delete).toBeCalledWith(
        `${StoreKey.REACT_STORE}.${StoreKey.AUTHENTICATED_WITH_GOOGLE}`
      );
    });
  });

  describe("deleteFromElectronStore", () => {
    it("should delete the given key from the store", () => {
      StoreManager.deleteFromElectronStore(StoreKey.UNIQUE_DEVICE_ID);

      expect(mockStore.delete).toBeCalledWith(StoreKey.UNIQUE_DEVICE_ID);
    });
  });

  describe("getReactStore", () => {
    beforeEach(() => {
      mockStore.get.mockReturnValue({ hello: true });
    });

    it("should return a value from the store", () => {
      const returnValue = StoreManager.getReactStore();

      expect(returnValue).toEqual({ hello: true });
    });

    it("should retrieve the right value from the store", () => {
      StoreManager.getReactStore();

      expect(mockStore.get).toBeCalledWith(StoreKey.REACT_STORE);
    });
  });

  describe("getElectronStore", () => {
    it("should return the entire store", () => {
      const returnValue = StoreManager.getElectronStore();

      expect(returnValue).toBe(mockStore.store);
    });
  });

  describe("getStoreObject", () => {
    it("should return the underlying store instance", () => {
      const returnValue = StoreManager.getStoreObject();

      expect(returnValue).toBe(mockStore);
    });
  });
});
