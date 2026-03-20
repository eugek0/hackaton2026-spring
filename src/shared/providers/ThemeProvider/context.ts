import { createContext, useContext } from "react";
import { ThemeProvider, type Theme } from "./ThemeProvider";

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const initialState: ThemeProviderState = {
  theme: "system",
  setTheme: () => null,
};

export const ThemeProviderContext =
  createContext<ThemeProviderState>(initialState);

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (!context)
    throw new Error(
      `${useTheme.name} called outside of the ${ThemeProvider.name}`,
    );

  return context;
};
