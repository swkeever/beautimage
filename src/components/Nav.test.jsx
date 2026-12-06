import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Nav from './Nav';

afterEach(cleanup);

describe('<Nav />', () => {
  let component;

  beforeEach(() => {
    const noop = () => {};
    component = render(
      <MemoryRouter>
        <Nav
          setSearchQuery={noop}
          nightMode={false}
          setNightMode={noop}
          columns={3}
          setColumns={noop}
          scrollOptions={{ duration: 0, smooth: false }}
        />
      </MemoryRouter>,
    );
  });

  it('contains app name', () => {
    expect(component.container).toHaveTextContent('beautimage');
  });

  it('contains search field', () => {
    expect(component.container.querySelector('input')).toBeInTheDocument();
  });

  describe('icons', () => {
    it('contains night theme', () => {
      expect(component.container.querySelector('.moon')).toBeInTheDocument();
    });

    it('contains list theme', () => {
      expect(component.container.querySelector('.list')).toBeInTheDocument();
    });

    it('contains block theme', () => {
      expect(component.container.querySelector('.block')).toBeInTheDocument();
    });

    it('contains grid theme', () => {
      expect(component.container.querySelector('.grid')).toBeInTheDocument();
    });
  });
});
