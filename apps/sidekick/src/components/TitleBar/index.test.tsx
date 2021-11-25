import { DEFAULT_UNAUTHENTICATED_STORE } from "@app/static";
import { assertNotUndefined } from "@app/testUtils/asserts";
import { ElectronStore } from "@commure/sidekick-utils";
import { act, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";

import { TitleBar } from ".";
import { StoreProvider } from "../../StoreContext";

const OFFLINE_STORE: ElectronStore = {
  ...DEFAULT_UNAUTHENTICATED_STORE,
  isOffline: true
};

let updateStoreCallback:
  | ((newStoreValues: ElectronStore | undefined) => void)
  | undefined;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    getElectronStoreValues: jest.fn(async () => DEFAULT_UNAUTHENTICATED_STORE),
    UpdateStoreChannel: {
      setListener: jest.fn(listener => {
        updateStoreCallback = listener;
      }),
      removeListener: jest.fn(() => {
        updateStoreCallback = undefined;
      }),
      createSender: () => newStoreValues => {
        updateStoreCallback?.(newStoreValues);
      }
    }
  };
});

const onSettingsToggle = jest.fn();

beforeEach(async () => {
  await act(async () => {
    render(
      <MemoryRouter>
        <StoreProvider>
          <TitleBar onSettingsToggle={onSettingsToggle} settingsActive />
        </StoreProvider>
      </MemoryRouter>
    );
  });
});

describe("TitleBar is rendered", () => {
  it("should have commure logo", () => {
    expect(screen.getByTestId("sk-title-bar__logo")).toBeInTheDocument();
  });
  it("should not have offline logo", () => {
    expect(screen.queryByTestId("sk-title-bar__offline__logo")).toBeNull();
  });
});

describe("Offline mode", () => {
  it("should contain offline icon", () => {
    act(() => {
      if (assertNotUndefined(updateStoreCallback)) {
        updateStoreCallback(OFFLINE_STORE);
      }
    });

    expect(
      screen.getByTestId("sk-title-bar__offline__logo")
    ).toBeInTheDocument();
  });
});
