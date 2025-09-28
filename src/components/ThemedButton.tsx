import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/useTheme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
};

export const ThemedButton: React.FC<Props> = ({ title, onPress, variant = 'primary', style }) => {
  const { theme } = useTheme();
  const isPrimary = variant === 'primary';

  const bg = isPrimary ? theme.colors.buttonPrimaryBg : theme.colors.surface;
  const color = isPrimary ? theme.colors.buttonPrimaryText : theme.colors.buttonSecondaryText;
  const borderColor = isPrimary ? bg : theme.colors.buttonSecondaryBorder;

  return (
    <TouchableOpacity
      style={[styles.btn, {
        backgroundColor: bg,
        borderColor,
        borderWidth: isPrimary ? 0 : 1,
        borderRadius: theme.radius.md,
        padding: theme.spacing.md,
      }, theme.shadow.card, style]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Text style={{ color, fontWeight: '600' }}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: { alignItems: 'center', justifyContent: 'center' },
});