import React from "react";
import { render, screen } from "@testing-library/react";
import { Settings } from ".";
import "@testing-library/jest-dom";

describe("Setting page", () => {
  beforeEach(() => {
    render(<Settings />);
  });

  test("contains sidekick version text", () => {
    expect(screen.getByText(/Sidekick version/i)).toBeInTheDocument();
  });

  test("contains 3 buttons on the page: terms & conditions, privacy policy, and quit application", () => {
    expect(screen.getAllByTestId("sk-uikit-button-text")).toHaveLength(3);
  });

  test("contains button for Terms and conditions", () => {
    expect(
      screen.getByText("Terms and Conditions").closest("button")
    ).toBeInTheDocument();
  });

  test("contains button for Privacy Policy", () => {
    expect(
      screen.getByText("Privacy Policy").closest("button")
    ).toBeInTheDocument();
  });

  test("contains button labeled Quit Sidekick", () => {
    expect(
      screen.getByText("Quit Sidekick").closest("button")
    ).toBeInTheDocument();
  });
});
