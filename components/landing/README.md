# Landing Page Components

This directory contains all components for the high-conversion landing page (`/landing` route).

## 📁 Component Structure

### Core Components

1. **HeroSection.tsx**
   - Above-the-fold content
   - Primary value proposition
   - Main CTA buttons
   - Product mockup
   - Trust micro-copy

2. **TrustSignals.tsx**
   - Security badges
   - Educational disclaimers
   - Privacy messaging
   - User trust indicators

3. **ProblemSolution.tsx**
   - Pain points identification
   - Solution framing
   - Two-column comparison
   - Builds relevance & urgency

4. **HowItWorks.tsx**
   - 3-step process explanation
   - Visual workflow
   - Reduces cognitive load
   - Secondary CTA

5. **ProductPreview.tsx**
   - Feature showcase
   - Product capabilities
   - Interactive mockup
   - Smart flags examples

6. **Differentiation.tsx**
   - "Them vs Us" comparison
   - Competitive positioning
   - Differentiation from TurboTax/H&R Block
   - No lock-in messaging

7. **PricingSection.tsx**
   - Free vs Paid tiers
   - Feature comparison
   - CTA buttons
   - Money-back guarantee

8. **FAQSection.tsx**
   - Accordion-style Q&A
   - Objection handling
   - Final conversion barriers removal
   - Support contact

9. **FinalCTA.tsx**
   - Conversion-focused closing
   - Social proof stats
   - Final trust signals
   - Prominent CTA

10. **LandingFooter.tsx**
    - Legal disclaimers
    - Footer navigation
    - Contact information
    - Security messaging

---

## 🎨 Design System

### Colors Used
- **emerald-600/700**: Primary CTA, positive outcomes
- **slate-900/600/50**: Typography hierarchy
- **blue-50/600**: Informational elements
- **yellow-50/400/700**: Warnings, simulation badges
- **red-50/100/600**: Problem identification
- **purple-50/600**: Accent elements

### Typography Scale
- **Hero H1**: text-4xl sm:text-5xl lg:text-6xl
- **Section H2**: text-3xl sm:text-4xl
- **Card H3**: text-lg to text-xl
- **Body**: text-base, subheadlines text-lg to text-xl

### Component Patterns
- Cards: `rounded-xl` with `border` and hover states
- Buttons: `px-8 py-6` for primary CTAs
- Sections: `py-20 lg:py-28` for consistent spacing
- Icons: lucide-react at `h-5 w-5` or `h-6 w-6`

---

## 🧩 Component Dependencies

### External Dependencies
- `lucide-react`: All icons
- `@/components/ui/button`: Consistent button styling
- `@/components/ui/card`: Optional card components
- `next/link`: Navigation

### Internal Imports
- All components are self-contained
- No cross-dependencies between landing components
- Each can be edited independently

---

## 📝 Copy Guidelines

### Do's ✅
- Use specific numbers ("3 minutes", "$29", "W-2")
- Emphasize outcomes, not features
- Include disclaimers naturally
- Build trust progressively
- Use active voice
- Keep sentences short

### Don'ts ❌
- No guarantees about tax outcomes
- No fear-mongering or aggressive sales
- No jargon or tax-speak
- No hidden information
- No misleading comparisons
- No legal advice language

---

## 🔧 Customization Guide

### Updating Copy
Each component has its content in plain strings—easy to edit without breaking layout:

```tsx
const headline = "Your headline here";
const subheadline = "Your subheadline here";
```

### Adding Features
Add to the `features` array in `ProductPreview.tsx`:

```tsx
{
  icon: IconName,
  title: 'Feature Title',
  description: 'Feature description',
  highlight: 'Label text',
}
```

### Modifying Pricing
Update plans in `PricingSection.tsx`:

```tsx
const paidFeatures = [
  'Feature 1',
  'Feature 2',
  // Add more
];
```

### Adding FAQ Items
Expand the `faqs` array in `FAQSection.tsx`:

```tsx
{
  question: 'Your question?',
  answer: 'Your answer here.',
}
```

---

## 🧪 A/B Testing

### Testable Elements

1. **Headlines**: Change in `HeroSection.tsx`
2. **CTA Copy**: Update button text in any component
3. **Social Proof**: Modify stats in `FinalCTA.tsx`
4. **Pricing Display**: Reorder cards in `PricingSection.tsx`
5. **Section Order**: Rearrange imports in `/app/landing/page.tsx`

### Testing Tools Integration
Components use semantic class names for easy tracking:
- `data-section="hero"` (can be added)
- CTA buttons have clear hierarchy (primary/secondary)
- Each section has a unique ID for anchor links

---

## 🚀 Performance

### Optimization Features
- All components are client components (`'use client'`)
- No heavy images (use optimized mockups)
- Minimal JS overhead
- CSS-only animations where possible

### Loading Strategy
- Hero section loads first (critical)
- Below-the-fold sections load on scroll
- Icons from lucide-react (tree-shakeable)

---

## 📱 Mobile Responsiveness

### Breakpoints Used
- **sm**: 640px (small tablets)
- **md**: 768px (tablets)
- **lg**: 1024px (desktop)

### Mobile-Specific Features
- Comparison table (`Differentiation.tsx`) has mobile-optimized view
- CTAs become full-width on mobile
- Grid layouts collapse to single column
- Font sizes scale down appropriately

---

## 🔐 Security & Compliance

### Disclaimers Present
- Trust signals section: Educational tool notice
- Footer: Full legal disclaimer
- Pricing: Refund policy
- Product mockups: "SIMULATION ONLY" badges

### Privacy Messaging
- "Bank-level encryption" in trust signals
- "Never shared or sold" in footer
- Security icons throughout

---

## 🎯 Conversion Flow

```
Landing Page → Hero CTA → /tax-simulator
             ↓
         Scroll Down → Learn More → How It Works CTA → /tax-simulator
                     ↓
                 Still Reading → Pricing CTA → /tax-simulator
                               ↓
                           FAQ Read → Final CTA → /tax-simulator
```

Multiple conversion points reduce friction.

---

## 📊 Analytics Events

### Recommended Tracking
- Hero CTA click
- Secondary CTA click
- Scroll depth milestones (25%, 50%, 75%, 100%)
- Pricing card clicks
- FAQ accordion opens
- Final CTA click

### Implementation
Add tracking to buttons:

```tsx
<Button
  onClick={() => {
    // Your analytics call
    // e.g., gtag('event', 'cta_click', { location: 'hero' });
  }}
>
  Start Free Simulation
</Button>
```

---

## 🛠️ Maintenance

### Regular Updates
- **Pricing**: Update when plans change
- **Features**: Add new capabilities
- **FAQ**: Add based on support questions
- **Stats**: Update social proof numbers quarterly
- **Copy**: A/B test and iterate based on data

### Seasonal Changes
- Tax season (Jan-Apr): Emphasize urgency
- Off-season (May-Dec): Emphasize planning
- EOY (Nov-Dec): Promote year-end tax planning

---

## 📞 Support

For questions about landing page components:
1. Check `LANDING_PAGE_GUIDE.md` for copy guidelines
2. Review component comments for implementation details
3. Test changes in `/landing` route locally
4. Monitor analytics after updates

---

**Component Version**: 1.0
**Last Updated**: January 2026

