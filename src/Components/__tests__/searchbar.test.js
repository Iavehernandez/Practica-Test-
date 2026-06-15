import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '../Header/header';
import { Provider } from 'react-redux';
import store from '../../Redux/store';
import { ThemeProvider } from "styled-components";
import Theme from "../../Theme";


describe("renders search input bar correctly", () => {
    it ("renders the search input bar with the correct placeholder", () => {
        const mockOnSearch = jest.fn();
        render(
            <Provider store={store}>
                <ThemeProvider theme={Theme}>
                    <Header onSearch={mockOnSearch} />
                </ThemeProvider>
            </Provider>
        );
        const searchInput = screen.getByPlaceholderText("What do you want to play?");
        expect(searchInput).toBeInTheDocument();
    })
});

test("user can type in input", () => {
  const mockSearch = jest.fn();

  render(
    <Provider store={store}>
      <ThemeProvider theme={Theme}>
        <Header onSearch={mockSearch} />
      </ThemeProvider>
    </Provider>
  );

  const input = screen.getByPlaceholderText(
    "What do you want to play?"
  );

  fireEvent.change(input, {
    target: { value: "Rauw Alejandro" }
  });

  expect(input.value).toBe("Rauw Alejandro");
});