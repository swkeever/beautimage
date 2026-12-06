import React from 'react';
import axios from 'axios';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

vi.mock('axios', () => ({ default: { get: vi.fn() } }));
vi.mock('react-scroll', () => ({ animateScroll: { scrollToTop: vi.fn() } }));

const makePhoto = (id, description) => ({
  id,
  alt_description: description,
  urls: {
    thumb: 'https://images.example.test/thumb.jpg',
    small: 'https://images.example.test/small.jpg',
    regular: 'https://images.example.test/regular.jpg',
  },
});

it('renders the gallery and requests matching photos when a visitor searches', async () => {
  axios.get.mockResolvedValueOnce({ data: [makePhoto('home-photo', 'Home photo')] });
  axios.get.mockResolvedValueOnce({
    data: { results: [makePhoto('search-photo', 'Search result')] },
  });

  render(<App />);

  expect(await screen.findByText('a simple way to find beautiful images.')).toBeInTheDocument();
  expect(await screen.findByRole('img', { name: 'Home photo' })).toBeInTheDocument();
  expect(axios.get).toHaveBeenCalledWith('https://api.unsplash.com/photos', expect.objectContaining({
    params: { page: 1, per_page: 12 },
  }));

  const input = screen.getByPlaceholderText('search...');
  fireEvent.change(input, { target: { value: 'forest' } });
  fireEvent.submit(input.closest('form'));

  expect(await screen.findByRole('img', { name: 'Search result' })).toBeInTheDocument();
  expect(axios.get).toHaveBeenCalledWith('https://api.unsplash.com/search/photos', expect.objectContaining({
    params: { page: 1, per_page: 12, query: 'forest' },
  }));
});
