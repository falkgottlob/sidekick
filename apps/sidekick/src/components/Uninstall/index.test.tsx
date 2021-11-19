import { sampleApp } from "@app/static";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { Uninstall } from ".";

const mockCancle = jest.fn();
const mockUninstall = jest.fn();

beforeAll(() => {
  window.electron = {
    ...window.electron,
    uninstallApp: jest.fn()
  };
});

beforeEach(async () => {
  await act(async () => {
    render(
      <Uninstall
        appToUninstall={sampleApp}
        onCancel={mockCancle}
        onUninstall={mockUninstall}
      />
    );
  });
});
describe("Uninstall view", () => {
  it("should confirm app to uninstall", () => {
    expect(
      screen.getByText("Are you sure you want to uninstall Testing App?")
    ).toBeInTheDocument();
  });
  it("should attempt to uninstall when uninstall button is clicked", async () => {
    act(() => {
      fireEvent.click(
        screen.getByLabelText("sk-uninstall-app__uninstall-button")
      );
    });
    // second act is needed because of the multiple state updates that occur when uninstalling
    // eslint-disable-next-line
    await act(async () => {});
    expect(window.electron.uninstallApp).toHaveBeenCalled();
  });
  it("should render loader when uninstalling", () => {
    act(() => {
      fireEvent.click(
        screen.getByLabelText("sk-uninstall-app__uninstall-button")
      );
    });

    expect(screen.getByTestId("sk-uninstall-app__loader")).toBeInTheDocument();
  });
  it("should attempt to cancel when cancel button is clicked", () => {
    fireEvent.click(screen.getByLabelText("sk-uninstall-app__cancel-button"));
    expect(mockCancle).toHaveBeenCalled();
  });
});
