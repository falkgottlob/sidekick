import {
  DEFAULT_UNAUTHENTICATED_STORE,
  sampleApp,
  uninstallResponse
} from "@app/static";
import { StoreProvider } from "@app/StoreContext";
import { ElectronStore } from "@commure/sidekick-utils";
import { act, screen, render, fireEvent } from "@testing-library/react";

import { SidekickApp } from ".";

const mockHistoryPush = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    push: mockHistoryPush
  }),
  useParams: () => ({
    appId: "1232323",
    position: "103"
  })
}));
const appInfo = {
  app: sampleApp,
  aboutApp: jest.fn()
};

let updateStoreCallback:
  | ((newStoreValues: ElectronStore | undefined) => void)
  | undefined;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    openGoogleAuthView: jest.fn(),
    uninstallApp: jest.fn(async () => {
      return uninstallResponse;
    }),
    getElectronStoreValues: jest.fn(async () => {
      return { ...DEFAULT_UNAUTHENTICATED_STORE, installedApps: [sampleApp] };
    }),
    closeBrowserView: jest.fn(),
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
        <SidekickApp />
      </StoreProvider>
    );
  });
});

describe("SidekickApp render", (): void => {
  it("should render the app header", () => {
    const { getByTestId } = screen;
    expect(getByTestId("sk-app-remote__header")).toBeInTheDocument();
  });

  it("should show loader if app is not yet loaded", () => {
    const { getByTestId } = screen;
    expect(getByTestId("loader")).toBeInTheDocument();
  });
});

describe("Sidekick app menu display", (): void => {
  it("should attempt to route to home when close is pressed", () => {
    const { getByLabelText } = screen;
    fireEvent.click(getByLabelText("sk-app-remote__header-close-icon"));
    expect(mockHistoryPush).toHaveBeenCalledWith("/home");
  });

  it("should display app name", () => {
    const { getByText } = screen;
    expect(getByText("Testing App")).toBeInTheDocument();
  });

  it("should display the first app category only", () => {
    const { getByTestId } = screen;
    expect(getByTestId("sk-app-remote__header-category").innerHTML).toBe(
      appInfo.app.customData.categories[0]
    );
  });
});
