import React, { createContext, useMemo, useState, useEffect } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { AppTheme, makeTheme, ColorScheme } from './index';

type Ctx = {
  theme: AppTheme;
  setScheme: (s: ColorScheme) => void;
};

export const ThemeContext = createContext<Ctx | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const sys = Appearance.getColorScheme() as ColorSchemeName;
  const initial: ColorScheme = (sys === 'dark' ? 'dark' : 'light');

  const [scheme, setScheme] = useState<ColorScheme>(initial);

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setScheme(colorScheme === 'dark' ? 'dark' : 'light');
    });
    return () => sub.remove();
  }, []);

  const value = useMemo(() => ({ theme: makeTheme(scheme), setScheme }), [scheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};