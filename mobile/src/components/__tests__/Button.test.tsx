import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import Button from '../Button';

describe('Button', () => {
  it('renders with title text', () => {
    const {getByText} = render(<Button title="Click Me" onPress={() => {}} />);
    expect(getByText('Click Me')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const {getByText} = render(
      <Button title="Press" onPress={onPressMock} />
    );

    fireEvent.press(getByText('Press'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('renders as primary variant by default', () => {
    const {getByTestId} = render(
      <Button title="Primary" onPress={() => {}} />
    );
    const button = getByTestId('button');

    expect(button.props.style).toMatchObject({
      backgroundColor: expect.any(String),
    });
  });

  it('renders as secondary variant when specified', () => {
    const {getByTestId} = render(
      <Button title="Secondary" onPress={() => {}} variant="secondary" />
    );
    const button = getByTestId('button');

    expect(button.props.style).toMatchObject({
      backgroundColor: 'transparent',
      borderWidth: 1,
    });
  });

  it('renders as disabled when disabled prop is true', () => {
    const onPressMock = jest.fn();
    const {getByText, getByTestId} = render(
      <Button title="Disabled" onPress={onPressMock} disabled />
    );
    const button = getByTestId('button');

    expect(button.props.accessibilityState.disabled).toBe(true);

    fireEvent.press(getByText('Disabled'));
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('renders loading state with ActivityIndicator', () => {
    const {getByTestId, queryByText} = render(
      <Button title="Loading" onPress={() => {}} loading />
    );

    expect(getByTestId('button-loading')).toBeTruthy();
    expect(queryByText('Loading')).toBeNull(); // Text should be hidden during loading
  });

  it('does not call onPress when loading', () => {
    const onPressMock = jest.fn();
    const {getByTestId} = render(
      <Button title="Loading" onPress={onPressMock} loading />
    );

    fireEvent.press(getByTestId('button'));
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('applies full width style when fullWidth prop is true', () => {
    const {getByTestId} = render(
      <Button title="Full Width" onPress={() => {}} fullWidth />
    );
    const button = getByTestId('button');

    expect(button.props.style).toMatchObject({
      width: '100%',
    });
  });

  it('applies custom style when provided', () => {
    const customStyle = {marginTop: 20};
    const {getByTestId} = render(
      <Button title="Custom" onPress={() => {}} style={customStyle} />
    );
    const button = getByTestId('button');

    expect(button.props.style).toMatchObject(customStyle);
  });
});
