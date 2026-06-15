import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

// mockea Album completo
jest.mock("../Album/album", () => () => <div>Album mock</div>);

import SearchResults from "../Results/results ";

describe("SearchResults component", () => {
  test("renders title", () => {
    render(<SearchResults />);

    expect(
      screen.getByText("Resultados de Busqueda")
    ).toBeInTheDocument();
  });
});