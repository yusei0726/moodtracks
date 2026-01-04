import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import {TimeCategorySelector} from '../../src/components/TimeCategorySelector';
import type {TimeCategory} from '../../src/types/database';

describe('TimeCategorySelector', () => {
  it('should render all three time categories', () => {
    const mockOnSelect = jest.fn();
    const {getByText} = render(
      <TimeCategorySelector selected="day" onSelect={mockOnSelect} />,
    );

    expect(getByText('朝')).toBeTruthy();
    expect(getByText('昼')).toBeTruthy();
    expect(getByText('夜')).toBeTruthy();
  });

  it('should highlight the selected category', () => {
    const mockOnSelect = jest.fn();
    const {getByText} = render(
      <TimeCategorySelector selected="morning" onSelect={mockOnSelect} />,
    );

    const morningTab = getByText('朝');
    const styles = Array.isArray(morningTab.props.style)
      ? morningTab.props.style
      : [morningTab.props.style];

    const hasWhiteColor = styles.some(
      (style: any) => style && style.color === '#FFFFFF',
    );
    expect(hasWhiteColor).toBe(true);
  });

  it('should call onSelect when a category is pressed', () => {
    const mockOnSelect = jest.fn();
    const {getByText} = render(
      <TimeCategorySelector selected="day" onSelect={mockOnSelect} />,
    );

    fireEvent.press(getByText('夜'));
    expect(mockOnSelect).toHaveBeenCalledWith('night');
  });

  it('should not call onSelect when selecting the already selected category', () => {
    const mockOnSelect = jest.fn();
    const {getByText} = render(
      <TimeCategorySelector selected="day" onSelect={mockOnSelect} />,
    );

    fireEvent.press(getByText('昼'));
    expect(mockOnSelect).not.toHaveBeenCalled();
  });
});
