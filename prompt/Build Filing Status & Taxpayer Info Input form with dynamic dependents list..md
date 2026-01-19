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

# Task: Build Filing Status & Taxpayer Info Input Form (with Dynamic Dependents List)

## Goal

Implement a beautiful, accessible, and robust form for users to:
- Select their **filing status** (Single or Married Filing Jointly)
- Enter taxpayer name(s)
- (If joint) Enter spouse name
- Add/remove any number of **dependents** (with name, relationship, age)

This form will be the first step after the intro page in the simulator flow.

---

## Implementation Guide

### 1. File/Component Structure

- **Form location:**  
  `components/tax-simulator/TaxpayerInfoForm.tsx`
- **Usage:**  
  Import and render this form in the simulator flow (e.g., in `app/app/tax-simulator/page.tsx` or a stepper component).

---

### 2. State Management

- **Local state:**  
  Use React state (or your global state if already set up) to manage:
  - `filingStatus: 'single' | 'married_joint'`
  - `taxpayerFirstName`, `taxpayerLastName`
  - `spouseFirstName`, `spouseLastName` (if joint)
  - `dependents: Dependent[]` (array of objects: firstName, lastName, relationship, age)
- **Type safety:**  
  Use types from `types/tax.types.ts` for all data.

---

### 3. UI/UX Requirements

- **Use shadcn/ui** for all form elements:
  - `RadioGroup` for filing status
  - `Input` for names, relationship, age
  - `Button` for add/remove dependent
  - `Card` for dependents list
- **Color palette:**  
  - Use Tailwind CSS variable-based colors (`bg-primary`, `text-primary-foreground`, etc.)
  - Use a wrapper with `bg-background` or `bg-muted` for the form section
- **Responsiveness:**  
  - Use flex/grid for layout; stack fields on mobile, side-by-side on desktop
- **Accessibility:**  
  - All inputs must have labels
  - Use `aria-*` attributes as needed

---

### 4. Form Fields & Logic

#### a. Filing Status

- **RadioGroup** with options:
  - Single
  - Married Filing Jointly
- **On change:**  
  - If switching from joint to single, clear spouse fields

#### b. Taxpayer Name

- **Inputs:**  
  - First Name (required)
  - Last Name (required)

#### c. Spouse Name (if joint)

- **Inputs:**  
  - First Name (required if joint)
  - Last Name (required if joint)
- **Show/hide** spouse fields based on filing status

#### d. Dependents List

- **Dynamic list:**  
  - Each dependent: First Name, Last Name, Relationship, Age
  - Use a Card for each dependent row
  - "Add Dependent" button (accent color)
  - "Remove" button/icon for each dependent (danger color)
- **Validation:**  
  - All fields required for each dependent
  - Age must be a positive integer

#### e. Navigation

- **"Next" button** (primary color) to proceed to W-2 input
- **Disable** "Next" unless all required fields are valid

---

### 5. Debug Logging

- **On every field change:**  
  - Log the updated state to `console.debug` with a clear label, e.g.:
    ```js
    console.debug('[TaxpayerInfoForm] Updated state:', { filingStatus, taxpayer, spouse, dependents });
    ```
- **On add/remove dependent:**  
  - Log action and resulting dependents array
- **On submit:**  
  - Log the full form data and validation result

---

### 6. Error Handling & Validation

- **Inline validation:**  
  - Show error messages below fields if invalid (use shadcn/ui `FormMessage`)
- **Prevent navigation** if any required field is missing or invalid
- **Edge cases:**  
  - Prevent adding dependents with empty fields
  - Prevent negative/zero age

---

### 7. Example UI Layout

```plaintext
[Card]
  [Title] Filing Status
    ( ) Single   ( ) Married Filing Jointly

  [Title] Taxpayer Name
    [First Name] [Last Name]

  [If joint]
    [Title] Spouse Name
      [First Name] [Last Name]

  [Title] Dependents
    [Card] Dependent 1: [First Name] [Last Name] [Relationship] [Age] [Remove]
    [Card] Dependent 2: ...
    [Button] + Add Dependent

  [Button] Next
```

---

### 8. Styling Constraints

- **No blue/indigo** unless specified
- Use shadcn/ui and Tailwind variable-based colors only
- All cards/inputs/buttons must be visually consistent and beautiful
- Use Lucide icons for remove/add actions

---

### 9. Example: Dependent Object

```ts
{
  id: string, // uuid
  firstName: string,
  lastName: string,
  relationship: string,
  age: number
}
```

---

### 10. Example Debug Log

```js
console.debug('[TaxpayerInfoForm] Added dependent:', newDependent, dependents);
console.debug('[TaxpayerInfoForm] Removed dependent:', removedId, dependents);
console.debug('[TaxpayerInfoForm] Form submitted:', { filingStatus, taxpayer, spouse, dependents });
```

---

## Summary Table

| Field/Action         | UI Element         | Required | Validation/Logic                | Debug Log Example                        |
|----------------------|-------------------|----------|----------------------------------|------------------------------------------|
| Filing Status        | RadioGroup        | Yes      | Must select one                  | `[TaxpayerInfoForm] Updated state: ...`  |
| Taxpayer Name        | Input             | Yes      | Not empty                        | `[TaxpayerInfoForm] Updated state: ...`  |
| Spouse Name          | Input             | If joint | Not empty if joint               | `[TaxpayerInfoForm] Updated state: ...`  |
| Dependents           | Card/Input/Button | No       | All fields required, age > 0     | `[TaxpayerInfoForm] Added/Removed ...`   |
| Add Dependent        | Button            | N/A      | Adds empty row                   | `[TaxpayerInfoForm] Added dependent ...` |
| Remove Dependent     | IconButton        | N/A      | Removes by id                    | `[TaxpayerInfoForm] Removed dependent...`|
| Next (Submit)        | Button            | Yes      | All required fields valid        | `[TaxpayerInfoForm] Form submitted ...`  |

---

## Constraints

- **Do not** use any non-shadcn/ui component libraries for UI.
- **Do not** use blue/indigo colors unless specified.
- **Do not** allow navigation unless form is valid.
- **Do not** store any data in the database at this step.
- **Do** log all state changes and actions for debugging.
- **Do** use strong typing for all state and props.

---

## Example Usage

```tsx
// In app/app/tax-simulator/page.tsx or next stepper page
import TaxpayerInfoForm from '@/components/tax-simulator/TaxpayerInfoForm';

export default function TaxSimulatorPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <TaxpayerInfoForm onNext={...} />
    </div>
  );
}
```

---

## Next Steps

- After this form, pass the validated data to the next step (W-2 input).
- If using global state, update the simulator state on submit.

---

**Follow this guide to implement a robust, beautiful, and debuggable Filing Status & Taxpayer Info Input form with dynamic dependents.**  
If you need a code scaffold or further breakdown for any sub-component, let me know!