import { PRIVACY_POLICY_URL, TERMS_AND_CONDITIONS_URL } from "@app/static";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { DeveloperProgram } from "../DeveloperProgram";
import { NewTermsAndConditions } from "../NewTermsAndConditions";
import { TermsModal } from "./";

const mockAccept = jest.fn();
const mockCancel = jest.fn();

describe("Terms Modal", () => {
  beforeAll(() => {
    // @ts-ignore: ignore mock types
    window.electron = {
      openDocumentLink: jest.fn()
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
    fireEvent.click(screen.getByRole("link-to-terms-TERMS__small"));
    expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
      TERMS_AND_CONDITIONS_URL
    );
  });
  it("should contain a Privacy policy link that works", () => {
    fireEvent.click(screen.getByRole("link-to-terms-PRIVACY__small"));
    expect(window.electron.openDocumentLink).toHaveBeenCalledWith(
      PRIVACY_POLICY_URL
    );
  });
  it("should have a working cancel button", () => {
    fireEvent.click(screen.getByText("Cancel"));
    expect(mockCancel).toHaveBeenCalled();
  });
  // Any ideas to make the following work?
  // it("should not allow accept without a selected checkbox", () =>{
  //     const node = screen.getByText("Hello Button Text")
  //     const myEvent = createEvent.click(node)
  //     act(async()=>{
  //       await  fireEvent(node, myEvent)
  //     })
  //     expect(myEvent.defaultPrevented).toBeTruthy();
  // });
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
    expect(screen.queryAllByText("We've updated our Terms")).toHaveLength(0);
  });
});
