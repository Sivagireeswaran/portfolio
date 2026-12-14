import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
const ThemeSwitcher:React.FC=()=>{const {theme,setTheme}=useTheme();const dark=theme==='dark'||(theme==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);return <button type="button" onClick={()=>setTheme(dark?'light':'dark')} className="text-ink rounded-full p-2 hover:opacity-60" aria-label={dark?'Switch to light theme':'Switch to dark theme'}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>};
export default ThemeSwitcher;
