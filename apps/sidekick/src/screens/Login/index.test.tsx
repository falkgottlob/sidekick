import { ReactStore } from "@commure/sidekick-utils";
import { act, screen, render, fireEvent } from "@testing-library/react";

import { Login } from ".";
import { StoreProvider } from "../../StoreContext";

const mockHistoryReplace = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    replace: mockHistoryReplace
  })
}));

const NOT_AUTHENTICATED: ReactStore = {
  authenticatedWithGoogle: false,
  installLocations: {},
  installedApps: [],
  localApps: [],
  authenticatedWithOpenChannel: false,
  updateUserTerms: {
    shouldUpdate: false,
    sha: ""
  }
};

const AUTHENTICATED: ReactStore = {
  ...NOT_AUTHENTICATED,
  authenticatedWithGoogle: true
};

let updateStoreCallback: (newStoreValues: ReactStore | undefined) => void;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    openGoogleAuthView: jest.fn(),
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
        <Login />
      </StoreProvider>
    );
  });
});

describe("Login", (): void => {
  it("should render login screen", () => {
    const { getByText } = screen;
    expect(
      getByText("Kickstart your clinical workflows with Commure Sidekick")
    ).toBeInTheDocument();
  });

  it("should have google login button", () => {
    const { getByText } = screen;
    expect(getByText("Sign in with Google")).toBeInTheDocument();
  });

  it("should attempt to open google login when login button is clicked", () => {
    const { getByText } = screen;
    fireEvent.click(getByText("Sign in with Google"));
    expect(window.electron.openGoogleAuthView).toHaveBeenCalled();
  });

  it("should redirect to home screen automatically if authenticated", () => {
    act(() => {
      updateStoreCallback(AUTHENTICATED);
    });
    expect(mockHistoryReplace).toHaveBeenCalledWith("/app-view");
  });
});
