# 📸 Visual Flow Guide - Tax Simulator

## 🎯 User Journey Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         HOME PAGE                                │
│                                                                  │
│  [W-2 Tax Pre-Filing Simulator]                                 │
│   - Step-by-Step                                                │
│   - Estimate Tax                                                │
│   - Form 1040 Preview                                           │
│                                                                  │
│          [Start Tax Simulator] ──────────────────┐              │
└──────────────────────────────────────────────────┼──────────────┘
                                                    │
                                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                    TAX SIMULATOR PAGE                            │
│                                                                  │
│  ⚠️  DISCLAIMER: Simulation Only - Not Official Filing          │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Stepper: [●]━━━○━━━○━━━○                                 │ │
│  │          Step 1  2   3   4                                 │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                  │
│  [Current Step Content Here]                                    │
│                                                                  │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  [Back]                              [Continue/Calculate] │ │
│  └───────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

---

## 📋 Step 1: Filing Status & Personal Info

```
┌──────────────────────────────────────────────────────────────────┐
│  Basic Information                                               │
│  Let's start with your filing status and basic information      │
│                                                                  │
│  Filing Status                                                   │
│  ┌────────────────────────┐  ┌────────────────────────┐        │
│  │  👤 Single             │  │  👥 Married Filing     │        │
│  │  Filing as individual  │  │     Jointly            │        │
│  └────────────────────────┘  └────────────────────────┘        │
│       [Selected]                  [Not Selected]                │
│                                                                  │
│  Taxpayer Information                                            │
│  ┌──────────────────────┐  ┌──────────────────────┐           │
│  │ First Name          │  │ Last Name            │           │
│  │ [John             ] │  │ [Doe               ] │           │
│  └──────────────────────┘  └──────────────────────┘           │
│                                                                  │
│  ─── If Married Filing Jointly ───                              │
│  Spouse Information                                              │
│  ┌──────────────────────┐  ┌──────────────────────┐           │
│  │ First Name          │  │ Last Name            │           │
│  │ [Jane             ] │  │ [Doe               ] │           │
│  └──────────────────────┘  └──────────────────────┘           │
│                                                                  │
│  Dependents (Optional)              [+ Add Dependent]            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Dependent 1                                      [🗑️]    │   │
│  │ ┌────────┐ ┌────────┐ ┌──────────┐ ┌─────┐             │   │
│  │ │First   │ │Last    │ │Relation  │ │Age  │             │   │
│  │ │[Emily ]│ │[Doe   ]│ │[Daughter]│ │[10 ]│             │   │
│  │ └────────┘ └────────┘ └──────────┘ └─────┘             │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│                                    [Continue to Income]          │
└──────────────────────────────────────────────────────────────────┘
```

---

## 💵 Step 2: W-2 Income Information

```
┌──────────────────────────────────────────────────────────────────┐
│  W-2 Income Information                                          │
│  Add all W-2 forms from employers                                │
│                                                                  │
│  Taxpayer W-2 Forms                       [+ Add W-2]            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 💼 W-2 Form 1                                    [🗑️]    │   │
│  │                                                           │   │
│  │ Employer Name                                             │   │
│  │ ┌──────────────────────────────────────────────────┐     │   │
│  │ │ Acme Corporation                                 │     │   │
│  │ └──────────────────────────────────────────────────┘     │   │
│  │                                                           │   │
│  │ ┌────────────────────────┐  ┌────────────────────────┐  │   │
│  │ │ Wages (Box 1)          │  │ Federal Withholding   │  │   │
│  │ │ $ 75,000.00            │  │ $ 12,000.00           │  │   │
│  │ └────────────────────────┘  └────────────────────────┘  │   │
│  │                                                           │   │
│  │ 📅 Employment Dates (Optional)                            │   │
│  │ ┌────────────────────┐  ┌────────────────────┐          │   │
│  │ │ Start: 2024-01-01  │  │ End:              │          │   │
│  │ └────────────────────┘  └────────────────────┘          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ─── If Married Filing Jointly ───                              │
│  Spouse W-2 Forms                         [+ Add W-2]            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 💼 Spouse W-2 Form 1                             [🗑️]    │   │
│  │ ... [Similar structure] ...                               │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  [Back]                                [Continue to Review]      │
└──────────────────────────────────────────────────────────────────┘
```

---

## ✅ Step 3: Review & Calculate

