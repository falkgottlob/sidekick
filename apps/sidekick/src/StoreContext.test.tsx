import React from "react";

import { ReactStore } from "@commure/sidekick-utils";
import { act, render, screen } from "@testing-library/react";

import { StoreProvider, useStore } from "./StoreContext";
import { assertNotUndefined } from "./testUtils/asserts";

const StoreConsumer: React.FC = () => {
  const store = useStore();
  return <div data-testid="store">{JSON.stringify(store)}</div>;
};

const INITIAL_STORE: ReactStore = {
  authenticatedWithGoogle: false,
  installLocations: {},
  installedApps: [],
  localApps: [],
  updateUserTerms: false,
  execOfflineAction: false
};

const UPDATED_STORE: ReactStore = {
  ...INITIAL_STORE,
  authenticatedWithGoogle: true,
  authenticatedWithOpenChannel: true
};

describe("StoreProvider", () => {
  let updateStoreCallback:
    | ((newStoreValues: ReactStore | undefined) => void)
    | undefined;

  beforeAll(() => {
    window.electron = {
      ...window.electron,
      getReactStoreValues: jest.fn(async () => INITIAL_STORE),
      UpdateStoreChannel: {
        setListener: jest.fn(listener => {
          updateStoreCallback = listener;
        }),
        removeListener: jest.fn(() => {
          updateStoreCallback = undefined;
        }),
        createSender: jest.fn(() => newStoreValues => {
          updateStoreCallback?.(newStoreValues);
        })
      }
    };
  });

  beforeEach(async () => {
    await act(async () => {
      render(
        <StoreProvider>
          <StoreConsumer />
        </StoreProvider>
      );
    });
  });

  it("should provide the initial store", async () => {
    expect(screen.getByTestId("store")).toHaveTextContent(
      JSON.stringify(INITIAL_STORE)
    );
  });

  it("should provide a new store when updated", async () => {
    act(() => {
      if (assertNotUndefined(updateStoreCallback)) {
        updateStoreCallback(UPDATED_STORE);
      }
    });

    expect(screen.getByTestId("store")).toHaveTextContent(
      JSON.stringify(UPDATED_STORE)
    );
  });
});
