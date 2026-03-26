import { render, screen } from "@testing-library/react";

import Example01Tablet from "./Example01Tablet";

describe("Example01Tablet", () => {
  it("renders the tablet headline and primary section anchors", () => {
    render(<Example01Tablet />);

    expect(screen.getByText("The easiest way to manage projects")).toBeInTheDocument();
    expect(document.getElementById("hero")).toBeInTheDocument();
    expect(document.getElementById("features")).toBeInTheDocument();
    expect(document.getElementById("testimonials")).toBeInTheDocument();
    expect(document.getElementById("pricing")).toBeInTheDocument();
    expect(document.getElementById("integrations")).toBeInTheDocument();
    expect(document.getElementById("cta")).toBeInTheDocument();
    expect(document.getElementById("footer")).toBeInTheDocument();
  });
});
