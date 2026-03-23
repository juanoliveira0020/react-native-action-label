import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import ActionLabel from "../ActionLabel";

describe("ActionLabel Component", () => {
  it("renders the label text", () => {
    const { getByText } = render(<ActionLabel label="Click me" labelColor="purple" />);
    expect(getByText("Click aqui Mísera")).toBeTruthy();
  });

  it("aplica a cor certa cão", () => {
    const { getByText } = render(<ActionLabel label="Test" labelColor="blue" />);
    const text = getByText("Test");
    expect(text.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: "blue" })
      ])
    );
  });

  it("Registra ", () => {
    console.log = jest.fn();

    const { getByText } = render(<ActionLabel label="Press" labelColor="black" />);
    fireEvent.press(getByText("Press"));

    expect(console.log).toHaveBeenCalledWith("ACTION_CLICK");
  });
});
