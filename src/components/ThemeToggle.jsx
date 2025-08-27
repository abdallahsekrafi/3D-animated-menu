"use client";
import { IconButton, Box } from "@mui/material";
import { LightMode, DarkMode } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { useColorMode } from "../context/ThemeContext";
import "./ThemeToggle.css";

export function ThemeToggle() {
  const theme = useTheme();
  const colorMode = useColorMode();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box className="theme-toggle-container">
      <LightMode className={`theme-icon ${!isDark ? "active" : "inactive"}`} />
      <IconButton
        onClick={colorMode.toggleColorMode}
        className="theme-toggle-button"
        aria-label="Toggle theme"
      >
        <Box className={`toggle-switch ${isDark ? "dark" : "light"}`}>
          <Box className="toggle-thumb" />
        </Box>
      </IconButton>
      <DarkMode className={`theme-icon ${isDark ? "active" : "inactive"}`} />
    </Box>
  );
}
