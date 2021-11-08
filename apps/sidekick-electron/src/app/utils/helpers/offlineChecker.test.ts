import {
  GET_APPS_ENDPOINT,
  OPEN_CHANNEL_SITE,
  StoreKey
} from "@commure/sidekick-utils";
import fetch from "node-fetch";
import { mocked } from "ts-jest/utils";

import { StoreManager } from "../../managers/storeManager";
import * as OfflineChecker from "./offlineChecker";

const mockedFetch = mocked(fetch);

const MOCK_ABORT_CONTROLLER = {
  signal: { i_am_a_signal: true },
  abort: jest.fn()
};

jest.mock("../../managers/storeManager", () => ({
  StoreManager: {
    getReactStoreValue: jest.fn(() => true),
    setReactStoreValue: jest.fn()
  }
}));

jest.mock("node-fetch", () => ({
  // eslint-disable-next-line @typescript-eslint/naming-convention
  __esModule: true,
  default: jest.fn()
}));

jest.mock("abort-controller", () => ({
  // eslint-disable-next-line @typescript-eslint/naming-convention
  __esModule: true,
  default: jest.fn(() => MOCK_ABORT_CONTROLLER)
}));

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
});

describe("OfflineChecker", () => {
  describe("triggerOfflineCheck", () => {
    describe("when OpenChannel is reachable", () => {
      beforeEach(() => {
        mockedFetch.mockImplementationOnce(() =>
          Promise.resolve({
            json: () => Promise.resolve({ apps: [] })
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
          } as any)
        );
      });

      it("should make a request to OpenChannel's apps endpoint", async () => {
        await OfflineChecker.checkOfflineStatus();

        expect(mockedFetch).toBeCalledWith(
          GET_APPS_ENDPOINT,
          expect.objectContaining({
            headers: {
              Origin: OPEN_CHANNEL_SITE,
              "Content-Type": "application/json"
            }
          })
        );
      });

      it("should set is offline to false if a request to OpenChannel succeeds", async () => {
        await OfflineChecker.checkOfflineStatus();

        expect(StoreManager.setReactStoreValue).toBeCalledWith(
          StoreKey.IS_OFFLINE,
          false
        );
      });
    });

    describe("when OpenChannel is unreachable", () => {
      beforeEach(() => {
        mockedFetch.mockImplementationOnce(() =>
          Promise.reject(new Error("OpenChannel unreachable!"))
        );
      });

      it("should set is offline to false if a request to OpenChannel succeeds", async () => {
        await OfflineChecker.checkOfflineStatus();

        expect(StoreManager.setReactStoreValue).toBeCalledWith(
          StoreKey.IS_OFFLINE,
          true
        );
      });
    });

    describe("when the request to OpenChannel hangs", () => {
      beforeEach(() => {
        mockedFetch.mockImplementationOnce(() => new Promise(jest.fn()));
      });

      it("should provide an AbortController to timeout the request", async () => {
        OfflineChecker.checkOfflineStatus();

        expect(mockedFetch).toBeCalledWith(
          GET_APPS_ENDPOINT,
          expect.objectContaining({
            signal: MOCK_ABORT_CONTROLLER.signal
          })
        );
      });

      it("should call abort on the AbortController after 15 seconds", async () => {
        OfflineChecker.checkOfflineStatus();

        expect(MOCK_ABORT_CONTROLLER.abort).not.toBeCalled();

        jest.advanceTimersByTime(1000 * 15);

        expect(MOCK_ABORT_CONTROLLER.abort).toBeCalled();
      });
    });
  });
});
