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

# Task: Implement W-2 Input UI (Multiple Jobs & Spouse Support)

## Goal

Build a beautiful, robust W-2 input UI for the Tax Simulator, allowing users to:
- Add, edit, and remove multiple W-2s for themselves (taxpayer)
- If filing jointly, add W-2s for their spouse
- All W-2s are clearly labeled and grouped by owner
- All UI uses shadcn/ui, Tailwind palette, and is fully responsive

---

## Implementation Guide

### 1. File/Component Structure

- **Location:**  
  `components/tax-simulator/W2Form.tsx` (main component)
- **Usage:**  
  Imported and rendered in the main simulation flow (e.g., after taxpayer info step)

---

### 2. State & Props

- **Props:**  
  - `w2s: W2[]` (array of all W-2s, both taxpayer and spouse)
  - `filingStatus: FilingStatus` (`'single'` or `'married_joint'`)
  - `onChange: (w2s: W2[]) => void` (callback to update parent state)
- **Types:**  
  Use `W2` and `FilingStatus` from `types/tax.types.ts`

---

### 3. UI Layout

- **Grouping:**  
  - Show two sections if `filingStatus === 'married_joint'`:
    - "Your W-2s"
    - "Spouse's W-2s"
  - If single, only show "Your W-2s"
- **Each W-2:**  
  - Rendered as a shadcn/ui `Card`
  - Inputs: Employer Name, Wages, Federal Withholding, (optional: Start/End Date)
  - Remove button (Lucide Trash icon, shadcn/ui Button, error color)
- **Add W-2:**  
  - "Add W-2" button per owner (accent color, shadcn/ui Button, Lucide Plus icon)
- **Validation:**  
  - Required: Employer Name, Wages, Federal Withholding
  - Show inline error (shadcn/ui FormMessage) if missing/invalid
- **Responsiveness:**  
  - Cards stack vertically on mobile, grid on desktop

---

### 4. Styling

- **Palette:**  
  - Use Tailwind `bg-primary`, `bg-secondary`, `text-primary-foreground`, etc.
  - Cards: `bg-secondary`, border, shadow, rounded
  - Buttons: accent color (`bg-primary`), error (`bg-destructive`)
- **Icons:**  
  - Use Lucide React: `Plus`, `Trash2`, `Briefcase` (for W-2)
- **Accessibility:**  
  - All inputs labeled, buttons have aria-labels

---

### 5. Debug Logging

- **Add debug logs at key actions:**
  - When a W-2 is added/removed/edited, log the action and the new state:
    ```ts
    console.debug('[W2Form] Added W-2 for owner:', owner, w2);
    console.debug('[W2Form] Removed W-2 with id:', id);
    console.debug('[W2Form] Updated W-2:', updatedW2);
    ```
  - On validation error, log:
    ```ts
    console.warn('[W2Form] Validation error:', errorDetails);
    ```

---

### 6. Constraints & Guidelines

- **Do NOT** use fetch or network requests in this component.
- **Do NOT** persist to Supabase here; only update parent state.
- **ALWAYS** use shadcn/ui components for all UI elements.
- **ALWAYS** use Tailwind palette classes (never hardcoded colors).
- **NEVER** use blue/indigo unless specified.
- **ALWAYS** support both single and joint filers.
- **ALWAYS** show clear owner label on each W-2.
- **ALWAYS** show validation errors inline.
- **ALWAYS** log all add/remove/edit actions for debugging.
- **ALWAYS** make the UI beautiful and responsive.

---

### 7. Example Usage

```tsx
// In your simulation stepper/page
import W2Form from "@/components/tax-simulator/W2Form";
import { useState } from "react";
import { W2, FilingStatus } from "@/types/tax.types";

const [w2s, setW2s] = useState<W2[]>([]);
const [filingStatus, setFilingStatus] = useState<FilingStatus>("single");

<W2Form
  w2s={w2s}
  filingStatus={filingStatus}
  onChange={setW2s}
/>
```

---

### 8. Example W2 Object

```ts
{
  id: "uuid-123",
  owner: "taxpayer", // or "spouse"
  employerName: "Acme Corp",
  wages: 55000,
  federalWithholding: 5000,
  startDate: "2023-01-01",
  endDate: "2023-12-31"
}
```

---

### 9. UI Example (Wireframe)

```
-------------------------------------------------
| Your W-2s                                     |
| [Add W-2] (accent button, Plus icon)          |
|                                               |
| [Card] Employer: Acme Corp                    |
|        Wages: $55,000                         |
|        Withholding: $5,000                    |
|        [Edit fields] [Remove (Trash icon)]    |
|                                               |
| [Card] Employer: Beta LLC                     |
|        ...                                    |
-------------------------------------------------
| Spouse's W-2s (if joint)                      |
| [Add W-2]                                     |
| [Card] ...                                    |
-------------------------------------------------
```

---

### 10. Error Handling

- If user tries to proceed with missing/invalid W-2 fields, show error message below the field and log the error.
- Prevent adding a new W-2 if the last one is incomplete.

---

## Summary Table

| Step                | Details                                                                 |
|---------------------|-------------------------------------------------------------------------|
| File                | components/tax-simulator/W2Form.tsx                                     |
| UI                  | shadcn/ui Card, Button, Input, FormMessage, Lucide icons                |
| State               | w2s[] (with owner), passed via props                                    |
| Grouping            | By owner: taxpayer, spouse                                              |
| Add/Remove/Edit     | Buttons per owner, inline editing, remove with Trash icon               |
| Validation          | Required fields, inline errors, prevent incomplete add                  |
| Styling             | Tailwind palette, accent for add, error for remove, responsive layout   |
| Debug Logging       | Log all add/remove/edit actions and validation errors                   |
| Constraints         | No fetch/network, no persistence, shadcn/ui only, no blue/indigo        |

---

## Deliverables

- `W2Form.tsx` component as described
- All debug logs in place
- Fully responsive, beautiful UI
- All constraints and guidelines followed

---

**Hand this doc to your developer—they will know exactly what to build, how to style it, and how to debug it.**  
If you need the actual code scaffold, just ask!