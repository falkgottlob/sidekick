import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Settings } from ".";
import { TERMS_AND_CONDITIONS_URL, PRIVACY_POLICY_URL } from "@/main/constants";
import "@testing-library/jest-dom";

describe("Setting page", () => {
  beforeEach(() => {
    render(<Settings />);
  });

  beforeAll(() => {
    // @ts-ignore Property is not complete for mocking
    // Got this from the Home test. I don't really know why this works or what the error means besides Type incomptability
    // due to missing methods/properties
    window.electron = {
      openDocumentLink: jest.fn(),
      quitApp: jest.fn()
    };
  });

  test("contains sidekick version text", () => {
    expect(
      screen.getByText(/Sidekick version: DEV-VERSION/i)
    ).toBeInTheDocument();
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

  test("clicking on Privacy Policy opens webpage for privacy policy", () => {
    fireEvent.click(screen.getByText("Privacy Policy").closest("button")!);
    expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
      PRIVACY_POLICY_URL
    );
  });

  test("clicking on Terms & Conditions opens web page", () => {
    fireEvent.click(
      screen.getByText("Terms and Conditions").closest("button")!
    );
    expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
      TERMS_AND_CONDITIONS_URL
    );
  });

  test("clicking on Quit Sidekick quits the application", () => {
    fireEvent.click(screen.getByText("Quit Sidekick").closest("button")!);
    expect(window.electron.quitApp).toHaveBeenCalled();
  });
});
