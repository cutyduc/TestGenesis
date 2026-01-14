"use client";

import IconButton from "@mui/material/IconButton";
import { useThemeMode } from "../contexts/ThemeContext";
import NightlightIcon from "@mui/icons-material/Nightlight";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export default function ThemeToggle() {
  const { mode, toggleTheme } = useThemeMode();

  return (
    <IconButton onClick={toggleTheme} color="inherit">
      {mode === "light" ? <NightlightIcon /> : <WbSunnyIcon />}
    </IconButton>
  );
}
