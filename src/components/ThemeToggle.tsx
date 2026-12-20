import { Moon, Sun, Monitor, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Theme = "dark" | "light" | "system";
type AccentColor = "purple" | "blue" | "green" | "orange" | "pink";

const accentColors: { name: AccentColor; primary: string; accent: string; label: string }[] = [
  { name: "purple", primary: "262 83% 58%", accent: "173 80% 40%", label: "Purple & Teal" },
  { name: "blue", primary: "221 83% 53%", accent: "38 92% 50%", label: "Blue & Gold" },
  { name: "green", primary: "142 76% 36%", accent: "280 65% 60%", label: "Green & Purple" },
  { name: "orange", primary: "24 95% 53%", accent: "199 89% 48%", label: "Orange & Cyan" },
  { name: "pink", primary: "330 81% 60%", accent: "160 84% 39%", label: "Pink & Mint" },
];

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>("dark");
  const [accentColor, setAccentColor] = useState<AccentColor>("purple");

  useEffect(() => {
    // Load saved preferences
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const savedAccent = localStorage.getItem("accentColor") as AccentColor | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Set theme
    if (savedTheme === "system") {
      setTheme("system");
      if (prefersDark) {
        document.documentElement.classList.remove("light");
      } else {
        document.documentElement.classList.add("light");
      }
    } else if (savedTheme === "light") {
      setTheme("light");
      document.documentElement.classList.add("light");
    } else {
      setTheme("dark");
      document.documentElement.classList.remove("light");
    }

    // Set accent color
    if (savedAccent && accentColors.find(c => c.name === savedAccent)) {
      setAccentColor(savedAccent);
      applyAccentColor(savedAccent);
    }

    // Listen for system theme changes
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem("theme") === "system") {
        if (e.matches) {
          document.documentElement.classList.remove("light");
        } else {
          document.documentElement.classList.add("light");
        }
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const applyAccentColor = (colorName: AccentColor) => {
    const color = accentColors.find(c => c.name === colorName);
    if (color) {
      document.documentElement.style.setProperty("--primary", color.primary);
      document.documentElement.style.setProperty("--accent", color.accent);
      document.documentElement.style.setProperty("--ring", color.primary);
      document.documentElement.style.setProperty("--glow-primary", color.primary);
      document.documentElement.style.setProperty("--glow-accent", color.accent);
    }
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    if (newTheme === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (prefersDark) {
        document.documentElement.classList.remove("light");
      } else {
        document.documentElement.classList.add("light");
      }
    } else if (newTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  const handleAccentChange = (colorName: AccentColor) => {
    setAccentColor(colorName);
    localStorage.setItem("accentColor", colorName);
    applyAccentColor(colorName);
  };

  const getCurrentIcon = () => {
    if (theme === "light") return <Sun className="w-5 h-5" />;
    if (theme === "system") return <Monitor className="w-5 h-5" />;
    return <Moon className="w-5 h-5" />;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl hover:bg-primary/10 transition-all duration-300"
          aria-label="Theme settings"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-muted-foreground hover:text-foreground"
            >
              {getCurrentIcon()}
            </motion.div>
          </AnimatePresence>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 glass-strong">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-primary" />
          Appearance
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {/* Theme options */}
        <DropdownMenuItem 
          onClick={() => handleThemeChange("light")}
          className={`cursor-pointer ${theme === "light" ? "bg-primary/10" : ""}`}
        >
          <Sun className="w-4 h-4 mr-2" />
          Light
          {theme === "light" && <span className="ml-auto text-primary">✓</span>}
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleThemeChange("dark")}
          className={`cursor-pointer ${theme === "dark" ? "bg-primary/10" : ""}`}
        >
          <Moon className="w-4 h-4 mr-2" />
          Dark
          {theme === "dark" && <span className="ml-auto text-primary">✓</span>}
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleThemeChange("system")}
          className={`cursor-pointer ${theme === "system" ? "bg-primary/10" : ""}`}
        >
          <Monitor className="w-4 h-4 mr-2" />
          System
          {theme === "system" && <span className="ml-auto text-primary">✓</span>}
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Accent Color
        </DropdownMenuLabel>
        
        {/* Color options */}
        <div className="p-2 grid grid-cols-5 gap-2">
          {accentColors.map((color) => (
            <button
              key={color.name}
              onClick={() => handleAccentChange(color.name)}
              className={`w-8 h-8 rounded-full transition-all hover:scale-110 ${
                accentColor === color.name ? "ring-2 ring-offset-2 ring-offset-background ring-foreground" : ""
              }`}
              style={{ 
                background: `linear-gradient(135deg, hsl(${color.primary}), hsl(${color.accent}))` 
              }}
              title={color.label}
            />
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ThemeToggle;
