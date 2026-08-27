import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import { ServiceFlow } from '../pages/ServiceFlow';

describe('ServiceFlow Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('disables the Continue button until a required state is selected, and enables it after', () => {
    render(
      <AppProvider>
        <MemoryRouter initialEntries={['/service/learners-licence']}>
          <Routes>
            <Route path="/service/:id" element={<ServiceFlow />} />
          </Routes>
        </MemoryRouter>
      </AppProvider>
    );

    // Initial state: Learners licence requires state
    const continueBtn = screen.getByTestId('continue-btn');
    expect(continueBtn).toBeInTheDocument();
    expect(continueBtn).toHaveAttribute('aria-disabled', 'true');

    // Find state select element
    const stateSelects = screen.getAllByRole('combobox');
    const prominentSelect = stateSelects[stateSelects.length - 1];

    // Select Delhi (DL)
    fireEvent.change(prominentSelect, { target: { value: 'DL' } });

    // After state selection, Continue button should be enabled
    expect(continueBtn).toHaveAttribute('aria-disabled', 'false');
    expect(continueBtn).toHaveAttribute('href', 'https://sarathi.parivahan.gov.in');
  });
});
