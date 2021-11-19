import { act, screen, render, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import { SidekickApp } from ".";

const mockHistoryPush = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    push: mockHistoryPush
  }),
  useLocation: () => ({
    state: ""
  })
}));
const appInfo = {
  app: {
    appId: "1232323",
    name: "Testing App",
    customData: {
      categories: ["Productivity", "Development"]
    }
  },
  aboutApp: jest.fn()
};

beforeEach(async () => {
  await act(async () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: "/", state: { appInfo } }]}>
        <SidekickApp />
      </MemoryRouter>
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
  it("should attempt to route to app-view when close is pressed", () => {
    const { getByLabelText } = screen;
    fireEvent.click(getByLabelText("sk-app-remote__header-close-icon"));
    expect(mockHistoryPush).toHaveBeenCalledWith("/app-view");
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
