import { PRIVACY_POLICY_URL, TERMS_AND_CONDITIONS_URL } from "@app/static";
import { StoreContext } from "@app/StoreContext";
import { SIDEKICK_DEV_USER_INFO } from "@commure/sidekick-utils";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { Settings } from ".";

describe("Setting page", () => {
  beforeAll(() => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore Property is not complete for mocking
    // Got this from the Home test. I don't really know why this works or what the error means besides Type incomptability
    // due to missing methods/properties
    window.electron = {
      openDocumentLink: jest.fn(),
      quitApp: jest.fn()
    };
  });

  describe("General", () => {
    beforeEach(() => {
      render(<Settings />);
    });

    it("should contain sidekick version text", () => {
      expect(screen.getByTestId("sk-settings-version")).toBeInTheDocument();
    });

    it("should contain button for Terms and conditions", () => {
      expect(screen.getByTestId("sk-settings-terms")).toBeInTheDocument();
    });

    it("should contain button for Privacy Policy", () => {
      expect(screen.getByTestId("sk-settings-privacy")).toBeInTheDocument();
    });

    it("should contain button labeled Quit Sidekick", () => {
      expect(screen.getByTestId("sk-settings-quit")).toBeInTheDocument();
    });

    it("should click on Privacy Policy opens webpage for privacy policy", () => {
      fireEvent.click(screen.getByTestId("sk-settings-privacy")!);
      expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
        PRIVACY_POLICY_URL
      );
    });

    it("should click on Terms & Conditions opens web page", () => {
      fireEvent.click(screen.getByTestId("sk-settings-terms")!);
      expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
        TERMS_AND_CONDITIONS_URL
      );
    });

    it("should click on Quit Sidekick quits the application", () => {
      fireEvent.click(screen.getByTestId("sk-settings-quit")!);
      expect(window.electron.quitApp).toHaveBeenCalled();
    });
  });

  describe("Logged In", () => {
    beforeEach(() => {
      render(
        <StoreContext.Provider
          value={{
            isAuthenticated: true,
            localApps: [],
            userInfo: SIDEKICK_DEV_USER_INFO
          }}
        >
          <Settings />
        </StoreContext.Provider>
      );
    });

    it("should render the LogOutCard", () => {
      expect(
        screen.getByText(/log out/i).closest("button")
      ).toBeInTheDocument();
    });
  });

  describe("Logged Out", () => {
    beforeEach(() => {
      render(
        <StoreContext.Provider value={undefined}>
          <Settings />
        </StoreContext.Provider>
      );
    });

    it("should not render the LogOutCard", () => {
      expect(screen.queryByText(/log out/i)).toBeNull();
    });
    it("should render the LogIn button", () => {
      expect(
        screen.queryByText(/log in/i)?.closest("button")
      ).toBeInTheDocument();
    });
  });
});
