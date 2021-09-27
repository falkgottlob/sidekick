import { render, fireEvent } from "@testing-library/react";

import { Home } from ".";

beforeAll(() => {
  window.electron = {
    ...window.electron,
    openAppStore: jest.fn(),
    fetchInstalledApps: jest.fn()
  };
});

describe("Home", (): void => {
  it("should click Explore Sidekick Apps button opens app store", () => {
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Explore Sidekick Apps"));
    expect(window.electron.openAppStore).toHaveBeenCalled();
  });
});
