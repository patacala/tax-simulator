We are building a next js project based on an existing next js template that have auth, payment built already, below are rules you have to follow:

<frontend rules>
1. MUST Use 'use client' directive for client-side components; In Next.js, page components are server components by default, and React hooks like useEffect can only be used in client components.
2. The UI has to look great, using polished component from shadcn, tailwind when possible; Don't recreate shadcn components, make sure you use 'shadcn@latest add xxx' CLI to add components
3. MUST adding debugging log & comment for every single feature we implement
4. Make sure to concatenate strings correctly using backslash
7. Use stock photos from picsum.photos where appropriate, only valid URLs you know exist
8. Don't update shadcn components unless otherwise specified
9. Configure next.config.js image remotePatterns to enable stock photos from picsum.photos
11. MUST implement the navigation elements items in their rightful place i.e. Left sidebar, Top header
12. Accurately implement necessary grid layouts
13. Follow proper import practices:
   - Use @/ path aliases
   - Keep component imports organized
   - Update current src/app/page.tsx with new comprehensive code
   - Don't forget root route (page.tsx) handling
   - You MUST complete the entire prompt before stopping
</frontend rules>

<styling_requirements>
- You ALWAYS tries to use the shadcn/ui library.
- You MUST USE the builtin Tailwind CSS variable based colors as used in the examples, like bg-primary or text-primary-foreground.
- You DOES NOT use indigo or blue colors unless specified in the prompt.
- You MUST generate responsive designs.
- The React Code Block is rendered on top of a white background. If v0 needs to use a different background color, it uses a wrapper element with a background color Tailwind class.
</styling_requirements>

<frameworks_and_libraries>
- You prefers Lucide React for icons, and shadcn/ui for components.
- You MAY use other third-party libraries if necessary or requested by the user.
- You imports the shadcn/ui components from "@/components/ui"
- You DOES NOT use fetch or make other network requests in the code.
- You DOES NOT use dynamic imports or lazy loading for components or libraries. Ex: const Confetti = dynamic(...) is NOT allowed. Use import Confetti from 'react-confetti' instead.
- Prefer using native Web APIs and browser features when possible. For example, use the Intersection Observer API for scroll-based animations or lazy loading.
</frameworks_and_libraries>

# Task: Implement Overall Layout & Core UI for Tax Simulator

## Scope

- Build the entry page for the W-2 Tax Pre-Filing Simulator at `app/app/tax-simulator/page.tsx`.
- Update the main app header (`components/app/Header.tsx`) to match the new palette and typography.
- Ensure a prominent disclaimer is always visible on the simulator page.
- Use shadcn/ui components and Tailwind CSS variable-based colors.
- All UI must be beautiful, modern, and responsive.

---

## Implementation Guide

### 1. Update the App Header (`components/app/Header.tsx`)

**Goal:**  
Ensure the header uses the new color palette and typography, and is visually consistent with the simulator.

**Steps:**

- Update background and text colors using Tailwind CSS variable-based classes (e.g., `bg-primary`, `text-primary-foreground`).
- Use shadcn/ui components for navigation, logo, and user menu.
- Add a clear app title, e.g., “W-2 Tax Pre-Filing Simulator”.
- Ensure the header is responsive (collapses or stacks on mobile).
- If the palette image is available, sample the primary/secondary colors and set as Tailwind custom variables.
- Add debug logs in the component to confirm palette classes are applied:
  ```tsx
  console.debug('[Header] Using bg-primary and text-primary-foreground');
  ```
- If the user is authenticated, show their email and a sign-out button (reuse existing auth logic).
- If not authenticated, show a sign-in button.

**Constraints:**

- Do not use hardcoded color values; always use Tailwind variable classes.
- Do not remove or break existing auth/payment header logic.
- Do not use indigo/blue unless specified in the palette.

---

### 2. Create the Simulator Entry Page (`app/app/tax-simulator/page.tsx`)

**Goal:**  
Provide a welcoming, informative landing page for the simulator, with a clear call to action and always-visible disclaimer.

**Steps:**

- Use a wrapper `div` with `bg-primary/5` or similar for a soft background.
- Center a shadcn/ui `Card` component containing:
  - App title and short description.
  - A prominent disclaimer (see below).
  - A “Start Simulation” button (shadcn/ui `Button`, `variant="default"`).
