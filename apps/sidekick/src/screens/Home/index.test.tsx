import { ReactStore } from "@commure/sidekick-utils";
import { act, screen, render, fireEvent } from "@testing-library/react";

import { Home } from ".";
import { StoreProvider } from "../../StoreContext";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore Mock data!
const NOT_AUTHENTICATED: ReactStore = {
  authenticatedWithOpenChannel: false
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore Mock data!
const AUTHENTICATED: ReactStore = {
  authenticatedWithOpenChannel: true,
  openChannelUserInfo: {}
};

let updateStoreCallback: (store: [ReactStore]) => void;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    openAppStore: jest.fn(),
    fetchReactStore: jest.fn(async () => NOT_AUTHENTICATED),
    electronToReact: jest.fn(
      (_event, callback) => (updateStoreCallback = callback)
    )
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
      updateStoreCallback([AUTHENTICATED]);
    });
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Explore Sidekick Apps"));
    expect(window.electron.openAppStore).toHaveBeenCalled();
  });
});
