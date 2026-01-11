import React from 'react';
import {render, screen} from '@testing-library/react-native';
import EmptyState from '../EmptyState';

describe('EmptyState', () => {
  it('renders custom message when provided', () => {
    const message = 'momentがまだありません';
    render(<EmptyState message={message} />);

    expect(screen.getByText(message)).toBeTruthy();
  });

  it('renders default message when no message provided', () => {
    render(<EmptyState />);

    expect(screen.getByText('データがありません')).toBeTruthy();
  });

  it('renders icon when iconName is provided', () => {
    const {getByTestId} = render(
      <EmptyState message="Test" iconName="image-outline" />
    );

    expect(getByTestId('empty-state-icon')).toBeTruthy();
  });

  it('applies correct styling for dark theme', () => {
    const {getByTestId} = render(<EmptyState message="Test" />);
    const container = getByTestId('empty-state-container');

    expect(container.props.style).toMatchObject(
      expect.objectContaining({
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      })
    );
  });

  it('renders message with correct text color for dark theme', () => {
    const {getByText} = render(<EmptyState message="Test message" />);
    const messageElement = getByText('Test message');

    // Check that text color is light gray for dark theme
    expect(messageElement.props.style).toMatchObject({
      color: '#9CA3AF',
    });
  });
});
