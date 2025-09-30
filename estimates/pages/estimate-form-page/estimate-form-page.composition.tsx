import React from 'react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { EstimateFormPage } from './estimate-form-page.js';

/**
 * A composition for creating a new estimate.
 * It renders the form in its initial, empty state, ready for user input.
 * The conversational UI starts by asking for the estimate's name.
 */
export const CreateNewEstimateForm = () => (
  <MockProvider>
    <DoronnahumTheme>
      <EstimateFormPage />
    </DoronnahumTheme>
  </MockProvider>
);

/**
 * A composition demonstrating the form for editing an existing estimate.
 * The form is pre-filled with mock data, showcasing the component's editing capabilities.
 * This requires a specific router setup to provide an `estimateId` in the URL.
 */
export const EditExistingEstimateForm = () => (
  <MockProvider noRouter>
    <DoronnahumTheme>
      <MemoryRouter initialEntries={['/estimates/edit/est-123']}>
        <Routes>
          <Route path="/estimates/edit/:estimateId" element={<EstimateFormPage />} />
        </Routes>
      </MemoryRouter>
    </DoronnahumTheme>
  </MockProvider>
);

/**
 * Shows the estimate editing form in dark mode to verify theme compatibility.
 * All form elements, including inputs, buttons, and the summary panel, are styled
 * correctly for a dark background.
 */
export const EditFormInDarkMode = () => (
    <MockProvider noRouter>
      <DoronnahumTheme initialTheme="dark">
        <MemoryRouter initialEntries={['/estimates/edit/est-456']}>
          <Routes>
            <Route path="/estimates/edit/:estimateId" element={<EstimateFormPage />} />
          </Routes>
        </MemoryRouter>
      </DoronnahumTheme>
    </MockProvider>
);