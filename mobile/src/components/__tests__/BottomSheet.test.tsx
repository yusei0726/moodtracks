import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Text, Animated } from 'react-native';
import { BottomSheet } from '../BottomSheet';

// Mock Animated
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

describe('BottomSheet', () => {
  const defaultProps = {
    visible: true,
    onClose: jest.fn(),
    children: <Text>Test Content</Text>,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render when visible is true', () => {
      const { getByTestId, getByText } = render(
        <BottomSheet {...defaultProps} />
      );

      expect(getByTestId('bottom-sheet-overlay')).toBeTruthy();
      expect(getByTestId('bottom-sheet')).toBeTruthy();
      expect(getByText('Test Content')).toBeTruthy();
    });

    it('should not render when visible is false', () => {
      const { queryByTestId } = render(
        <BottomSheet {...defaultProps} visible={false} />
      );

      expect(queryByTestId('bottom-sheet-overlay')).toBeNull();
    });

    it('should render handle bar', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      expect(getByTestId('bottom-sheet-handle')).toBeTruthy();
    });

    it('should render children content', () => {
      const { getByText } = render(
        <BottomSheet {...defaultProps}>
          <Text>Custom Child Content</Text>
        </BottomSheet>
      );

      expect(getByText('Custom Child Content')).toBeTruthy();
    });

    it('should render multiple children', () => {
      const { getByText } = render(
        <BottomSheet {...defaultProps}>
          <Text>First Child</Text>
          <Text>Second Child</Text>
        </BottomSheet>
      );

      expect(getByText('First Child')).toBeTruthy();
      expect(getByText('Second Child')).toBeTruthy();
    });
  });

  describe('Closing Behavior', () => {
    it('should not call onClose when sheet content is tapped', () => {
      const onClose = jest.fn();
      const { getByTestId } = render(
        <BottomSheet {...defaultProps} onClose={onClose} />
      );

      const sheet = getByTestId('bottom-sheet');
      fireEvent.press(sheet);

      expect(onClose).not.toHaveBeenCalled();
    });

    // Note: Gesture testing (swipe down) is better suited for E2E tests
    // as PanResponder behavior is difficult to simulate in unit tests
  });

  describe('Animation', () => {
    // Note: Animation testing is simplified as detailed animation behavior
    // is better verified through visual regression or E2E tests
    it('should have animation values initialized', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      // Just verify the component renders with animated values
      expect(getByTestId('bottom-sheet-overlay')).toBeTruthy();
    });
  });

  describe('Styling', () => {
    it('should have dark theme background', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      const sheet = getByTestId('bottom-sheet');
      expect(sheet.props.style).toMatchObject(
        expect.objectContaining({
          backgroundColor: expect.stringMatching(/#1F1F23|#1A1A1D/i),
        })
      );
    });

    it('should have rounded top corners', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      const sheet = getByTestId('bottom-sheet');
      expect(sheet.props.style).toMatchObject(
        expect.objectContaining({
          borderTopLeftRadius: expect.any(Number),
          borderTopRightRadius: expect.any(Number),
        })
      );
    });

    it('should have semi-transparent overlay', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      const overlay = getByTestId('bottom-sheet-overlay');
      expect(overlay.props.style).toMatchObject(
        expect.objectContaining({
          backgroundColor: expect.stringMatching(/rgba\(0,\s*0,\s*0,/),
        })
      );
    });
  });

  describe('Accessibility', () => {
    it('should have accessible testID for overlay', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      expect(getByTestId('bottom-sheet-overlay')).toBeTruthy();
    });

    it('should have accessible testID for sheet', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      expect(getByTestId('bottom-sheet')).toBeTruthy();
    });

    it('should have accessible testID for handle', () => {
      const { getByTestId } = render(<BottomSheet {...defaultProps} />);

      expect(getByTestId('bottom-sheet-handle')).toBeTruthy();
    });
  });
});
