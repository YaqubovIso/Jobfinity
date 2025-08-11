# Jobfinity Design System Guidelines

## Visual Design Philosophy

Jobfinity employs a modern, gradient-rich design system that emphasizes trust, innovation, and career growth. The visual language combines professional aesthetics with engaging interactions to create an inspiring user experience.

## Color System

### Primary Gradients

#### Primary Gradient
- **Colors**: Indigo (#4F46E5) → Violet (#7C3AED)
- **Usage**: Main CTAs, primary buttons, navigation highlights
- **CSS Class**: `.bg-gradient-primary`
- **Text Version**: `.text-gradient-primary`

#### Secondary Gradient  
- **Colors**: Teal (#14B8A6) → Sky Blue (#0EA5E9)
- **Usage**: Secondary actions, progress indicators, accent elements
- **CSS Class**: `.bg-gradient-secondary`
- **Text Version**: `.text-gradient-secondary`

#### Accent Gradient
- **Colors**: Amber (#F59E0B) → Pink Red (#F43F5E)
- **Usage**: Warning states, special offers, trending indicators
- **CSS Class**: `.bg-gradient-accent`

#### Hero Gradient
- **Colors**: Multi-stop gradient combining primary and secondary
- **Usage**: Hero sections, major background areas
- **CSS Class**: `.bg-gradient-hero`

### Gradient Direction
- **Standard**: 135° diagonal for dynamic, modern feel
- **Implementation**: `linear-gradient(135deg, startColor, endColor)`

## Typography

### Font Family
- **Primary**: Inter, Poppins, Nunito, system-ui, sans-serif
- **Usage**: Modern, readable sans-serif throughout application

### Text Colors
- **Body Text**: #1F2937 (neutral dark gray)
- **Gradient Text**: Use `.text-gradient-primary` for headings
- **White Text**: On gradient backgrounds and dark sections

### Hierarchy
- **H1**: Large, bold, often with gradient text
- **H2-H4**: Medium weight, neutral color unless specified
- **Body**: Regular weight, neutral color
- **Labels**: Medium weight for form elements

## Layout & Spacing

### Border Radius
- **Cards**: 16-20px (rounded-2xl)
- **Buttons**: Full rounded (rounded-full) for pills
- **Images**: 12px (rounded-xl) for avatars and logos
- **Icons**: 8-12px depending on container

### Shadows
- **Cards**: `shadow-lg` with hover enhancement
- **Buttons**: Custom gradient shadows on hover
- **Depth**: Use shadows to create hierarchy and depth

## Components

### Cards

#### Standard Card
```css
.card-standard {
  @apply border-0 shadow-lg rounded-2xl bg-white card-hover;
}
```

#### Features
- White or light background
- No borders (use shadows instead)
- Rounded corners (16-20px radius)
- Hover effects with lift and shadow enhancement
- Optional gradient top stripe or borders

#### Hover Effects
- Lift card 4px on hover
- Enhance shadow strength
- Smooth transitions (300ms cubic-bezier)

### Buttons

#### Primary Buttons
```css
.btn-primary {
  @apply bg-gradient-primary text-white btn-gradient ripple rounded-full;
}
```

#### Features
- Full gradient background
- Pill style (fully rounded)
- Drop shadow for depth
- Gradient shift + subtle glow on hover
- Ripple effect on click

#### Secondary Buttons
```css
.btn-secondary {
  @apply bg-white border-2 border-gradient-primary text-gray-900 rounded-full;
}
```

#### Features
- White fill with gradient border
- Gradient text option
- Transparent gradient fill on hover

### Icons & Illustrations

#### Icon Treatment
- Use outline style icons
- Apply gradient strokes for primary actions
- Bounce animation on hover for interactive elements
- Size: 16px (w-4 h-4) for most use cases, 20px (w-5 h-5) for emphasis

#### Illustrations
- Flat design style preferred
- Gradient shadows for depth
- Consistent color palette matching gradients

## Special Effects

### Glassmorphism
```css
.glass {
  @apply bg-white/10 backdrop-blur-xl border border-white/20;
}
```

#### Usage
- Navigation bars
- Overlay panels
- Modal backgrounds
- Semi-transparent cards

### Animated Gradients
```css
.animate-gradient {
  @apply bg-gradient-hero animate-gradient;
}
```

#### Features
- Background size: 200% 200%
- 8-second infinite animation
- Smooth color shifting

### Curved Separators
- Use between major sections
- SVG-based wave patterns
- White fill typically
- 50px height standard

## Animations & Interactions

### Micro-interactions

#### Button Hover
- Translate up 1px
- Add gradient glow shadow
- Smooth transition (300ms ease)

#### Card Hover
- Translate up 4px
- Enhance shadow strength
- Scale factor: none (avoid scaling)

#### Icon Bounce
```css
.bounce-hover:hover {
  animation: bounce-small 0.6s ease;
}
```

### Fade-in Animations
```css
.fade-in {
  animation: fadeInUp 0.6s ease forwards;
}
```

#### Usage
- Page load animations
- Section reveals on scroll
- Staggered delays for multiple elements

### Ripple Effects
```css
.ripple {
  @apply relative overflow-hidden;
}
```

#### Usage
- Button clicks
- Touch interactions
- Feedback for user actions

## Implementation Guidelines

### CSS Custom Properties
All gradients and colors are defined as CSS custom properties in `globals.css` for consistency and easy maintenance.

### Tailwind Classes
Custom utility classes are created for:
- Gradient backgrounds
- Gradient text
- Gradient borders
- Animation effects
- Glass morphism

### Performance Considerations
- Use `transform` and `opacity` for animations
- Prefer CSS transitions over JavaScript animations
- Limit blur effects to prevent performance issues
- Use `will-change` sparingly for active animations

## Responsive Design

### Breakpoints
- Mobile: Default styles
- Tablet: md: (768px+)
- Desktop: lg: (1024px+)
- Large: xl: (1280px+)

### Grid System
- Use CSS Grid for complex layouts
- Flexbox for simpler alignments
- Responsive columns: 1 → 2 → 3 → 4 as screen grows

## Dark Mode Considerations

While the current implementation focuses on light mode, the system is prepared for dark mode with:
- CSS custom properties for easy color switching
- Semantic color naming
- Contrast-aware gradient selections

## Accessibility

### Color Contrast
- Ensure 4.5:1 contrast ratio minimum
- Test gradients against text colors
- Provide alternative indicators beyond color

### Focus States
- Use outline-ring/50 for focus indicators
- Ensure keyboard navigation visibility
- Maintain focus order and trapping

### Animation Preferences
- Respect `prefers-reduced-motion`
- Provide animation disable options
- Use subtle animations by default

## Browser Support

### Gradient Support
- Modern browsers with CSS gradient support
- Fallback solid colors for older browsers
- Progressive enhancement approach

### Backdrop Filter
- Modern browser support for glassmorphism
- Graceful degradation with solid backgrounds
- Feature detection recommended

## File Organization

### CSS Structure
```
styles/
├── globals.css          # Main styles, variables, utilities
└── components/          # Component-specific styles (if needed)
```

### Component Structure
```
components/
├── ui/                  # Reusable UI components
├── pages/               # Page-specific components
└── shared/              # Shared utility components
```

---

*This design system ensures consistency across the Jobfinity platform while maintaining flexibility for future enhancements and features.*