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

# Task: Develop Form-1040 Simulation Output with Copy and PDF Export

## Scope

Implement a **Form-1040 simulation output** page/component that:
- Displays a structured, readable summary of the simulated 1040 fields based on the calculation result.
- Clearly marks the output as "SIMULATED" and includes required disclaimers.
- Allows the user to **copy** the output as plain text.
- Allows the user to **export** the output as a PDF (with watermark).
- Uses shadcn/ui components, Tailwind palette, and Lucide icons.
- Is fully responsive and visually attractive.

---

## Implementation Guide

### 1. File/Component Structure

- **Component:** `components/tax-simulator/Form1040Simulated.tsx`
- **PDF Export Helper:** `components/tax-simulator/Form1040PDF.tsx`
- **Button/Alert:** Use shadcn/ui from `@/components/ui`
- **Icons:** Use Lucide React

---

### 2. Data & Props

- **Input:**  
  - `TaxCalculationResult` (from calculation engine)
  - `SimulationInput` (taxpayer, spouse, dependents, W-2s)
- **Output:**  
  - Structured 1040-like summary (not a real form, but field-aligned)
  - Copyable text version
  - PDF export

---

### 3. UI Layout & Styling

- **Wrapper:**  
  - Use a Card or Paper component with `bg-background` and `text-foreground`
  - Add a CSS overlay for "SIMULATED" watermark (see below)
- **Header:**  
  - Title: "Simulated Form 1040"
  - Lucide "FileText" icon
  - Prominent disclaimer (use `Disclaimers.tsx`)
- **Fields:**  
  - Use a Table or vertical field layout
  - Each field: label (e.g., "Wages, salaries, tips"), value (from result)
  - Group fields as on 1040 (Income, Deductions, Tax, Payments, Refund/Balance)
- **Actions:**  
  - "Copy as Text" button (shadcn/ui Button, Lucide "Copy" icon)
  - "Export as PDF" button (shadcn/ui Button, Lucide "Download" icon)
- **Responsiveness:**  
  - Stack fields on mobile, table/grid on desktop
- **Colors:**  
  - Use Tailwind palette: `bg-card`, `text-primary`, `border-muted`, etc.
  - Watermark: semi-transparent, large, `text-muted-foreground`

---

### 4. Watermark Implementation

- Add a `div` absolutely positioned over the Card/Table with:
  - `pointer-events-none`
  - `text-6xl md:text-8xl`
  - `opacity-10`
  - `font-bold uppercase`
  - `text-muted-foreground`
  - Content: "SIMULATED"

---

### 5. Copy as Text Feature

- Generate a plain text version of the 1040 summary (field: value per line)
- On "Copy" button click:
  - Use `navigator.clipboard.writeText()`
  - Show a shadcn/ui toast or alert: "Copied to clipboard"
- Add debug log:  
  - Log "Form1040Simulated: Copy to clipboard success" or error

---

### 6. PDF Export Feature

- Use `@react-pdf/renderer` (install if not present)
- Create `Form1040PDF.tsx` for PDF layout (reuse same data)
- On "Export as PDF" button click:
  - Render PDF in memory, trigger download (see react-pdf docs)
  - Add watermark in PDF (large, light "SIMULATED" text diagonally)
- Add debug log:  
  - Log "Form1040Simulated: PDF export started" and "PDF export success" or error

---

### 7. Disclaimers

- Always render `Disclaimers.tsx` at top and/or bottom of the output
- Use shadcn/ui Alert with warning icon and `bg-warning/10` or similar
- Text:  
  - "This is a simulated, estimated Form 1040 for educational and pre-filing purposes only. Not for official filing."

---

### 8. Debug Logging

- At every user action (copy, export), log to `console.debug` with clear context
- On error, log to `console.error` with error details

---

### 9. Accessibility

- All buttons must have `aria-label`
- Table/fields must have clear labels
- Watermark must not interfere with screen readers (use `aria-hidden`)

---

### 10. Example Field Mapping

| 1040 Field Label                | Data Source (TaxCalculationResult/SimulationInput) |
|---------------------------------|----------------------------------------------------|
| 1. Wages, salaries, tips        | Sum of all W-2 wages                              |
| 2. Taxable interest             | (Leave blank or 0, unless supported)              |
| 7. Adjusted gross income        | grossIncome                                       |
| 9. Standard deduction           | standardDeduction                                 |
| 11. Taxable income              | taxableIncome                                     |
| 16. Total tax                   | estimatedTax                                      |
| 25. Federal income tax withheld | totalWithholding                                  |
| 33. Total payments              | totalWithholding + credits                        |
| 34. Refund                      | refundOrBalance (if positive)                     |
| 37. Amount you owe              | refundOrBalance (if negative)                     |

