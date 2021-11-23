import {
  DEFAULT_UNAUTHENTICATED_STORE,
  sampleApp,
  uninstallResponse
} from "@app/static";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

import { UninstallApp } from ".";
import { StoreProvider } from "@app/StoreContext";
import { ElectronStore } from "@commure/sidekick-utils";

const mockHistoryPush = jest.fn();
const mockHistoryBack = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    push: mockHistoryPush,
    goBack: mockHistoryBack
  }),
  useParams: () => ({
    appId: "1232323"
  })
}));

let updateStoreCallback:
  | ((newStoreValues: ElectronStore | undefined) => void)
  | undefined;

beforeAll(() => {
  window.electron = {
    ...window.electron,
    getElectronStoreValues: jest.fn(async () => {
      return { ...DEFAULT_UNAUTHENTICATED_STORE, installedApps: [sampleApp] };
    }),
    uninstallApp: jest.fn(async () => {
      return uninstallResponse;
    }),
    closeBrowserView: jest.fn(),
    reloadAppStore: jest.fn(),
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
        <UninstallApp />
      </StoreProvider>
    );
  });
});
describe("Uninstall view", () => {
  it("should confirm app to uninstall", () => {
    const { getByText } = screen;
    expect(
      getByText("Are you sure you want to uninstall Testing App?")
    ).toBeInTheDocument();
  });

  it("should attempt to uninstall when uninstall button is clicked", async () => {
    const { getByTestId } = screen;
    act(() => {
      fireEvent.click(getByTestId("sk-uninstall-app__uninstall"));
    });
    await act(async () => {});

    expect(window.electron.uninstallApp).toHaveBeenCalled();
  });

  it("should render loader when uninstalling", async () => {
    const { getByTestId } = screen;
    await act(async () => {
      fireEvent.click(getByTestId("sk-uninstall-app__uninstall"));
    });
    await act(async () => {});

    await waitFor(() => expect(getByTestId("sk-uninstall-app__loader")).toBeInTheDocument());

    //expect(getByTestId("sk-uninstall-app__loader")).toBeInTheDocument();
  });

  it("should attempt to cancel when cancel button is clicked", async () => {
    const { getByTestId } = screen;

    fireEvent.click(getByTestId("sk-uninstall-app__cancel"));

    expect(mockHistoryBack).toHaveBeenCalled();
  });
});
