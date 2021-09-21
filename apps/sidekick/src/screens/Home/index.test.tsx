import { render, fireEvent } from "@testing-library/react";

import { Home } from ".";

beforeAll(() => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore Property is not complete for mocking
  window.electron = {
    openAppStore: jest.fn()
  };
});

describe("Home", (): void => {
  it("should click Explore Sidekick Apps button opens app store", () => {
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Explore Sidekick Apps"));
    expect(window.electron.openAppStore).toHaveBeenCalled();
  });
});
