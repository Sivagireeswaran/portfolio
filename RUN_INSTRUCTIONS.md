# 🚀 How to Run the Portfolio Project

## Prerequisites

Make sure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for version control)

Check your versions:
```powershell
node --version
npm --version
```

---

## Installation & Setup

### Step 1: Navigate to Project Directory

```powershell
cd d:\SIVA\portfolio\project
```

### Step 2: Install Dependencies

Install all required npm packages:

```powershell
npm install
```

This will install all dependencies listed in `package.json`, including:
- React
- React Router DOM
- Tailwind CSS
- Framer Motion
- Lucide React (for icons)
- And more...

**⏱️ This may take 2-5 minutes depending on your internet speed.**

---

## Development Mode

### Start the Development Server

```powershell
npm run dev
```

This command will:
1. Start the Vite development server
2. Enable hot module replacement (HMR) - changes auto-refresh
3. Open the dev server at a local URL (usually `http://localhost:5173`)

**Expected output:**
```
  VITE v5.4.2  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Open in Browser

Click on the local URL or manually open:
```
http://localhost:5173
```

Navigate to the **About** page to see the new skill icons with hover tooltips!

---

## Project Structure Review

```
d:\SIVA\portfolio\project\
├── src/
│   ├── pages/
│   │   └── AboutPage.tsx          ← Your updated skills section
│   ├── components/
│   │   └── ui/
│   │       └── SkillIcon.tsx       ← NEW: Icon component
│   └── utils/
│       └── skillIcons.tsx          ← NEW: Icon mappings
├── package.json                    ← Dependencies
├── vite.config.ts                  ← Build config
├── tailwind.config.js              ← Tailwind setup
└── index.html                       ← Entry point
```

---

## Available Scripts

### Development
```powershell
npm run dev
```
Start development server with hot reload

### Build for Production
```powershell
npm run build
```
Creates an optimized production build in the `dist/` folder

### Preview Production Build
```powershell
npm run preview
```
Preview the production build locally before deploying

### Lint Code
```powershell
npm run lint
```
Check code quality and fix issues

---

## Testing the New Feature

### 1. Start the Dev Server
```powershell
npm run dev
```

### 2. Navigate to About Page
- Click "About" in the navigation menu
- Or go to `http://localhost:5173/about`

### 3. Find the Skills Section
- Scroll down to "Technical Skills" section
- You'll see skill icons instead of text badges

### 4. Test Hover Tooltips
- **Hover over any skill icon** 
- A tooltip should appear showing the skill name
- The icon should scale up slightly
- A shadow effect should appear

### 5. Test Responsive Design
- Resize your browser window
- On desktop: 10 columns
- On tablet: 8 columns  
- On mobile: 4-6 columns

### 6. Test Dark Mode (if implemented)
- Look for the theme switcher in navbar
- Click to toggle between light/dark mode
- Icons should update their colors appropriately

---

## Troubleshooting

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

```powershell
# Verify installation
node --version
npm --version
```

### Issue: Port 5173 already in use
**Solution:** Stop the conflicting process or use a different port

```powershell
# Use a different port
npm run dev -- --port 3000
```

### Issue: Module not found errors
**Solution:** Reinstall dependencies

```powershell
# Remove node_modules and lock file
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

### Issue: Changes not appearing in browser
**Solution:** 

1. **Hard refresh browser**: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)
2. **Clear browser cache**:
   - F12 → DevTools → Right-click refresh button → "Empty cache and hard refresh"
3. **Restart dev server**: Stop with `Ctrl + C`, then `npm run dev`

### Issue: Icons not showing
**Solution:** Make sure Lucide React is installed

```powershell
npm list lucide-react
```

If missing, install it:
```powershell
npm install lucide-react
```

---

## Building for Production

### Step 1: Build the Project
```powershell
npm run build
```

This creates a `dist/` folder with optimized production files.

### Step 2: Preview Production Build (Optional)
```powershell
npm run preview
```

### Step 3: Deploy
Deploy the `dist/` folder to your hosting platform:
- **Vercel**: `vercel`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Push to `gh-pages` branch
- **AWS/Azure**: Upload `dist/` to your CDN

---

## Environment Variables (if needed)

Create a `.env` file in the project root:

```
VITE_API_URL=https://api.example.com
VITE_ENVIRONMENT=production
```

Access in code:
```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## File Changes Summary

### New Files Created:
1. **`src/utils/skillIcons.tsx`**
   - Icon mappings for all skills
   - Color category system
   - 176 lines

2. **`src/components/ui/SkillIcon.tsx`**
   - React component for skill icons
   - Tooltip functionality
   - 50 lines

### Modified Files:
1. **`src/pages/AboutPage.tsx`**
   - Imported `SkillIcon` component
   - Changed skills grid to use icons
   - Updated grid layout to be responsive

---

## Performance Tips

### 1. Development
- Keep dev server running while making changes (hot reload)
- Use browser DevTools for debugging

### 2. Production Build
```powershell
npm run build
```
- Minifies JavaScript/CSS
- Tree-shakes unused code
- Optimizes images
- Much smaller bundle size

### 3. Deployment
- Use a CDN for static assets
- Enable gzip compression
- Implement caching headers
- Use a service worker for offline support

---

## Next Steps

### 1. Customize Icons
Edit `src/utils/skillIcons.tsx` to:
- Change icon assignments
- Add new skills
- Modify colors

### 2. Adjust Styling
Edit `src/components/ui/SkillIcon.tsx` to:
- Change icon size
- Modify tooltip appearance
- Adjust animation timing

### 3. Add More Features
- Filter skills by category
- Search functionality (already partially implemented)
- Show proficiency levels
- Display projects using each skill

---

## Quick Commands Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality |
| `Ctrl + C` | Stop dev server |

---

## Getting Help

If you encounter issues:

1. **Check console errors**: Open DevTools (`F12`) → Console tab
2. **Check terminal output**: Look at the terminal where you ran `npm run dev`
3. **Review error messages**: They usually indicate the exact problem
4. **Check file paths**: Ensure all imports are correct
5. **Verify dependencies**: Run `npm list` to see installed packages

---

## Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React Icons](https://lucide.dev/icons/)

