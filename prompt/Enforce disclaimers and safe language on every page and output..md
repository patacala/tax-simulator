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

# Task: Enforce Disclaimers & Safe Language on Every Page and Output

## Objective

**Ensure that a clear, prominent disclaimer and safe, non-advisory language are present on every simulator page and output, including all summaries and simulated forms.**  
This is a legal and product requirement: users must never mistake the simulator for an official tax filing tool.

---

## Implementation Guide

### 1. Create a Central Disclaimer Component

- **Location:** `components/tax-simulator/Disclaimers.tsx`
- **Requirements:**
  - Use shadcn/ui `Alert` component.
  - Use a warning/neutral palette (`bg-warning`, `text-warning-foreground` or similar).
  - Include a Lucide React warning/info icon.
  - Text must include:  
    - "This is a simulation for educational and pre-filing purposes only."
    - "Not official. Do not use for filing or submission."
    - "All results are estimates. Consult a tax professional for advice."
  - Support optional `variant` prop for different contexts (e.g., page, output, modal).
  - Add a `className` prop for layout flexibility.
- **Example:**
  ```tsx
  // components/tax-simulator/Disclaimers.tsx
  import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
  import { Info } from "lucide-react";

  export function Disclaimers({ className = "", variant = "page" }: { className?: string; variant?: "page" | "output" }) {
    return (
      <Alert className={`bg-warning text-warning-foreground border-warning ${className}`}>
        <Info className="h-5 w-5" />
        <AlertTitle>Educational Simulation Only</AlertTitle>
        <AlertDescription>
          This is a simulation for educational and pre-filing purposes only.<br />
          <span className="font-semibold">Not official. Do not use for filing or submission.</span><br />
          All results are estimates. Consult a tax professional for advice.
        </AlertDescription>
      </Alert>
    );
  }
  ```

---

### 2. Add Disclaimer to Every Simulator Page

- **Location:**  
  - All pages under `app/app/tax-simulator/` (e.g., `page.tsx`, `layout.tsx`, and any step/page).
- **How:**  
  - Import and render `<Disclaimers />` at the top or bottom of every page.
  - For multi-step flows, include in the shared layout (`app/app/tax-simulator/layout.tsx`) so it appears on all steps.
- **Example:**
  ```tsx
  // app/app/tax-simulator/layout.tsx
  import { Disclaimers } from "@/components/tax-simulator/Disclaimers";

  export default function TaxSimulatorLayout({ children }: { children: React.ReactNode }) {
    return (
      <div className="flex flex-col min-h-screen">
        {/* ...header/navigation... */}
        <main className="flex-1">{children}</main>
        <Disclaimers className="mt-8" />
      </div>
    );
  }
  ```

---

### 3. Add Disclaimer to All Outputs (Summary, Simulated 1040, PDF)

- **Location:**  
  - `components/tax-simulator/TaxSummary.tsx`
  - `components/tax-simulator/Form1040Simulated.tsx`
  - Any export (PDF, copy-to-clipboard, etc.)
- **How:**  
  - Always render `<Disclaimers variant="output" />` at the top or bottom of every output.
  - For PDF export, include the disclaimer as a visible section and as a faint watermark if possible.
- **Example:**
  ```tsx
  // components/tax-simulator/Form1040Simulated.tsx
  import { Disclaimers } from "@/components/tax-simulator/Disclaimers";

  export function Form1040Simulated({ ... }) {
    return (
      <div className="relative bg-background p-6 rounded-lg shadow">
        <Disclaimers variant="output" className="mb-4" />
        {/* ...1040 fields... */}
        {/* Add a CSS "SIMULATED" watermark as well */}
      </div>
    );
  }
  ```

---

### 4. Enforce Safe Language in All UI and Code

- **UI Text:**
  - Never use: "file", "submit", "official", "IRS submission", "final", "guaranteed", etc.
  - Always use: "simulate", "estimate", "for educational purposes", "pre-filing", "not official", "do not use for filing".
- **Code Comments:**
  - Add comments in calculation/output code to reinforce safe language.
  - Example:
    ```ts
    // lib/tax/formatters.ts
    // All output is for simulation only. Never use for official filing.
    ```

---

### 5. Add Debug Logging for Disclaimer Rendering

- **Purpose:**  
  - Make it easy to verify that disclaimers are rendered everywhere.
- **How:**  
  - In the `Disclaimers` component, add a debug log when it mounts.
- **Example:**
  ```tsx
  // components/tax-simulator/Disclaimers.tsx
  import { useEffect } from "react";
  // ...rest of imports

  export function Disclaimers({ className = "", variant = "page" }: { className?: string; variant?: "page" | "output" }) {
    useEffect(() => {
      console.debug(`[Disclaimers] Rendered on ${variant} at ${window.location.pathname}`);
    }, [variant]);
    // ...rest of component
  }
  ```
- **How to use:**  
  - In browser devtools, search for `[Disclaimers]` to confirm presence on every page and output.

---

### 6. Add Unit Test for Disclaimer Presence (Optional, for SSR/Static Output)

- **Purpose:**  
  - Ensure that every simulator page and output includes the disclaimer.
- **How:**  
  - In your test suite, render each page/component and assert that the disclaimer text is present.

---

## Constraints & Guidelines

- **Do not remove or hide disclaimers for any reason.**
- **Disclaimers must be visible on all screen sizes (responsive).**
- **Disclaimers must use the app’s palette and shadcn/ui components.**
- **All output (including PDF, copy, print) must include the disclaimer.**
- **All UI and code must use safe, non-advisory language.**
- **Debug logs must be present for every disclaimer render.**

---

## Example Usage Table

| Where?                        | How to Add Disclaimer?                | Example Code Snippet                        |
|-------------------------------|---------------------------------------|---------------------------------------------|
| Simulator page                | `<Disclaimers />` in layout/page      | See layout.tsx example above                |
| Tax summary output            | `<Disclaimers variant="output" />`    | See TaxSummary.tsx example                  |
| Simulated 1040 (web/PDF)      | `<Disclaimers variant="output" />`    | See Form1040Simulated.tsx example           |
| PDF export                    | Add disclaimer section + watermark    | Add to react-pdf document                   |
| Copy-to-clipboard output      | Prepend disclaimer text               | `copy(disclaimerText + outputText)`         |

---

## Debug Log Example

- When a user visits any simulator page or output, the browser console should show:
  ```
  [Disclaimers] Rendered on page at /app/tax-simulator
  [Disclaimers] Rendered on output at /app/tax-simulator/summary
  ```

---

## Summary

- **Disclaimers are always visible, styled, and logged.**
- **Safe language is enforced in all UI and code.**
- **No ambiguity: every page, every output, every export.**

---

**Follow these steps exactly to ensure legal and product compliance.**  
If you add a new page or output, you must include the disclaimer component and verify the debug log.