```
┌──────────────────────────────────────────────────────────────────┐
│  Review Your Information                                         │
│  Please review all information before calculating                │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 👥 Personal Information                       [Edit]    │   │
│  │                                                           │   │
│  │ Filing Status:     Married Filing Jointly                 │   │
│  │ Taxpayer Name:     John Doe                               │   │
│  │ Spouse Name:       Jane Doe                               │   │
│  │                                                           │   │
│  │ Dependents (1):                                           │   │
│  │   • Emily Doe - Daughter, Age 10                          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 💼 W-2 Income                                 [Edit]    │   │
│  │                                                           │   │
│  │ Taxpayer W-2s (1)                                         │   │
│  │  ┌───────────────────────────────────────────────────┐   │   │
│  │  │ Acme Corporation                                  │   │   │
│  │  │ Wages: $75,000.00 | Withholding: $12,000.00     │   │   │
│  │  └───────────────────────────────────────────────────┘   │   │
│  │                                                           │   │
│  │ Spouse W-2s (1)                                           │   │
│  │  ┌───────────────────────────────────────────────────┐   │   │
│  │  │ Tech Innovations Inc.                             │   │   │
│  │  │ Wages: $65,000.00 | Withholding: $10,000.00     │   │   │
│  │  └───────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 💰 Income Summary                                         │   │
│  │                                                           │   │
│  │  ┌────────────────────┐  ┌────────────────────┐          │   │
│  │  │ Total Wages        │  │ Total Withholding  │          │   │
│  │  │  $140,000.00       │  │  $22,000.00        │          │   │
│  │  └────────────────────┘  └────────────────────┘          │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ⚠️  Ready to Calculate                                         │
│  Click below to generate your simulated Form 1040               │
│                                                                  │
│  [Back]                     [🧮 Calculate My Estimated Tax]     │
└──────────────────────────────────────────────────────────────────┘
```

---

## 🎉 Step 4: Results & Form 1040 Simulation

```
┌──────────────────────────────────────────────────────────────────┐
│  ✓ Your Tax Simulation is Ready!                                │
│  Below is your estimated 2024 federal tax calculation           │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  Estimated Result                         │   │
│  │                                                           │   │
│  │            ╔═══════════════════════════╗                  │   │
│  │            ║   ESTIMATED REFUND        ║                  │   │
│  │            ║      $3,476.00            ║                  │   │
│  │            ╚═══════════════════════════╝                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │ Gross Income │ │ Std Deduction│ │ Taxable Inc. │           │
│  │ $140,000.00  │ │  $29,200.00  │ │ $110,800.00  │           │
│  └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │ Tax Estimate │ │ Total Credits│ │ Withholding  │           │
│  │  $16,524.00  │ │   $2,000.00  │ │  $22,000.00  │           │
│  └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                  │
│  📌 Insights & Educational Notes                                │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 💡 Dual-Income Household                                  │   │
│  │    Both taxpayer and spouse have income. Ensure...        │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ ℹ️  Child Tax Credit Applied                              │   │
│  │    You have 1 qualifying child for $2,000 credit...       │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ ℹ️  Standard Deduction Used                               │   │
│  │    Using standard deduction of $29,200...                 │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  📄 Form 1040 Simulation            [Summary] [Full Form]       │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  ⚠️  ESTIMATED SIMULATION ONLY                            │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │                                                           │   │
│  │  U.S. Individual Income Tax Return - 2024 (SIMULATED)    │   │
│  │  Form 1040                                                │   │
│  │                                                           │   │
│  │  Filing Status: Married Filing Jointly                   │   │
│  │  Taxpayer: John Doe                                       │   │
│  │  Spouse: Jane Doe                                         │   │
│  │                                                           │   │
│  │  Line 1z - Total wages ..................... $140,000.00  │   │
│  │  Line 11 - Adjusted Gross Income .......... $140,000.00  │   │
│  │  Line 12 - Standard deduction ..............  $29,200.00  │   │
│  │  Line 15 - Taxable income ................. $110,800.00  │   │
│  │  Line 16 - Tax .............................  $16,524.00  │   │
│  │  Line 19 - Child tax credit ................   $2,000.00  │   │
│  │  Line 24 - TOTAL TAX .......................  $14,524.00  │   │
│  │  Line 25d - Federal withholding ............  $22,000.00  │   │
│  │  Line 34 - OVERPAID (REFUND) ...............   $7,476.00  │   │
│  │                                                           │   │
│  │  ⚠️  NOT AN OFFICIAL IRS DOCUMENT                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  [📋 Copy] [⬇️ Download Text] [📄 Download PDF Format]          │
│                                                                  │
│  ⚠️  Important Legal Disclaimer                                 │
│  This is an ESTIMATED SIMULATION for educational purposes...    │
│                                                                  │
│  [Back to Review]                      [🔄 Start New Simulation]│
└──────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Scheme

```
┌─────────────────────────────────────────────────────┐
│  Color Palette (H&R Block-inspired)                 │
├─────────────────────────────────────────────────────┤
│  Primary Green:     #00A862  ████████              │
│  Hover Green:       #008f54  ████████              │
│  Dark Green:        #004d29  ████████              │
│  Accent Green:      #00D97E  ████████              │
│  Warning Amber:     #F59E0B  ████████              │
│  Error Red:         #EF4444  ████████              │
│  Info Blue:         #3B82F6  ████████              │
│  Gray:              #6B7280  ████████              │
└─────────────────────────────────────────────────────┘
```

---

## 📱 Responsive Behavior

### Desktop (1024px+)
- Full width forms with side-by-side layout
- 4-column grid for breakdown cards
- Large, spacious inputs

### Tablet (768px - 1023px)
- 2-column grid for breakdown cards
- Stacked form sections
- Maintained readability

### Mobile (< 768px)
- Single column layout
- Full-width inputs
- Stacked cards
- Touch-friendly buttons (min 44px height)

---

## 🔄 State Transitions

```
Idle → Filling Step 1 → Step 1 Complete
                           ↓
                    Filling Step 2 → Step 2 Complete
                                       ↓
                                Reviewing → Calculating
                                              ↓
                                         Showing Results
                                              ↓
                                    ┌─────────┴─────────┐
                                    ↓                   ↓
                            Save to DB           Start New
                            (optional)           Simulation
