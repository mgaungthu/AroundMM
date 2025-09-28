import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTheme } from '../theme/useTheme';

type Props = TextProps & { muted?: boolean; weight?: 'regular'|'medium'|'bold' };

export const ThemedText: React.FC<Props> = ({ muted, weight = 'regular', style, ...rest }) => {
  const { theme } = useTheme();
  const fontWeight = weight === 'bold' ? '700' : weight === 'medium' ? '600' : '400';
  return (
    <Text
      style={[{ color: muted ? theme.colors.textMuted : theme.colors.text, fontWeight }, style]}
      {...rest}
    />
  );
};