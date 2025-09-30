import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { MockProvider } from './mock-provider.js';
import { useIsMock } from './use-is-mock.js';

const ContentComponent = () => {
  const isMocked = useIsMock();

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9', color: '#333' }}>
      <h2 style={{ margin: '0 0 10px 0' }}>Component Status</h2>
      <p style={{ margin: 0 }}>
        Running in Mock Environment: <strong style={{ color: isMocked ? '#28a745' : '#dc3545' }}>{isMocked ? 'Yes' : 'No'}</strong>
      </p>
      {isMocked && <p style={{ marginTop: '10px', fontSize: '0.9em', color: '#555' }}>This content is shown because `useIsMock()` returned true.</p>}
    </div>
  );
};

export const BasicMockProvider = () => {
  return (
    <MockProvider>
      <ContentComponent />
    </MockProvider>
  );
};

const PageOne = () => (
  <div>
    <h3>Home Page</h3>
    <p>This is the initial page rendered inside the `MemoryRouter`.</p>
    <Link to="/details" style={{ color: '#007bff', textDecoration: 'none' }}>Go to Details Page</Link>
  </div>
);

const PageTwo = () => (
  <div>
    <h3>Details Page</h3>
    <p>You have navigated to the details page.</p>
    <Link to="/" style={{ color: '#007bff', textDecoration: 'none' }}>Go back Home</Link>
  </div>
);

const RoutingComponent = () => (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center', background: '#fff' }}>
        <Routes>
            <Route path="/" element={<PageOne />} />
            <Route path="/details" element={<PageTwo />} />
        </Routes>
    </div>
);

export const MockProviderWithRouting = () => {
  return (
    <MockProvider>
      <RoutingComponent />
    </MockProvider>
  );
};

export const MockProviderWithoutRouting = () => {
  return (
    <MockProvider noRouter>
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
          <p style={{ color: '#555', textAlign: 'center', marginBottom: '16px', fontStyle: 'italic' }}>This provider instance was created with `noRouter=true`, so routing is disabled.</p>          
          <ContentComponent />
      </div>
    </MockProvider>
  );
};