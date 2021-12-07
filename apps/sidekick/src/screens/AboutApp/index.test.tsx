import {
  DEFAULT_UNAUTHENTICATED_STORE,
  developerInfo,
  sampleApp
} from "@app/static";
import { StoreProvider } from "@app/StoreContext";
import { ElectronStore } from "@commure/sidekick-utils";
import {
  act,
  screen,
  render,
  fireEvent,
  within,
  waitFor
} from "@testing-library/react";

import { AboutApp } from ".";

const mockPush = jest.fn();
const mockBack = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    push: mockPush,
    goBack: mockBack
  }),
  useParams: () => ({
    appId: "1232323"
  })
}));

const displayInfo = {
  categories: sampleApp.customData.categories[0],
  version: sampleApp.version,
  lastUpdated: sampleApp.lastUpdated,
  developerName: "Commure Inc."
};

let updateStoreCallback:
  | ((newStoreValues: ElectronStore | undefined) => void)
  | undefined;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    getElectronStoreValues: jest.fn(async () => {
      return { ...DEFAULT_UNAUTHENTICATED_STORE, installedApps: [sampleApp] };
    }),
    getDeveloperInfo: jest.fn(async () => developerInfo),
    closeBrowserView: jest.fn(),
    setVisibleBrowserView: jest.fn(),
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
        <AboutApp />
      </StoreProvider>
    );
  });
});

describe("AboutApp render", (): void => {
  it("should display details about the app", () => {
    const { getByTestId } = screen;

    const appBody = getByTestId("about-app__body");

    const appVersion = within(appBody).getByText(displayInfo.version);
    const developerName = within(appBody).getByText(displayInfo.developerName);

    expect(appVersion).toBeInTheDocument();
    expect(developerName).toBeInTheDocument();
  });

  it("should route user to previous page on 'Back to App'", async () => {
    act(() => {
      fireEvent.click(screen.getByText("Back to App"));
    });

    await waitFor(() => {
      expect(mockBack).toBeCalled();
    });
  });
});

describe("appToUninstall is true", (): void => {
  it("should route to uninstall screen", async () => {
    act(() => {
      fireEvent.click(screen.getByLabelText("card-menu__kebab-menu"));
    });

    await waitFor(() =>
      expect(screen.getByText("Uninstall")).toBeInTheDocument()
    );
    await act(async () => {
      fireEvent.click(screen.getByText("Uninstall"));
    });

    //await act(async () => {});
    expect(mockPush).toHaveBeenCalledWith("/uninstall/1232323");
  });
});