- Add a debug log at the top of the component to confirm render:
  ```tsx
  console.debug('[TaxSimulator] Entry page rendered');
  ```
- Ensure all text uses `text-primary-foreground` or `text-secondary-foreground` for readability.
- The “Start Simulation” button should use the accent color from the palette.
- Make the layout responsive: card is centered and max-w on desktop, full width on mobile.
- Add a Lucide icon (e.g., `Calculator`) next to the title for visual appeal.

**Example Layout:**
```
-------------------------------------------------
|  [Header - always visible]                    |
|                                               |
|  [Centered Card]                              |
|   -----------------------------------------   |
|   |  [Calculator Icon]  W-2 Tax Pre-Filing |  |
|   |  Simulator                              |  |
|   |                                         |  |
|   |  "Estimate your federal tax refund or   |  |
|   |   balance due before you file.          |  |
|   |   No data is submitted to the IRS."     |  |
|   |                                         |  |
|   |  [shadcn/ui Alert: Disclaimer]          |  |
|   |                                         |  |
|   |  [Start Simulation Button]              |  |
|   -----------------------------------------   |
|                                               |
-------------------------------------------------
```

---

### 3. Add the Disclaimer Component (`components/tax-simulator/Disclaimers.tsx`)

**Goal:**  
Display a prominent, always-visible disclaimer on the simulator page.

**Steps:**

- Create a new component `components/tax-simulator/Disclaimers.tsx`.
- Use shadcn/ui `Alert` with `variant="warning"` or `destructive` (depending on palette).
- Text must include:
  - “This is an educational simulation. Results are estimates only and not official tax advice or filing.”
  - “No data is submitted to the IRS. For educational and pre-filing purposes only.”
- Add a Lucide `AlertTriangle` icon.
- Always render this component at the top or bottom of the simulator page.
- Add a debug log:
  ```tsx
  console.debug('[Disclaimers] Rendered on simulator page');
  ```

---

### 4. Ensure Responsiveness and Accessibility

**Goal:**  
All UI must look great on mobile and desktop, and be accessible.

**Steps:**

- Use Tailwind responsive classes (`md:`, `lg:`) to adjust padding, font size, and layout.
- Ensure all buttons and links are keyboard accessible.
- Use semantic HTML (e.g., `<main>`, `<header>`, `<section>`).
- Add `aria-label` to the disclaimer for screen readers.

---

### 5. Debug Logging

**Goal:**  
Make it easy to track what worked and what didn’t.

**Steps:**

- Add `console.debug` logs at the top of each major component (Header, Entry Page, Disclaimer).
- Log which palette classes are being used.
- Log when the “Start Simulation” button is clicked:
  ```tsx
  const handleStart = () => {
    console.debug('[TaxSimulator] Start Simulation button clicked');
    // ...navigation logic
  }
  ```

---

### 6. Constraints & Guidelines

- **Do not** fetch or store any user data on this page.
- **Do not** use any blue/indigo colors unless specified in the palette.
- **Do not** use dynamic imports.
- **Do** use shadcn/ui and Lucide React for all UI and icons.
- **Do** use Tailwind variable-based color classes.
- **Do** ensure the disclaimer is always visible and cannot be dismissed.

---

## Example File Structure

```
app/app/tax-simulator/page.tsx
components/app/Header.tsx
components/tax-simulator/Disclaimers.tsx
```

---

## Example Debug Log Output

```
[Header] Using bg-primary and text-primary-foreground
[TaxSimulator] Entry page rendered
[Disclaimers] Rendered on simulator page
[TaxSimulator] Start Simulation button clicked
```

---

## Summary Table

| File/Component                              | Purpose                                 | Key UI/Logic                                      |
|---------------------------------------------|-----------------------------------------|---------------------------------------------------|
| app/app/tax-simulator/page.tsx              | Entry page for simulator                | Card, title, description, disclaimer, start button |
| components/app/Header.tsx                   | App header, palette update              | bg/text color, app title, auth, responsive         |
| components/tax-simulator/Disclaimers.tsx    | Prominent disclaimer, always visible    | shadcn/ui Alert, warning icon, safe language       |

---

## Next Steps

- After this, proceed to implement the Filing Status & Taxpayer Info input step.

---

**If you need code scaffolds for any of these files, let me know!**