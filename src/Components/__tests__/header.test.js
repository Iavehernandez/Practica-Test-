import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Header from '../Header/header';
import { Provider } from 'react-redux';
import store from '../../Redux/store';
import { ThemeProvider } from "styled-components";
import Theme from "../../Theme";

describe('Header component', () => {
  test('renders the header with the correct title', () => {
    render(
    <Provider store={store}>
            <ThemeProvider theme={Theme}>   <Header /></ThemeProvider>
 
    </Provider>);
    const titleElement = screen.getByPlaceholderText("What do you want to play?");
    expect(titleElement).toBeInTheDocument();
  });
});