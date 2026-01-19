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

# Task: Write Unit Test Examples for Tax Calculation Engine

## Scope

Implement clear, maintainable unit tests for the pure tax calculation engine in `lib/tax/engine.ts`.  
Tests must cover all key scenarios: single/joint filers, multiple W-2s, dependents, job changes, under/over-withholding, and edge cases.

## Implementation Guide

### 1. Test File Location & Naming

- All tests for the engine must be in:  
  `lib/tax/engine.test.ts`
- Use your project’s test runner (e.g., Vitest, Jest).  
  Example:  
  ```ts
  // lib/tax/engine.test.ts
  import { describe, it, expect } from 'vitest'
  import { calculateTax } from './engine'
  import { IRS_2023_TABLES } from './irs-tables'
  ```

### 2. Test Data Setup

- Use the types from `types/tax.types.ts` for all test inputs.
- Always use explicit, hardcoded values for test cases.
- For each test, log the input and output for debug traceability:
  ```ts
  console.debug('Test Input:', input)
  console.debug('Calculation Result:', result)
  ```

### 3. Test Case Coverage

#### a. Single Filer, One W-2, No Dependents

- Input: Single, one W-2, no dependents.
- Assert: Gross income, deduction, taxable income, estimated tax, refund/balance.
- Example:
  ```ts
  it('calculates single filer with one W-2, no dependents', () => {
    const input = {
      filingStatus: 'single',
      taxpayer: { firstName: 'Alice', lastName: 'Smith' },
      dependents: [],
      w2s: [
        { id: '1', owner: 'taxpayer', employerName: 'Acme', wages: 50000, federalWithholding: 6000 }
      ]
    }
    console.debug('Test Input:', input)
    const result = calculateTax(input, IRS_2023_TABLES)
    console.debug('Calculation Result:', result)
    expect(result.grossIncome).toBe(50000)
    expect(result.standardDeduction).toBe(13850) // 2023 single
    expect(result.taxableIncome).toBe(36150)
    expect(result.estimatedTax).toBeGreaterThan(0)
    expect(result.refundOrBalance).toBeTypeOf('number')
  })
  ```

#### b. Married Filing Jointly, Multiple W-2s, Dependents

- Input: Joint, two W-2s (taxpayer + spouse), two dependents.
- Assert: All fields, credits (if any), flags.
- Example:
  ```ts
  it('calculates joint filer with multiple W-2s and dependents', () => {
    const input = {
      filingStatus: 'married_joint',
      taxpayer: { firstName: 'Bob', lastName: 'Lee' },
      spouse: { firstName: 'Sue', lastName: 'Lee' },
      dependents: [
        { id: 'd1', firstName: 'Kid', lastName: 'Lee', relationship: 'child', age: 5 },
        { id: 'd2', firstName: 'Baby', lastName: 'Lee', relationship: 'child', age: 1 }
      ],
      w2s: [
        { id: '1', owner: 'taxpayer', employerName: 'Acme', wages: 40000, federalWithholding: 4000 },
        { id: '2', owner: 'spouse', employerName: 'Beta', wages: 35000, federalWithholding: 3500 }
      ]
    }
    console.debug('Test Input:', input)
    const result = calculateTax(input, IRS_2023_TABLES)
    console.debug('Calculation Result:', result)
    expect(result.grossIncome).toBe(75000)
    expect(result.standardDeduction).toBe(27700) // 2023 joint
    expect(result.taxableIncome).toBe(47300)
    expect(result.credits).toBeGreaterThanOrEqual(0)
    expect(Array.isArray(result.flags)).toBe(true)
  })
  ```

#### c. Multiple W-2s, Job Change Detected

- Input: Two W-2s for taxpayer, with non-overlapping dates.
- Assert: Flags include "Job change detected".
- Example:
  ```ts
  it('detects job change with multiple W-2s', () => {
    const input = {
      filingStatus: 'single',
      taxpayer: { firstName: 'Eve', lastName: 'Jones' },
      dependents: [],
      w2s: [
        { id: '1', owner: 'taxpayer', employerName: 'OldCo', wages: 20000, federalWithholding: 2000, startDate: '2023-01-01', endDate: '2023-06-30' },
        { id: '2', owner: 'taxpayer', employerName: 'NewCo', wages: 30000, federalWithholding: 3000, startDate: '2023-07-01', endDate: '2023-12-31' }
      ]
    }
    console.debug('Test Input:', input)
    const result = calculateTax(input, IRS_2023_TABLES)
    console.debug('Calculation Result:', result)
    expect(result.grossIncome).toBe(50000)
    expect(result.flags).toContain('Job change detected')
  })
  ```

