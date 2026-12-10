---
name: FitFlow Kinetic Noir
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f22'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#cfc2d6'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#988d9f'
  outline-variant: '#4d4354'
  surface-tint: '#ddb7ff'
  primary: '#ddb7ff'
  on-primary: '#490080'
  primary-container: '#b76dff'
  on-primary-container: '#400071'
  inverse-primary: '#842bd2'
  secondary: '#adc6ff'
  on-secondary: '#002e6a'
  secondary-container: '#0566d9'
  on-secondary-container: '#e6ecff'
  tertiary: '#fabc4e'
  on-tertiary: '#432c00'
  tertiary-container: '#bd871a'
  on-tertiary-container: '#3a2600'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-margin: 24px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is built for a high-performance, premium fitness experience.
The brand personality is energetic, disciplined, and immersive, catering to users
who view fitness as a lifestyle rather than a chore.

The visual direction employs a **Modern Glassmorphism** style set against a deep,
nocturnal backdrop. This creates a sense of depth and focus, mimicking the
environment of a high-end, boutique fitness studio.

## Colors

- **Primary (Vibrant Purple #a855f7):** Primary actions, active states, motivational highlights.
- **Secondary (Electric Blue #3b82f6):** Data visualization, secondary buttons, progress indicators.
- **Neutral (True Dark #09090b):** Deep grays and blacks for hierarchy without hue-clash.
- **Flow Gradient:** Signature blend of primary purple → secondary blue for high-impact moments.

## Typography

- **Headlines:** Montserrat — bold, geometric, sporty feel.
- **Body & Labels:** Inter — exceptional legibility in data-heavy environments.
- **Key metrics** use heavy weights and tight letter-spacing.

## Elevation & Depth

Tonal Layering and Glassmorphism instead of traditional drop shadows:

1. **Base Layer:** Deep charcoal (#131315)
2. **Glass Layer:** White at 8–12% opacity with `backdrop-filter: blur(20px)`
3. **Internal Stroke:** 1px inner border gradient (Top-left: White 20% → Bottom-right: White 0%)
4. **Glow:** Soft outer glow in primary/secondary for active elements

## Components

### Buttons
- **Primary:** Flow Gradient (purple→blue) with white text.
- **Secondary:** Transparent + 1px glass border + primary purple text.

### Glassmorphic Cards
- `backdrop-filter: blur(20px)`, white 8–12% opacity background, 1px gradient border.
- Minimum 20px internal padding.

### Circular Progress Rings
- 8–12px stroke. Track: deep gray (10% white). Active: gradient secondary blue → primary purple.

### Bottom Navigation Bar
- Glassmorphic background. Icons for Home, Workouts, Stats, Profile.

### Exercise List Cards
- Thin 1px separator (10% white). States: Completed (green ✓), In Progress (glowing blue border), Upcoming (muted gray).
