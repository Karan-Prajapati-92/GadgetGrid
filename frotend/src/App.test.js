import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider } from './context/AuthContext';

const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
  useNavigate: () => mockNavigate,
}));

const renderAuthPage = (page) => render(<AuthProvider>{page}</AuthProvider>);

describe('authentication pages', () => {
  beforeEach(() => {
    localStorage.clear();
    global.fetch = jest.fn();
    mockNavigate.mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('logs in, saves the returned user, and navigates home', async () => {
    const user = { _id: 'user-1', name: 'Ari', email: 'ari@example.com', token: 'jwt-token' };
    global.fetch.mockResolvedValue({ ok: true, json: async () => user });

    renderAuthPage(<Login />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ari@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Login' }));

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
    expect(JSON.parse(localStorage.getItem('userInfo'))).toEqual(user);
    expect(global.fetch).toHaveBeenCalledWith('https://gadgetgrid-1.onrender.com/api/auth/login', expect.objectContaining({ method: 'POST' }));
  });

  test('registers, saves the new user, and navigates home', async () => {
    const user = { _id: 'user-2', name: 'Sam', email: 'sam@example.com', token: 'jwt-token' };
    global.fetch.mockResolvedValue({ ok: true, json: async () => user });

    renderAuthPage(<Register />);
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Sam' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'sam@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/'));
    expect(JSON.parse(localStorage.getItem('userInfo'))).toEqual(user);
    expect(global.fetch).toHaveBeenCalledWith('https://gadgetgrid-1.onrender.com/api/auth/register', expect.objectContaining({ method: 'POST' }));
  });

  test('shows the backend message when registration fails', async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'User already exists' }),
    });

    renderAuthPage(<Register />);
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'Sam' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'sam@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('User already exists');
    await waitFor(() => expect(screen.getByRole('button', { name: 'Register' })).toBeEnabled());
  });
});