"use client";

import { IconButton } from "@chakra-ui/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import styles from "./theme-switch.module.scss";

interface ThemeSwitchProps {
  label: string;
}

export function ThemeSwitch({ label }: ThemeSwitchProps) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <IconButton
      aria-label={label}
      className={styles.toggle}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      variant="ghost"
    >
      <Moon aria-hidden="true" className={styles.moon} />
      <Sun aria-hidden="true" className={styles.sun} />
    </IconButton>
  );
}
