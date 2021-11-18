/* eslint-disable import/first */
const mockStore = {
  get: jest.fn(),
  set: jest.fn(),
  delete: jest.fn(),
  onDidAnyChange: jest.fn(),
  store: { wholeStore: true }
};

import { StoreKey } from "@commure/sidekick-utils";

import { storeManager } from "./storeManager";

jest.mock("electron-store", () => jest.fn(() => mockStore));

beforeEach(() => jest.clearAllMocks());

describe("storeManager", () => {
  describe("get", () => {
    beforeEach(() => {
      mockStore.get.mockReturnValue({ hello: true });
    });

    it("should return a value from the store", () => {
      const returnValue = storeManager.get(StoreKey.UNIQUE_DEVICE_ID);

      expect(returnValue).toEqual({
        hello: true
      });
    });

    it("should retrieve the right key from the store", () => {
      storeManager.get(StoreKey.UNIQUE_DEVICE_ID);

      expect(mockStore.get).toBeCalledWith(StoreKey.UNIQUE_DEVICE_ID);
    });
  });

  describe("set", () => {
    it("should set the given key and value in the store", () => {
      storeManager.set(StoreKey.UNIQUE_DEVICE_ID, "test");

      expect(mockStore.set).toBeCalledWith(StoreKey.UNIQUE_DEVICE_ID, "test");
    });
  });

  describe("delete", () => {
    it("should delete the given key from the store", () => {
      storeManager.delete(StoreKey.UNIQUE_DEVICE_ID);

      expect(mockStore.delete).toBeCalledWith(StoreKey.UNIQUE_DEVICE_ID);
    });
  });

  describe("getElectronStore", () => {
    it("should return the entire store", () => {
      const returnValue = storeManager.getElectronStore();

      expect(returnValue).toBe(mockStore.store);
    });
  });

  describe("registerOnChangeCallback", () => {
    it("should register the callback with the underlying store", () => {
      const onChange = jest.fn();
      storeManager.registerOnChangeCallback(onChange);

      expect(mockStore.onDidAnyChange).toBeCalled();
    });
  });
});
