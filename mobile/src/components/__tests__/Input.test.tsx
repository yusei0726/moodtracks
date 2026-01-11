import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import Input from '../Input';

describe('Input', () => {
  it('renders with placeholder', () => {
    const {getByPlaceholderText} = render(
      <Input placeholder="Enter text" onChangeText={() => {}} />
    );
    expect(getByPlaceholderText('Enter text')).toBeTruthy();
  });

  it('calls onChangeText when text changes', () => {
    const onChangeTextMock = jest.fn();
    const {getByPlaceholderText} = render(
      <Input placeholder="Test" onChangeText={onChangeTextMock} />
    );

    fireEvent.changeText(getByPlaceholderText('Test'), 'New value');
    expect(onChangeTextMock).toHaveBeenCalledWith('New value');
  });

  it('displays value when provided', () => {
    const {getByDisplayValue} = render(
      <Input
        placeholder="Test"
        value="Current value"
        onChangeText={() => {}}
      />
    );
    expect(getByDisplayValue('Current value')).toBeTruthy();
  });

  it('renders label when provided', () => {
    const {getByText} = render(
      <Input
        label="Email"
        placeholder="Enter email"
        onChangeText={() => {}}
      />
    );
    expect(getByText('Email')).toBeTruthy();
  });

  it('renders error message when error prop is provided', () => {
    const {getByText} = render(
      <Input
        placeholder="Test"
        onChangeText={() => {}}
        error="This field is required"
      />
    );
    expect(getByText('This field is required')).toBeTruthy();
  });

  it('applies error styling when error prop is provided', () => {
    const {getByTestId} = render(
      <Input
        placeholder="Test"
        onChangeText={() => {}}
        error="Error message"
      />
    );
    const input = getByTestId('text-input');

    // Style is an array, check if it contains the error style
    expect(input.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          borderColor: expect.any(String),
        }),
      ])
    );
  });

  it('is not editable when disabled prop is true', () => {
    const {getByTestId} = render(
      <Input placeholder="Test" onChangeText={() => {}} disabled />
    );
    const input = getByTestId('text-input');

    expect(input.props.editable).toBe(false);
  });

  it('applies disabled styling when disabled', () => {
    const {getByTestId} = render(
      <Input placeholder="Test" onChangeText={() => {}} disabled />
    );
    const input = getByTestId('text-input');

    // Style is an array, check if it contains the disabled style
    expect(input.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          opacity: expect.any(Number),
        }),
      ])
    );
  });

  it('uses secureTextEntry for password input', () => {
    const {getByTestId} = render(
      <Input
        placeholder="Password"
        onChangeText={() => {}}
        secureTextEntry
      />
    );
    const input = getByTestId('text-input');

    expect(input.props.secureTextEntry).toBe(true);
  });

  it('applies custom style when provided', () => {
    const customStyle = {marginTop: 10};
    const {getByTestId} = render(
      <Input
        placeholder="Test"
        onChangeText={() => {}}
        style={customStyle}
      />
    );
    const container = getByTestId('input-container');

    expect(container.props.style).toEqual(
      expect.arrayContaining([expect.objectContaining(customStyle)])
    );
  });
});
