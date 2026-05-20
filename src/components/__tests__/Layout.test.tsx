import {render, screen} from '@testing-library/react';
import {describe, it, expect, vi} from 'vitest';
import {BrowserRouter} from 'react-router-dom';
import {AppProvider} from '../../context/AppContext';
import Layout from '../Layout';

// Mock i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: {changeLanguage: vi.fn(), language: 'en'},
  }),
}));

// Mock Three.js/Fiber since it needs a Canvas and webgl
vi.mock('@react-three/fiber', () => ({
  Canvas: ({children}: any) => <div>{children}</div>,
  useFrame: vi.fn(),
}));

describe('Layout Component', () => {
  it('renders the TeamHub branding', () => {
    render(
      <BrowserRouter>
        <AppProvider>
          <Layout>
            <div>Test Content</div>
          </Layout>
        </AppProvider>
      </BrowserRouter>
    );

    expect(screen.getByText(/TEAM/i)).toBeInTheDocument();
    expect(screen.getByText(/HUB/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Content/i)).toBeInTheDocument();
  });

  it('contains navigation items', () => {
    render(
      <BrowserRouter>
        <AppProvider>
          <Layout>
            <div>Test</div>
          </Layout>
        </AppProvider>
      </BrowserRouter>
    );

    expect(screen.getAllByText(/home/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/users/i)[0]).toBeInTheDocument();
  });
});
