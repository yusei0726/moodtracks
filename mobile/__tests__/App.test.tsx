/**
 * App component smoke test
 */

import React from 'react';
import {render} from '@testing-library/react-native';
import App from '../App';

// Mock React Navigation
jest.mock('@react-navigation/native', () => {
  return {
    NavigationContainer: ({children}: any) => children,
    useNavigation: () => ({
      navigate: jest.fn(),
    }),
  };
});

describe('App', () => {
  it('renders without crashing', () => {
    const {toJSON} = render(<App />);
    expect(toJSON()).toBeTruthy();
  });
});
