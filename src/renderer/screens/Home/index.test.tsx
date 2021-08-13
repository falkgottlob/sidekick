import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { Home } from ".";

beforeAll(() => {
  // @ts-ignore Property is not complete for mocking
  window.electron = {
    openAppStore: jest.fn()
  };
});

describe("Home", (): void => {
  test("clicking Explore Sidekick Apps button opens app store", async () => {
    const { getByText } = render(<Home />);
    fireEvent.click(getByText("Explore Sidekick Apps"));
    expect(window.electron.openAppStore).toHaveBeenCalled();
  });
});