---

### 11. Example: Component Structure

```tsx
// components/tax-simulator/Form1040Simulated.tsx

import { Card, Button, Table, Alert } from "@/components/ui"
import { FileText, Copy, Download } from "lucide-react"
import Disclaimers from "./Disclaimers"
import { TaxCalculationResult, SimulationInput } from "@/types/tax.types"
import { useState } from "react"
import Form1040PDF from "./Form1040PDF"

export default function Form1040Simulated({ result, simulation }: {
  result: TaxCalculationResult,
  simulation: SimulationInput
}) {
  // ...state for copy, pdf, etc.

  // ...generate text version

  // ...handlers for copy, pdf

  return (
    <Card className="relative bg-card text-foreground p-6 md:p-10 shadow-lg">
      {/* Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="text-6xl md:text-8xl font-bold uppercase opacity-10 text-muted-foreground">
          SIMULATED
        </span>
      </div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-8 h-8 text-primary" />
        <h2 className="text-2xl font-semibold">Simulated Form 1040</h2>
      </div>
      {/* Disclaimer */}
      <Disclaimers />
      {/* Table of fields */}
      <Table className="mb-6">
        {/* ...rows for each field */}
      </Table>
      {/* Actions */}
      <div className="flex gap-4">
        <Button aria-label="Copy as text" onClick={handleCopy}>
          <Copy className="mr-2" /> Copy as Text
        </Button>
        <Button aria-label="Export as PDF" onClick={handlePDF}>
          <Download className="mr-2" /> Export as PDF
        </Button>
      </div>
      {/* Debug log example */}
      {/* ... */}
    </Card>
  )
}
```

---

### 12. PDF Export Example

- In `Form1040PDF.tsx`, use `@react-pdf/renderer` to create a PDF layout.
- Add a large, light "SIMULATED" text diagonally as watermark.
- Trigger download using `PDFDownloadLink` or programmatically.

---

### 13. Error Handling

- If copy or PDF export fails, show a shadcn/ui Alert with error message.
- Log error details to `console.error` with context.

---

### 14. Responsiveness

- On mobile: stack fields vertically, buttons full-width.
- On desktop: use table/grid, buttons inline.

---

### 15. Constraints

- **Do not** use any blue/indigo colors unless specified.
- **Do not** use fetch or network requests in this component.
- **Do not** use dynamic imports.
- **Do not** use any language that implies official filing.

---

## Summary Table

| Step | Description                                 | Key Constraints/Guidelines                |
|------|---------------------------------------------|-------------------------------------------|
| 1    | Create Form1040Simulated.tsx                | Use shadcn/ui, Tailwind palette           |
| 2    | Render 1040 fields in table/layout          | Map fields as per mapping table           |
| 3    | Add "SIMULATED" watermark                   | Use absolute div, aria-hidden             |
| 4    | Add Copy as Text button                     | Use clipboard API, show toast/alert       |
| 5    | Add Export as PDF button                    | Use react-pdf, add watermark              |
| 6    | Always show disclaimers                     | Use Disclaimers.tsx, warning styling      |
| 7    | Add debug logs for all actions              | Use console.debug/error                   |
| 8    | Ensure accessibility                        | aria-labels, readable labels              |
| 9    | Make responsive                             | Stack on mobile, table on desktop         |
| 10   | No blue/indigo, no fetch, no dynamic import | Follow all palette and code constraints   |

---

## Example Debug Log Statements

- On copy:  
  `console.debug("Form1040Simulated: Copy to clipboard success")`
- On copy error:  
  `console.error("Form1040Simulated: Copy to clipboard failed", error)`
- On PDF export start:  
  `console.debug("Form1040Simulated: PDF export started")`
- On PDF export success:  
  `console.debug("Form1040Simulated: PDF export success")`
- On PDF export error:  
  `console.error("Form1040Simulated: PDF export failed", error)`

---

## Final Notes

- All output must be clearly marked as simulated and for educational use only.
- All user actions must be logged for debugging.
- UI must be beautiful, accessible, and responsive.
- No ambiguous field mapping—use the mapping table above.
- No network requests or dynamic imports in this feature.

---

**Follow these steps to implement the Form-1040 simulation output with copy and PDF export. If you need code for any part, request the specific file or function.**