import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { AppCard } from ".";

describe("App Card", () => {
  const mockhandleSelect = jest.fn();
  const mockOnAbout = jest.fn();
  const mockOnRemove = jest.fn();

  describe("Only required props", () => {
    const { container } = render(<AppCard id="125652953" name="Testing App" />);

    it("should contain the app name", () => {
      expect(screen.getByText("Testing App")).toBeInTheDocument();
    });

    it("should not display icon or default icon", () => {
      expect(container.getElementsByClassName("app-card__icon").length).toBe(0);
    });

    it("should not display additional info", () => {
      expect(
        container.getElementsByClassName("app-card__additional-info").length
      ).toBe(0);
    });
  });
  describe("Render with component specific props", () => {
    beforeEach(() => {
      render(
        <AppCard
          id="125652953"
          name="Testing App"
          category="Productivity"
          description="A short description"
          version="0.0.2"
          onSelect={mockhandleSelect}
        />
      );
    });

    it("should display the kebab menu", () => {
      expect(
        screen.getByLabelText("card-menu__kebab-menu")
      ).toBeInTheDocument();
    });
    it("should render the category", () => {
      expect(screen.getByText("Productivity")).toBeInTheDocument();
    });
    it("should render the description", () => {
      expect(screen.getByText("A short description")).toBeInTheDocument();
    });
    it("should be clickable", () => {
      fireEvent.click(screen.getByTestId("app-card"));
      expect(mockhandleSelect).toHaveBeenCalled();
    });
    it("should render the version", () => {
      expect(screen.getByText("Version 0.0.2")).toBeInTheDocument();
    });
  });
});
