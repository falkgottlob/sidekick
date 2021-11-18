import { assertNotUndefined } from "@app/testUtils/asserts";
import { ElectronStore } from "@commure/sidekick-utils";
import { act, screen, render, fireEvent } from "@testing-library/react";

import { Home } from ".";
import { StoreProvider } from "../../StoreContext";

const NOT_AUTHENTICATED: ElectronStore = {
  authenticatedWithGoogle: false,
  installLocations: {},
  installedApps: [],
  localApps: [],
  authenticatedWithOpenChannel: false,
  updateUserTerms: false,
  execOfflineAction: false
};

const AUTHENTICATED: ElectronStore = {
  ...NOT_AUTHENTICATED,
  authenticatedWithOpenChannel: true,
  openChannelUserInfo: {}
};

const UPDATE_TERMS: ElectronStore = {
  ...NOT_AUTHENTICATED,
  updateUserTerms: true
};

let updateStoreCallback:
  | ((newStoreValues: ElectronStore | undefined) => void)
  | undefined;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    openAppStore: jest.fn(),
    logout: jest.fn(),
    getElectronStoreValues: jest.fn(async () => NOT_AUTHENTICATED),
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
        <Home />
      </StoreProvider>
    );
  });
});

describe("Home", (): void => {
  it("should show loader if not yet authenticated with open channel", () => {
    const { getByTestId } = screen;
    expect(getByTestId("loader")).toBeInTheDocument();
  });

  it("should click Explore Sidekick Apps button opens app store", () => {
    act(() => {
      if (assertNotUndefined(updateStoreCallback)) {
        updateStoreCallback(AUTHENTICATED);
      }
    });
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Explore Sidekick Apps"));
    expect(window.electron.openAppStore).toHaveBeenCalled();
  });
});

describe("When updateUserTerms is true", () => {
  beforeEach(() => {
    act(() => {
      if (assertNotUndefined(updateStoreCallback)) {
        updateStoreCallback(UPDATE_TERMS);
      }
    });
  });

  it("should render TermsModal if updateUserTerms is true", () => {
    const { getByTestId } = render(<Home />);
    expect(getByTestId("terms-modal")).toBeInTheDocument();
  });

  it("should logout if updateUserTerms is true and Cancel is pressed", () => {
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Cancel"));
    expect(window.electron.logout).toHaveBeenCalled();
  });
});