#### d. Under-Withholding (Owes Tax)

- Input: Withholding much less than estimated tax.
- Assert: refundOrBalance is negative (balance due).
- Example:
  ```ts
  it('detects under-withholding (balance due)', () => {
    const input = {
      filingStatus: 'single',
      taxpayer: { firstName: 'Dan', lastName: 'Brown' },
      dependents: [],
      w2s: [
        { id: '1', owner: 'taxpayer', employerName: 'Acme', wages: 80000, federalWithholding: 2000 }
      ]
    }
    console.debug('Test Input:', input)
    const result = calculateTax(input, IRS_2023_TABLES)
    console.debug('Calculation Result:', result)
    expect(result.refundOrBalance).toBeLessThan(0)
    expect(result.flags).toContain('Under-withholding detected')
  })
  ```

#### e. Over-Withholding (Refund)

- Input: Withholding much more than estimated tax.
- Assert: refundOrBalance is positive (refund).
- Example:
  ```ts
  it('detects over-withholding (refund)', () => {
    const input = {
      filingStatus: 'single',
      taxpayer: { firstName: 'Sam', lastName: 'Green' },
      dependents: [],
      w2s: [
        { id: '1', owner: 'taxpayer', employerName: 'Acme', wages: 40000, federalWithholding: 10000 }
      ]
    }
    console.debug('Test Input:', input)
    const result = calculateTax(input, IRS_2023_TABLES)
    console.debug('Calculation Result:', result)
    expect(result.refundOrBalance).toBeGreaterThan(0)
    expect(result.flags).toContain('Over-withholding detected')
  })
  ```

#### f. Edge Cases

- Zero income, negative withholding, missing spouse on joint, etc.
- Always log input/output and assert correct error handling or safe defaults.

### 4. Debug Logging

- Every test must log both input and output using `console.debug`.
- If a test fails, the logs must make it clear what scenario failed.

### 5. Constraints

- Do NOT use any real user data.
- Do NOT test UI or database here—engine only.
- All test data must be self-contained in the test file.
- All test cases must be independent (no shared state).

### 6. Example Test File Structure

```ts
// lib/tax/engine.test.ts
import { describe, it, expect } from 'vitest'
import { calculateTax } from './engine'
import { IRS_2023_TABLES } from './irs-tables'

describe('Tax Calculation Engine', () => {
  it('calculates single filer with one W-2, no dependents', () => { /* ... */ })
  it('calculates joint filer with multiple W-2s and dependents', () => { /* ... */ })
  it('detects job change with multiple W-2s', () => { /* ... */ })
  it('detects under-withholding (balance due)', () => { /* ... */ })
  it('detects over-withholding (refund)', () => { /* ... */ })
  // Add more edge cases as needed
})
```

---

## Summary Table

| Scenario                        | Input Example                | Key Assertion                        | Debug Log Required |
|----------------------------------|------------------------------|--------------------------------------|--------------------|
| Single, 1 W-2, no dependents     | wages: 50k, withhold: 6k     | refundOrBalance ≈ 0                  | Yes                |
| Joint, 2 W-2s, 2 dependents      | wages: 40k+35k, 2 kids       | credits ≥ 0, flags[]                 | Yes                |
| Multiple W-2s, job change        | 2 W-2s, non-overlap dates    | flags includes "Job change detected" | Yes                |
| Under-withholding                | high income, low withhold    | refundOrBalance < 0                  | Yes                |
| Over-withholding                 | low income, high withhold    | refundOrBalance > 0                  | Yes                |
| Edge cases                       | zero/negative/missing fields | safe output or error thrown          | Yes                |

---

## Example: How to Add a New Test

1. Copy a test block.
2. Change the input to match the new scenario.
3. Add/adjust assertions for new logic/flags.
4. Always log input and output.

---

**Follow this guide to ensure all calculation logic is robust, traceable, and easy to debug.**  
If you add new features to the engine, always add corresponding test cases here.