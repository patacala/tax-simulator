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

# Task: Display Educational Insights & Flags After Simulation

## Goal

After a user runs a tax simulation, display a list of educational insights and flags (e.g., "Job change detected", "Possible missing credits", "Withholding mismatch") below the summary. These are **not** tax advice, but helpful, non-advisory, clearly-labeled messages.

---

## Implementation Guide

### 1. Insights Logic (lib/tax/insights.ts)

- **Create a pure function** that takes the simulation input and calculation result, and returns an array of insight objects.
- Each insight object should have:
  - `type`: 'info' | 'warning'
  - `message`: string (user-facing, safe language)
  - `icon`: Lucide icon name (for UI)
  - `debug`: string (for debug log, see below)

**Example:**
```typescript
// lib/tax/insights.ts
import { SimulationInput, TaxCalculationResult } from "@/types/tax.types";

export interface Insight {
  type: "info" | "warning";
  message: string;
  icon: string; // Lucide icon name, e.g. "Info", "AlertTriangle"
  debug: string; // For debug log
}

export function getInsights(
  input: SimulationInput,
  result: TaxCalculationResult
): Insight[] {
  const insights: Insight[] = [];

  // Example: Job change detected
  const jobChange = input.w2s.some(w2 => w2.startDate && w2.endDate);
  if (jobChange) {
    insights.push({
      type: "info",
      message: "Job change detected: You entered start/end dates for one or more W-2s.",
      icon: "Briefcase",
      debug: "Job change detected based on W-2 start/end dates."
    });
  }

  // Example: Withholding mismatch
  if (Math.abs(result.refundOrBalance) > 1000) {
    insights.push({
      type: "warning",
      message: "Large refund or balance: Your withholding may not match your estimated tax.",
      icon: "AlertTriangle",
      debug: `Refund/balance is ${result.refundOrBalance}, threshold is 1000.`
    });
  }

  // Example: Possible missing credits
  if (input.dependents.length > 0 && result.credits === 0) {
    insights.push({
      type: "info",
      message: "Dependents entered, but no credits detected. You may be eligible for credits.",
      icon: "UserPlus",
      debug: "Dependents present, credits calculated as 0."
    });
  }

  // Add more rules as needed

  return insights;
}
```

---

### 2. UI Component (components/tax-simulator/Insights.tsx)

- **Create a component** that receives the insights array and displays each as a shadcn/ui Alert or Badge.
- Use Lucide React icons.
- Use Tailwind palette classes:  
  - `bg-warning`/`text-warning-foreground` for warnings  
  - `bg-accent`/`text-accent-foreground` for info
- **Responsive:** Stack vertically on mobile, grid/row on desktop.
- **Debug log:** If `process.env.NODE_ENV === "development"`, render a collapsible debug log below the insights.

**Example:**
```tsx
// components/tax-simulator/Insights.tsx
"use client";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Info, AlertTriangle, Briefcase, UserPlus } from "lucide-react";
import { Insight } from "@/lib/tax/insights";
import { useState } from "react";

const iconMap = {
  Info,
  AlertTriangle,
  Briefcase,
  UserPlus,
};

export function Insights({ insights }: { insights: Insight[] }) {
  const [showDebug, setShowDebug] = useState(false);

  if (!insights.length) return null;

  return (
    <div className="mt-6 space-y-4">
      <h3 className="text-lg font-semibold">Educational Insights</h3>
      <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2">
        {insights.map((insight, i) => {
          const Icon = iconMap[insight.icon as keyof typeof iconMap] || Info;
          return (
            <Alert
              key={i}
              className={
                insight.type === "warning"
                  ? "bg-warning text-warning-foreground"
                  : "bg-accent text-accent-foreground"
              }
            >
              <Icon className="h-5 w-5 mr-2 inline" />
              <AlertTitle>{insight.type === "warning" ? "Warning" : "Info"}</AlertTitle>
              <AlertDescription>{insight.message}</AlertDescription>
            </Alert>
          );
        })}
      </div>
      {process.env.NODE_ENV === "development" && (
        <div className="mt-2">
          <button
            className="text-xs underline"
            onClick={() => setShowDebug((v) => !v)}
          >
            {showDebug ? "Hide" : "Show"} debug log
          </button>
          {showDebug && (
            <div className="mt-1 bg-muted p-2 rounded text-xs font-mono">
              {insights.map((insight, i) => (
                <div key={i}>
                  <span className="font-bold">[{i}]</span> {insight.debug}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

---

### 3. Integration (Tax Simulator Result Page)

- **After running the simulation**, call `getInsights(simulationInput, calculationResult)` and pass the result to `<Insights />`.
- Place `<Insights />` **below** the summary card, above the 1040 output.
- Always render, even if empty (show nothing if no insights).

**Example Integration:**
```tsx
import { getInsights } from "@/lib/tax/insights";
import { Insights } from "@/components/tax-simulator/Insights";

// ... inside your result page/component:
const insights = getInsights(simulationInput, calculationResult);

return (
  <>
    <TaxSummary result={calculationResult} />
    <Insights insights={insights} />
    <Form1040Simulated result={calculationResult} />
  </>
);
```

---

### 4. Constraints & Guidelines

- **Never** use language that implies advice or official filing.
- All insight messages must be factual, educational, and non-advisory.
- Always use shadcn/ui components and Tailwind palette classes.
- Use Lucide React icons only.
- Debug log must be present in development, hidden in production.
- Insights logic must be pure and testable (no side effects).
- UI must be responsive and visually attractive.

---

### 5. Example Insights

| Type    | Message                                                                 | Icon         | When Triggered                                 |
|---------|-------------------------------------------------------------------------|--------------|-----------------------------------------------|
| info    | Job change detected: You entered start/end dates for one or more W-2s.  | Briefcase    | Any W-2 has start/end date                    |
| warning | Large refund or balance: Your withholding may not match your estimated tax. | AlertTriangle | Refund/balance > $1,000                       |
| info    | Dependents entered, but no credits detected. You may be eligible for credits. | UserPlus     | Dependents > 0, credits = 0                   |

---

### 6. Debug Logging

- Each insight includes a `debug` string with the exact rule/condition that triggered it.
- In development, show a collapsible debug log for all insights, for developer troubleshooting.

---

## Summary Table

| Step | File/Module                        | Purpose                                  | Key Constraints                        |
|------|------------------------------------|------------------------------------------|----------------------------------------|
| 1    | lib/tax/insights.ts                | Pure logic for generating insights/flags | No side effects, safe language         |
| 2    | components/tax-simulator/Insights.tsx | UI for displaying insights               | shadcn/ui, Lucide, Tailwind palette    |
| 3    | app/app/tax-simulator/[result page] | Integrate insights below summary         | Always render, debug log in dev only   |

---

## Example Debug Log Output (Development Only)

```
[0] Job change detected based on W-2 start/end dates.
[1] Refund/balance is 1200, threshold is 1000.
[2] Dependents present, credits calculated as 0.
```

---

## What to Hand Off

- [ ] `lib/tax/insights.ts` with pure insight logic and debug strings.
- [ ] `components/tax-simulator/Insights.tsx` with shadcn/ui, Lucide, palette, responsive, debug log.
- [ ] Integration in result page, always below summary.
- [ ] All insight messages reviewed for safe, non-advisory language.

---

**This will ensure users always see clear, educational, and visually attractive insights after simulation, and developers can easily debug and extend the logic.**