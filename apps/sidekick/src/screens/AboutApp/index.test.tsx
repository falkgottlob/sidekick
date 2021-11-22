import { act, screen, render, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import { AboutApp } from ".";

const mockHistoryPush = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useHistory: () => ({
    push: mockHistoryPush
  })
}));

beforeEach(async () => {
  await act(async () => {
    render(
      <MemoryRouter initialEntries={[{ pathname: "/about-app" }]}>
        <AboutApp />
      </MemoryRouter>
    );
  });
});

describe("AboutApp render", (): void => {
  it("should render app developer menu", () => {
    const { getByTestId } = screen;
    expect(getByTestId("app-developer-menu")).toBeInTheDocument();
  });

  it("should show loader if app is not yet loaded", () => {
    const { getByTestId } = screen;
    expect(getByTestId("loader")).toBeInTheDocument();
  });
});

describe("AppDeveloperMenu", (): void => {
  it("should attempt to route to app-view when close is pressed", () => {
    const { getByLabelText } = screen;
    fireEvent.click(getByLabelText("app-developer-menu__close-icon"));
    expect(mockHistoryPush).toHaveBeenCalledWith("/app-view");
  });

  it("should display created on date", () => {
    const { getByText } = screen;
    expect(getByText("Created on")).toBeInTheDocument();
  });

  it("should display version number", () => {
    const { getByText } = screen;
    expect(getByText("Version")).toBeInTheDocument();
  });
});
