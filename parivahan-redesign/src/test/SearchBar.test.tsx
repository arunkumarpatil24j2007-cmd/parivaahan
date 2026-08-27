import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import { SearchBar } from '../components/SearchBar';

describe('SearchBar Component', () => {
  it('renders search input with placeholder', () => {
    render(
      <BrowserRouter>
        <AppProvider>
          <SearchBar />
        </AppProvider>
      </BrowserRouter>
    );

    const input = screen.getByRole('combobox');
    expect(input).toBeInTheDocument();
  });

  it('filters live and returns eChallan service when typing "challan"', () => {
    render(
      <BrowserRouter>
        <AppProvider>
          <SearchBar />
        </AppProvider>
      </BrowserRouter>
    );

    const input = screen.getByRole('combobox');
    fireEvent.change(input, { target: { value: 'challan' } });

    // Expect listbox to open with matching service
    const listbox = screen.getByRole('listbox');
    expect(listbox).toBeInTheDocument();

    const echallanOption = screen.getByText(/Pay Traffic eChallan/i);
    expect(echallanOption).toBeInTheDocument();
  });
});
