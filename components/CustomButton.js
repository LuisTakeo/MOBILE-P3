import React from 'react';
import { Text, Pressable } from 'react-native';
import styles from './CustomButtonStyles';

export default function CustomButton({ title, onPress, disabled, style, textStyle, ...props }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
        style,
      ]}
      {...props}
    >
      <Text style={[styles.text, textStyle, disabled && styles.textDisabled]}>
        {title}
      </Text>
    </Pressable>
  );
}


