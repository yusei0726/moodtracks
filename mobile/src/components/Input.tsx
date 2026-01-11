import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextInputProps,
} from 'react-native';
import {theme} from '../config/theme';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  disabled = false,
  style,
  ...textInputProps
}) => {
  const getInputStyle = () => {
    const baseStyle = [styles.input];

    if (error) {
      baseStyle.push(styles.inputError);
    }

    if (disabled) {
      baseStyle.push(styles.inputDisabled);
    }

    return baseStyle;
  };

  return (
    <View style={[styles.container, style]} testID="input-container">
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        testID="text-input"
        style={getInputStyle()}
        placeholderTextColor={theme.colors.text.disabled}
        editable={!disabled}
        {...textInputProps}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    fontSize: theme.typography.fontSize.md,
    color: theme.colors.text.primary,
    minHeight: 48,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  inputDisabled: {
    opacity: 0.5,
    backgroundColor: theme.colors.border,
  },
  errorText: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
  },
});

export default Input;
