import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Button from "./Button";

describe("Button component instance", (): void => {
  const text = "Click Me!";
  const onClickFn = jest.fn();

  test("SHOULD render component", async () => {
    render(<Button text={text} />);
    expect(screen.getByTestId("sk-uikit-button-text")).toHaveTextContent(text);
  });

  test("SHOULD be disabled if attribute disabled is setted", () => {
    render(<Button text={text} disabled />);
    expect(screen.getByRole("button")).toHaveAttribute("disabled");
  });

  test("SHOULD use callback function when click button", () => {
    render(<Button text={text} onClick={onClickFn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClickFn).toBeCalled();
  });

  test("SHOULD not display text if button type is icon", () => {
    render(<Button text={text} buttonType="icon" />);
    const buttonText = screen.queryByTestId("sk-uikit-button-text");
    expect(buttonText).not.toBeInTheDocument();
  });
});