```

---

## 💬 User Feedback Examples

### ✅ Success States
```
┌────────────────────────────────────────┐
│ ✓ Copied to clipboard!                 │
└────────────────────────────────────────┘

┌────────────────────────────────────────┐
│ ✓ Simulation saved successfully        │
└────────────────────────────────────────┘
```

### ⚠️ Warning States
```
┌────────────────────────────────────────┐
│ ⚠️ Potential Underwithholding           │
│ You may owe approximately $2,500        │
└────────────────────────────────────────┘
```

### ❌ Error States
```
┌────────────────────────────────────────┐
│ ❌ Please enter taxpayer first name     │
└────────────────────────────────────────┘
```

### ℹ️ Info States
```
┌────────────────────────────────────────┐
│ ℹ️ You can add multiple W-2s if you     │
│   changed jobs during the year          │
└────────────────────────────────────────┘
```

---

## 🎯 Interactive Elements

### Buttons
```
Primary Action:    [Continue to Income]     (Green background)
Secondary Action:  [Back]                   (Gray border)
Danger Action:     [🗑️]                     (Red text)
Icon Button:       [+ Add W-2]              (Green with icon)
```

### Form Inputs
```
Text Input:        ┌──────────────────┐
                   │ John             │  (Large, clear border)
                   └──────────────────┘

Currency Input:    ┌──────────────────┐
                   │ $ 75,000.00      │  ($ prefix, number format)
                   └──────────────────┘

Date Input:        ┌──────────────────┐
                   │ 📅 2024-01-01     │  (Date picker)
                   └──────────────────┘

Select Input:      ┌──────────────────┐
                   │ Daughter       ▼ │  (Dropdown)
                   └──────────────────┘
```

### Cards
```
┌─────────────────────────────────────┐
│ 💼 Card Title                [Edit] │
│                                      │
│ Card content goes here...            │
│                                      │
└─────────────────────────────────────┘
(White background, subtle shadow, rounded corners)
```

---

## 🎭 Animation & Transitions

- **Stepper progression**: Smooth circle fill and line animation
- **Button hover**: Subtle opacity change (0.9)
- **Card hover**: Slight lift effect (translateY(-2px))
- **Input focus**: Border color change + shadow glow
- **Page transitions**: Fade in new step content
- **Success feedback**: Brief green flash on save

---

## 📐 Layout Grid

```
┌────────────────────────────────────────────────────┐
│  Header (Full Width)                               │
│  ┌──────────────────────────────────────────────┐ │
│  │ Logo | Navigation | User Menu                │ │
│  └──────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────┤
│  Disclaimer (Full Width)                           │
├────────────────────────────────────────────────────┤
│  Stepper (Centered, Max Width 1024px)              │
├────────────────────────────────────────────────────┤
│  Content Area (Centered, Max Width 1280px)         │
│  ┌──────────────────────────────────────────────┐ │
│  │                                              │ │
│  │  [Current Step Content]                      │ │
│  │                                              │ │
│  └──────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────┤
│  Footer (Full Width)                               │
└────────────────────────────────────────────────────┘
```

---

This visual guide provides a comprehensive overview of the user interface and experience flow through the Tax Simulator application.

