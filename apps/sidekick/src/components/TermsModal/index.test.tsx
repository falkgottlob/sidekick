import { PRIVACY_POLICY_URL, TERMS_AND_CONDITIONS_URL } from "@app/static";
import { fireEvent, render, screen } from "@testing-library/react";

import { DeveloperProgram } from "../DeveloperProgram";
import { NewTermsAndConditions } from "../NewTermsAndConditions";
import { TermsModal } from "./";

const mockAccept = jest.fn();
const mockCancel = jest.fn();

describe("Terms Modal", () => {
  beforeAll(() => {
    // eslint-disable-next-line
    // @ts-ignore: ignore mock types
    window.electron = {
      openDocumentLink: jest.fn(),
      trackEvent: jest.fn()
    };
  });

  beforeEach(() => {
    render(
      <TermsModal
        acceptAction={mockAccept}
        acceptButtonText="Hello Button Text"
        modalContents={NewTermsAndConditions}
        closeModal={mockCancel}
      />
    );
  });
  it("should render NewTermsAndConditions", () => {
    expect(screen.getByText("We've updated our Terms")).toBeInTheDocument();
  });
  it("should contain T&C links that works", () => {
    fireEvent.click(screen.getByTestId("link-to-terms-TERMS__small"));
    expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
      TERMS_AND_CONDITIONS_URL
    );
  });
  it("should contain a Privacy policy link that works", () => {
    fireEvent.click(screen.getByTestId("link-to-terms-PRIVACY__small"));
    expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
      PRIVACY_POLICY_URL
    );
  });
  it("should have a working cancel button", () => {
    fireEvent.click(screen.getByText("Cancel"));
    expect(mockCancel).toHaveBeenCalled();
  });
});
describe("Modal contents is interchangeable", () => {
  beforeEach(() => {
    render(
      <TermsModal
        acceptAction={mockAccept}
        acceptButtonText="Hello Button Text"
        modalContents={DeveloperProgram}
        closeModal={mockCancel}
      />
    );
  });

  it("should render the DeveloperProgram component", () => {
    expect(screen.getByText("Join the Developer Program")).toBeInTheDocument();
  });

  it("should not render NewTermsAndConditions", () => {
    expect(
      screen.queryByText("We've updated our Terms")
    ).not.toBeInTheDocument();
  });
});
