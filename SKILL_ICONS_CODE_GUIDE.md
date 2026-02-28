# Code Implementation Guide

## Quick Start

### 1. Using the SkillIcon Component

```tsx
import SkillIcon from '../components/ui/SkillIcon';

// In your JSX:
<SkillIcon skillName="React" index={0} />
<SkillIcon skillName="Python" index={1} />
<SkillIcon skillName="Docker" index={2} />
```

### 2. The Skills Grid (in AboutPage.tsx)

```tsx
<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 20 }}
  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
  transition={{ duration: 0.4 }}
  className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3 md:gap-4"
>
  {visible.map((skill, index) => (
    <SkillIcon key={skill} skillName={skill} index={index} />
  ))}
</motion.div>
```

---

## Component Props

### SkillIcon Component

```tsx
interface SkillIconProps {
  skillName: string;  // The skill name (must match skillIconMap)
  index: number;      // Used for staggered animation delays
}
```

---

## Adding New Skills

To add a new skill with an icon:

### Step 1: Add to skillIconMap in `src/utils/skillIcons.tsx`

```tsx
export const skillIconMap: Record<string, React.ReactNode> = {
  // ... existing skills ...
  'Your New Skill': <YourIcon className="w-full h-full" />,
};
```

### Step 2: Import the icon from lucide-react

```tsx
import { YourIcon } from 'lucide-react';
```

### Step 3: Add to the skills array in AboutPage

```tsx
const skills = [
  'Python',
  'React',
  'Your New Skill',  // ← Add here
  // ... rest of skills
];
```

---

## Tooltip Behavior

The tooltip is automatically triggered on hover:

```tsx
// Tooltip Container
<motion.div
  initial={{ opacity: 0, y: -10 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -10 }}
  transition={{ duration: 0.2 }}
  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm font-medium rounded-lg whitespace-nowrap z-50 pointer-events-none shadow-lg"
>
  {skillName}
  {/* Pointer arrow */}
  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-100 rotate-45 -mt-1"></div>
</motion.div>
```

---

## Color System

Each skill is automatically assigned a color based on its category:

```tsx
export const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  blue: { 
    bg: 'bg-blue-50 dark:bg-blue-900/20', 
    text: 'text-blue-600 dark:text-blue-400', 
    border: 'border-blue-200 dark:border-blue-800' 
  },
  // ... more colors ...
};
```

### Determining Category:

```tsx
export const getSkillCategory = (skillName: string): string => {
  const categoryMap: Record<string, string> = {
    'Core CS': 'blue',
    'Frontend': 'purple',
    // ... more categories ...
  };

  for (const [category, skills] of Object.entries({
    'Core CS': ['Python', 'Java', 'JavaScript', ...],
    'Frontend': ['React', 'Angular', 'Next.js', ...],
    // ... check if skill is in category ...
  })) {
    if (skills.some(s => skillName.includes(s))) {
      return categoryMap[category] || 'blue';
    }
  }
  return 'blue';
};
```

---

## Dark Mode Support

All colors have dark mode variants using Tailwind's `dark:` prefix:

```tsx
// Light mode
bg-blue-50 text-blue-600 border-blue-200

// Dark mode
dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800
```

---

## Animation Details

### Entry Animation (on page load):
```tsx
initial={{ opacity: 0, scale: 0.8 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.3, delay: index * 0.02 }}
```

### Hover Animation:
```tsx
hover:scale-110 hover:shadow-lg transition-all duration-300
```

### Tooltip Animation:
```tsx
initial={{ opacity: 0, y: -10 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: -10 }}
transition={{ duration: 0.2 }}
```

---

## Responsive Behavior

```css
/* Mobile: 4 columns */
grid-cols-4

/* Tablet: 6 columns */
sm:grid-cols-6

/* Medium screens: 8 columns */
md:grid-cols-8

/* Large screens: 10 columns */
lg:grid-cols-10
```

---

## Icons Used

Common icons from lucide-react:

| Skill Type | Icon | Usage |
|------------|------|-------|
| Languages | `Code2`, `FileCode` | Programming languages |
| Frameworks | `Code2` | Web frameworks |
| Databases | `Database` | Database systems |
| Cloud | `Cloud` | Cloud services |
| ML/AI | `Brain` | Machine learning |
| DevOps | `Container` | Containerization |
| Tools | `Terminal`, `GitBranch` | Development tools |
| Monitoring | `BarChart3` | Analytics & metrics |

---

## Testing

To test the implementation:

1. **Hover over icons** - Tooltip should appear
2. **Check colors** - Icons should have category-based colors
3. **Resize window** - Grid columns should change responsively
4. **Toggle dark mode** - Colors should update appropriately
5. **Check animations** - Smooth staggered entrance on load
6. **Mobile view** - Icons should be easily tappable (48x48px minimum)

---

## Browser Support

✅ Chrome/Edge 90+
✅ Firefox 88+
✅ Safari 14+
✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Performance Tips

1. **Icons are memoized** - No re-computation on re-render
2. **Staggered animations** - Prevents layout thrashing
3. **CSS transitions** - Hardware-accelerated
4. **Tooltip only renders on hover** - Conditional rendering
5. **Motion reduces** - Respects `prefers-reduced-motion` via Framer Motion

