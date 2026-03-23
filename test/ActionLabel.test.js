import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import ActionLabel from "../ActionLabel";

describe("ActionLabel Component", () => {
  it("renders the label text", () => {
    const { getByText } = render(<ActionLabel label="Click me" labelColor="red" />);
    expect(getByText("Click me")).toBeTruthy();
  });

  it("applies the correct color", () => {
    const { getByText } = render(<ActionLabel label="Test" labelColor="blue" />);
    const text = getByText("Test");
    expect(text.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: "blue" })
      ])
    );
  });

  it("logs message on click", () => {
    console.log = jest.fn();

    const { getByText } = render(<ActionLabel label="Press" labelColor="black" />);
    fireEvent.press(getByText("Press"));

    expect(console.log).toHaveBeenCalledWith("ACTION_CLICK");
  });
});
