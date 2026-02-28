import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'dark':
        return <Sun className="h-5 w-5 text-yellow-500" />;
      case 'light':
        return <Moon className="h-5 w-5 text-gray-700 dark:text-gray-300" />;
      default:
        return <Monitor className="h-5 w-5 text-gray-700 dark:text-gray-300" />;
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="rounded-full p-2 transition-colors hover:bg-sky-100 dark:hover:bg-slate-800"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark'} theme`}
    >
      {getThemeIcon()}
    </motion.button>
  );
};

export default ThemeSwitcher;
