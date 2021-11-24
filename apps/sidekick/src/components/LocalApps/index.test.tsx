import { ElectronStore } from "@commure/sidekick-utils";
import { fireEvent, render, screen, act } from "@testing-library/react";

import { StoreProvider } from "../../StoreContext";
import { LocalApps } from "./";

const mockHistoryPush = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    push: mockHistoryPush
  })
}));

const BASE_STORE: ElectronStore = {
  authenticatedWithGoogle: false,
  installLocations: {},
  installedApps: [],
  localApps: [
    {
      id: "0283r02730",
      name: "New Test 1",
      description: "A new description 1",
      path: ["path/to/app1"],
      version: "0.0.2"
    },
    {
      id: "3452783",
      name: "New Test 2",
      description: "A new description 2",
      path: ["path/to/app2"],
      version: "0.0.2"
    },
    {
      id: "98467382",
      name: "New Test 3",
      description: "A new description 3",
      path: ["path/to/app3"],
      version: "0.0.2"
    }
  ],
  authenticatedWithOpenChannel: false,
  userTermsStatus: {
    shouldUpdate: false,
    sha: ""
  },
  execOfflineAction: false
};

let updateStoreCallback:
  | ((newStoreValues: ElectronStore | undefined) => void)
  | undefined;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    folderSelector: jest.fn(),
    trackEvent: jest.fn(),
    getElectronStoreValues: jest.fn(async () => BASE_STORE),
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

beforeEach(async () => {
  await act(async () => {
    render(
      <StoreProvider>
        <LocalApps />
      </StoreProvider>
    );
  });
});

describe("Local Apps", () => {
  it("should render the correct amount of apps", () => {
    expect(screen.getAllByTestId("app-card__main")).toHaveLength(3);
  });
  it("should allow user to select a local app by plus icon", async () => {
    act(() => {
      fireEvent.click(screen.getByLabelText("local-apps-upload-icon"));
    });
    
    await act(async () => {});

    expect(window.electron.folderSelector).toHaveBeenCalled();
  });
  it("should allow user to select a local app by Choose app button", async () => {
    act(() => {
      fireEvent.click(screen.getByLabelText("local-apps-upload-button"));
    });
    await act(async () => {});
    expect(window.electron.folderSelector).toHaveBeenCalled();
  });
  it("should attempt to open correct app", () => {
    act(() => {
      fireEvent.click(screen.getByTestId("app-card__0283r02730"));
    });
    expect(mockHistoryPush).toHaveBeenCalledWith({
      pathname: "app-launch",
      state: {
        paths: ["path/to/app1"],
        position: {
          bottom: 0,
          height: 0,
          left: 0,
          right: 0,
          top: 0,
          width: 0,
          x: 0,
          y: 0
        }
      }
    });
  });
});
