import { sampleApp } from "@app/static";
import {
  act,
  screen,
  render,
  fireEvent,
  within,
  waitFor
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import { AboutApp } from ".";

const mockHistoryPush = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    push: mockHistoryPush
  })
}));

const displayInfo = {
  categories: sampleApp.customData.categories[0],
  version: sampleApp.version,
  lastUpdated: sampleApp.lastUpdated,
  developerName: "Commure Test"
};

const state = {
  appInfo: { app: sampleApp },
  displayInfo,
  requestingLocation: { pathname: "/" }
};

beforeEach(async () => {
  await act(async () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/about-app",
            state
          }
        ]}
      >
        <AboutApp />
      </MemoryRouter>
    );
  });
});

describe("AboutApp render", (): void => {
  it("should display details about the app", () => {
    const { getByTestId } = screen;

    const appBody = getByTestId("about-app__body");

    const appVersion = within(appBody).getByText(displayInfo.version);
    const appLastUpdated = within(appBody).getByText(displayInfo.lastUpdated);
    const developerName = within(appBody).getByText(displayInfo.developerName);

    expect(appVersion).toBeInTheDocument();
    expect(appLastUpdated).toBeInTheDocument();
    expect(developerName).toBeInTheDocument();
  });

  it("should route user to previous page on 'Back to App'", async () => {
    act(() => {
      fireEvent.click(screen.getByText("Back to App"));
    });

    await waitFor(() => {
      expect(mockHistoryPush).toBeCalledWith(state.requestingLocation);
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
    act(() => {
      fireEvent.click(screen.getByText("Uninstall"));
    });

    expect(
      screen.getByText(`Are you sure you want to uninstall ${sampleApp.name}?`)
    ).toBeInTheDocument();
  });
});
