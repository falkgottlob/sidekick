import { AppRemovalType } from "@commure/sidekick-utils";
import {
  fireEvent,
  render,
  screen,
  act,
  waitFor
} from "@testing-library/react";
import "@testing-library/jest-dom";

import { CardMenu } from ".";

describe("CardMenu", () => {
  const mockOnAbout = jest.fn();
  const mockOnRemove = jest.fn();

  beforeEach(() => {
    render(
      <CardMenu
        onAbout={mockOnAbout}
        onRemovalActionClicked={mockOnRemove}
        removalType={AppRemovalType.DELETE}
        displayAbout
      />
    );
  });

  it("should change menuState when clicked", async () => {
    act(() => {
      fireEvent.click(screen.getByLabelText("card-menu__kebab-menu"));
    });
    await waitFor(() => expect(screen.getByText("About")).toBeInTheDocument());
  });

  it("should contain menu items when clicked", async () => {
    act(() => {
      fireEvent.click(screen.getByLabelText("card-menu__kebab-menu"));
    });
    await waitFor(() => expect(screen.getByText("Delete")).toBeInTheDocument());
  });
  it("should attempt to remove when Delete is clicked", async () => {
    act(() => {
      fireEvent.click(screen.getByLabelText("card-menu__kebab-menu"));
    });
    await waitFor(() => expect(screen.getByText("Delete")).toBeInTheDocument());
    act(() => {
      fireEvent.click(screen.getByText("Delete"));
    });
    expect(mockOnRemove).toBeCalled();
  });
  it("should attempt to render about info when about is clicked", async () => {
    act(() => {
      fireEvent.click(screen.getByLabelText("card-menu__kebab-menu"));
    });
    await waitFor(() => expect(screen.getByText("About")).toBeInTheDocument());
    act(() => {
      fireEvent.click(screen.getByText("About"));
    });
    expect(mockOnAbout).toBeCalled();
  });
});
