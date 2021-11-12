import { ReactStore } from "@commure/sidekick-utils";
import { act, screen, render, fireEvent } from "@testing-library/react";

import { Home } from ".";
import { StoreProvider } from "../../StoreContext";

const NOT_AUTHENTICATED: ReactStore = {
  authenticatedWithGoogle: false,
  installLocations: {},
  installedApps: [],
  localApps: [],
  authenticatedWithOpenChannel: false,
  updateUserTerms: {
    shouldUpdate: false,
    sha: "randomString"
  }
};

const AUTHENTICATED: ReactStore = {
  ...NOT_AUTHENTICATED,
  authenticatedWithOpenChannel: true,
  openChannelUserInfo: {}
};

const UPDATE_TERMS: ReactStore = {
  ...NOT_AUTHENTICATED,
  updateUserTerms: {
    shouldUpdate: true,
    sha: "randomString"
  }
};

let updateStoreCallback: (newStoreValues: ReactStore | undefined) => void;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    openAppStore: jest.fn(),
    logout: jest.fn(),
    fetchReactStore: jest.fn(async () => NOT_AUTHENTICATED),
    setListenerForUpdateStore: jest.fn(listener => {
      updateStoreCallback = listener;
    })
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
      updateStoreCallback(AUTHENTICATED);
    });
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Explore Sidekick Apps"));
    expect(window.electron.openAppStore).toHaveBeenCalled();
  });
});

describe("When updateUserTerms is true", () => {
  beforeEach(() => {
    act(() => {
      updateStoreCallback(UPDATE_TERMS);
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
