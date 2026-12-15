import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
const ThemeSwitcher:React.FC=()=>{const {resolvedTheme,setTheme}=useTheme();const dark=resolvedTheme==='dark';return <button type="button" onClick={()=>setTheme(dark?'light':'dark')} className="text-ink rounded-full p-2 hover:opacity-60" aria-label={dark?'Switch to light theme':'Switch to dark theme'}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>};
export default ThemeSwitcher;
