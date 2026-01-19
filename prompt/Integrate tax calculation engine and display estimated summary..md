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

# Task 4: Integrate Tax Calculation Engine and Display Estimated Summary

## Goal

**Integrate the pure tax calculation engine** (`lib/tax/engine.ts`) into the simulator flow, and **display a beautiful, clear summary** of the estimated simulated tax return after user input.  
This is the core step where user data is processed and results are shown.

---

## Implementation Guide

### 1. **Engine Integration**

- **Location:**  
  Integrate in the main simulator page/component after W-2 and taxpayer info are collected (e.g., in `app/app/tax-simulator/page.tsx` or a dedicated step component).

- **Inputs:**  
  - The full `SimulationInput` object (see `types/tax.types.ts`), containing:
    - filingStatus
    - taxpayer & spouse info
    - dependents[]
    - w2s[]

- **How to Call the Engine:**  
  - Import the pure function from `lib/tax/engine.ts`:
    ```ts
    import { calculateTax } from "@/lib/tax/engine";
    ```
  - Call it with the current simulation state:
    ```ts
    const result = calculateTax(simulationInput, irsTables);
    ```
    - `simulationInput`: the user’s current input state.
    - `irsTables`: import from `lib/tax/irs-tables.ts` (always versioned).

- **Debug Logging:**  
  - Add detailed debug logs **before and after** calculation:
    ```ts
    console.debug("[TaxSimulator] Running calculation with input:", simulationInput);
    const result = calculateTax(simulationInput, irsTables);
    console.debug("[TaxSimulator] Calculation result:", result);
    ```
  - If the engine throws or returns an error, log it:
    ```ts
    if (!result) {
      console.error("[TaxSimulator] Tax calculation failed", { simulationInput });
    }
    ```

---

### 2. **Summary UI Component**

- **Component:**  
  Use or create `components/tax-simulator/TaxSummary.tsx`.

- **Props:**  
  - Accepts the `TaxCalculationResult` object.
  - Accepts any flags/insights (array of strings).

- **UI Requirements:**  
  - Use **shadcn/ui Card** for the summary container.
  - Use **Tailwind CSS variable-based colors**:
    - Card background: `bg-secondary`
    - Headings: `text-primary`
    - Refund: `text-success` (e.g., `text-green-600`)
    - Balance due: `text-warning` (e.g., `text-yellow-700`)
  - Responsive:  
    - On mobile, stack fields vertically.
    - On desktop, use a two-column grid for summary fields.
  - **Fields to Display:**
    - Gross Income
    - Standard Deduction
    - Taxable Income
    - Estimated Tax
    - Total Withholding
    - Credits
    - **Refund or Balance Due** (highlighted)
  - **Disclaimers:**  
    - Always render the `Disclaimers` component below the summary.
  - **Flags/Insights:**  
    - If any, render below the summary using the `Insights` component.

- **Example Usage:**
  ```tsx
  <TaxSummary result={result} />
  <Insights flags={result.flags} />
  <Disclaimers />
  ```

---

### 3. **State Management**

- **Where to Store Result:**  
  - Store the calculation result in the simulator state (e.g., Zustand, Context, or local state).
  - Example:
    ```ts
    setResult(result);
    ```
- **When to Trigger Calculation:**  
  - After user completes all required input and clicks "Simulate" (or equivalent).
  - Disable the simulate button if required fields are missing.

---

### 4. **Error Handling & Edge Cases**

- If calculation fails or returns invalid data:
  - Show a shadcn/ui Alert with error message.
  - Log error with input for debugging.
- If user input is incomplete:
  - Prevent calculation and show validation errors (use shadcn/ui Form/Alert).

---

### 5. **Accessibility & Responsiveness**

- All summary fields must have clear labels.
- Use semantic HTML for numbers (e.g., `<output>`, `<span>` with `aria-label`).
- Ensure summary is readable on all screen sizes.

---

### 6. **Styling Constraints**

- **Do not use indigo/blue** unless specified.
- Use only Tailwind variable-based colors (`bg-primary`, `text-primary-foreground`, etc.).
- Use shadcn/ui components for all UI elements.
- Use Lucide React icons for any icons (e.g., info, warning).

---

### 7. **Example: TaxSummary.tsx Structure**

```tsx
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TaxCalculationResult } from "@/types/tax.types";

export function TaxSummary({ result }: { result: TaxCalculationResult }) {
  return (
    <Card className="bg-secondary shadow-lg max-w-xl mx-auto my-6">
      <CardHeader>
        <h2 className="text-xl font-bold text-primary">Estimated Tax Summary</h2>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SummaryField label="Gross Income" value={result.grossIncome} />
          <SummaryField label="Standard Deduction" value={result.standardDeduction} />
          <SummaryField label="Taxable Income" value={result.taxableIncome} />
          <SummaryField label="Estimated Tax" value={result.estimatedTax} />
          <SummaryField label="Total Withholding" value={result.totalWithholding} />
          <SummaryField label="Credits" value={result.credits} />
          <div className="col-span-1 md:col-span-2 flex items-center gap-2">
            <span className="font-semibold">Refund / Balance:</span>
            <span className={result.refundOrBalance >= 0 ? "text-green-600" : "text-yellow-700"}>
              ${Math.abs(result.refundOrBalance).toLocaleString()}
            </span>
            <Badge variant={result.refundOrBalance >= 0 ? "success" : "warning"}>
              {result.refundOrBalance >= 0 ? "Refund" : "Balance Due"}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryField({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-lg font-medium">${value.toLocaleString()}</div>
    </div>
  );
}
```
- **Note:** This is a structure example; actual implementation may vary.

---

### 8. **Debug Log Example**

- When user clicks "Simulate":
  ```ts
  console.debug("[TaxSimulator] User triggered simulation", { simulationInput });
  try {
    const result = calculateTax(simulationInput, irsTables);
    console.debug("[TaxSimulator] Calculation result", { result });
    setResult(result);
  } catch (err) {
    console.error("[TaxSimulator] Calculation error", { err, simulationInput });
    // Show error alert in UI
  }
  ```

---

## Checklist

- [ ] Calculation engine is called with correct input and IRS tables.
- [ ] All debug logs are present for input, output, and errors.
- [ ] Summary UI uses shadcn/ui, Tailwind variable colors, and is responsive.
- [ ] Disclaimers and insights are always visible below the summary.
- [ ] Error handling is present for calculation failures and incomplete input.
- [ ] No indigo/blue colors unless specified.
- [ ] All code is modular and type-safe.

---

**Follow these steps to ensure a robust, beautiful, and debuggable tax summary experience for users.**  
If you need the actual calculation engine code or a full UI code sample, let me know!