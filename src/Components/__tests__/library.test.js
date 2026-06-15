import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Library from "../Library/library";
import { Provider } from "react-redux";
import { createStore } from "redux";

const emptyStore = createStore(() => ({
  library: {
    songs: []
  }
}));

test("shows empty library message", () => {
  render(
    <Provider store={emptyStore}>
      <Library />
    </Provider>
  );

  expect(
    screen.getByText("No hay álbumes")
  ).toBeInTheDocument();

  const fakeStore = createStore(() => ({
  library: {
    albums: [
      {
        idAlbum: "1",
        strAlbum: "Vice Versa",
        strArtist: "Rauw Alejandro"
      }
    ]
  }
}));

test("renders songs in library", () => {
  render(
    <Provider store={fakeStore}>
      <Library />
    </Provider>
  );

  expect(
    screen.getByText("Vice Versa")
  ).toBeInTheDocument();
});
});