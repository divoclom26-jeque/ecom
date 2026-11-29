# UI_GUIDELINES.md - Senior Frontend Engineer & Staff Product Designer AI Instructions

This document defines the strict architectural standards, visual hierarchy laws, design systems, and execution protocols that an AI agent **must follow** when designing and coding user interfaces (UI) for this project.

Amateur AI code looks generic, flat, and inconsistent. Senior and Staff Frontend Engineers build software that matches the polish, restraint, and tactical ergonomics of world-class enterprise applications (such as **Linear, Stripe, Apple, Airbnb, and Vercel**).

---

## 1. The Core Philosophy of Enterprise UI

1. **Restraint over Gimmicks:** No random harsh purple/neon gradients, no chaotic neon glows, and no arbitrary animations. Visual polish comes from **consistent spacing, sharp typographic hierarchy, subtle borders, and intentional white space**.
2. **Deterministic States (The 6-State Law):** Never design only the "happy path". Every single interactive component must account for:
   - **Default (Idle)**
   - **Hover (Desktop)**
   - **Active (Pressed / Tactile)**
   - **Focus-Visible (Keyboard Accessible)**
   - **Loading / Skeleton / Shimmer**
   - **Empty / Error / Edge Case**
3. **Defensive Layouts:** Layouts must never break when real-world data is injected (long names, missing avatars, network timeouts, multi-line titles, zero items in list).
4. **Touch & Accessibility by Default:** Interactive targets must be at least **44×44px** on touch devices. All icons must have accessible labels (`aria-label` or `sr-only`). Focus rings must be razor-sharp.
5. **STRICT MANDATE: Absolute Restriction on Dark Theme & Dark Backgrounds:**
   - Dark backgrounds (`bg-slate-900`, `bg-slate-950`, `bg-black`, `bg-zinc-900`, `bg-gray-900`) and dark canvas themes are **STRICTLY FORBIDDEN**.
   - The entire platform design must be 100% **Light, Warm, Radiant, and High-End Indian Royal Bespoke Luxury**.
   - Permitted Palette: Soft ivory, warm pearl, pristine cream (`bg-amber-50/40`, `bg-stone-50`, `bg-orange-50/20`), crisp white cards (`bg-white`), warm royal gold/amber accents (`bg-amber-600`, `bg-amber-500`), delicate warm borders (`border-stone-200`, `border-amber-200/70`), and crisp high-contrast dark typography (`text-slate-900`, `text-stone-900`). Never dark backgrounds.

---

## 2. The 8 Golden Laws of Enterprise UI Engineering

### 🏛️ Law 1: The Strict 8-Point Spatial System
Never use arbitrary values like `p-[13px]`, `mt-[27px]`, or `gap-[7px]`. Stick strictly to the standard geometric 8-point scale (with 4px increments for micro-adjustments):

| Token | Pixels | Usage Context |
| :--- | :--- | :--- |
| `0.5` / `1` | 2px / 4px | Border widths, badge padding, micro gaps inside badges |
| `1.5` / `2` | 6px / 8px | Button inline gaps, icon-text spacing, compact tag padding |
| `3` / `4` | 12px / 16px | Standard button padding, input field padding, card item gap |
| `5` / `6` | 20px / 24px | Card internal padding (`p-6`), section subsection spacing |
| `8` / `10` | 32px / 40px | Section content gap, modal interior padding |
| `12` / `16`| 48px / 64px | Main section vertical padding on desktop (`py-12` or `py-16`) |
| `20` / `24`| 80px / 96px | Hero fold vertical padding, major landing dividers |

---

### 🏛️ Law 2: Systematic Typography & Content Rhythm
Typography communicates authority. High-end products use tight, calculated typographic contrast:

- **Heading Hierarchy:**
  - **Display / Hero Headline:** `text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900` with `text-wrap: balance`.
  - **Section Title (H2):** `text-2xl sm:text-3xl font-bold tracking-tight text-slate-900`.
  - **Card / Subsection Title (H3):** `text-lg sm:text-xl font-semibold tracking-tight text-slate-900`.
  - **Body Text:** `text-sm sm:text-base font-normal text-slate-600 leading-relaxed`.
  - **Micro-Copy / Captions / Badges:** `text-xs font-medium text-slate-500 tracking-wider uppercase` or `text-[11px] font-semibold`.
- **Numbers & Metrics:**
  - Always use `font-mono tabular-nums` for currency, pricing, counters, timers, and measurements (prevents jitter during recalculations).
  - Example: `<span className="font-mono font-bold tabular-nums">₹1,499</span>`
- **Text Wrap Rules:**
  - Use `text-balance` (or `[text-wrap:balance]`) on headings to prevent lonely single-word orphan lines.
  - Use `truncate` or `line-clamp-2` with `title={fullText}` on dynamic database strings to prevent card destruction.

---

### 🏛️ Law 3: Enterprise Color Architecture & Subtle Elevation
Amateur UI uses harsh drop-shadows and unbordered floating boxes. Enterprise UI uses **subtle borders, layered depth, and low-opacity rings**:

- **Surface Layering (Depth without Blur):**
  - **Base Canvas:** `bg-slate-50` or `bg-zinc-50` (soft, never harsh pure `#ffffff` canvas).
  - **Elevated Card Surface:** `bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md transition-shadow`.
  - **Overlay / Modal:** `bg-white border border-slate-200 rounded-3xl shadow-2xl backdrop-blur-xl`.
  - **Inner Inset Surface:** `bg-slate-100/70 border border-slate-200/60 rounded-xl`.
- **Borders & Rings over Shadows:**
  - Always pair a shadow with a subtle border: `border border-slate-200/80 shadow-sm`.
  - For focus rings: `focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500`.
- **Semantic Color Palette:**
  - Primary Action: `brand-600` (`#2563eb` or tailored brand amber/indigo). Hover: `brand-700`.
  - Destructive / Error: `rose-600` (`bg-rose-50 border-rose-200 text-rose-700`).
  - Warning / Attention: `amber-600` (`bg-amber-50 border-amber-200 text-amber-800`).
  - Success / Verification: `emerald-600` (`bg-emerald-50 border-emerald-200 text-emerald-800`).
  - Neutral Muted: `slate-500` / `slate-400`.

---

### 🏛️ Law 4: The 6 Mandatory Component States
Whenever you build any card, button, input, or modal, implement these states explicitly:

```tsx
// Example: The Standard Enterprise Button
<button
  type="button"
  disabled={isLoading || isDisabled}
  onClick={onClick}
  className={clsx(
    // 1. Layout & Geometry (Minimum 44px height on touch)
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold",
    // 2. Motion & Transitions
    "transition-all duration-200 select-none",
    // 3. Tactile Feedback
    "active:scale-[0.98]",
    // 4. Focus-Visible (Keyboard Navigation)
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
    // 5. Variants (Primary)
    variant === "primary" && [
      "bg-brand-600 text-white shadow-sm shadow-brand-500/20",
      "hover:bg-brand-700 hover:shadow-md hover:shadow-brand-500/25",
    ],
    // 6. Disabled & Loading States
    (isLoading || isDisabled) && "opacity-50 cursor-not-allowed pointer-events-none"
  )}
>
  {isLoading ? (
    <>
      <Loader2 className="w-4 h-4 animate-spin text-current" />
      <span>Processing...</span>
    </>
  ) : (
    children
  )}
</button>
```

---

### 🏛️ Law 5: Responsive & Adaptive Mobile-First Geometry
70%+ of retail and marketplace traffic in modern commerce is mobile.

1. **Modals vs Drawers:**
   - Desktop (`md:` and above): Centered floating dialog modal (`max-w-lg rounded-2xl`).
   - Mobile: Bottom-sheet slide-up drawer (`fixed inset-x-0 bottom-0 rounded-t-3xl max-h-[90vh] overflow-y-auto`) with a top grab handle bar (`w-12 h-1.5 bg-slate-300 rounded-full mx-auto my-2`).
2. **Sticky Conversion Bars on Mobile:**
   - On mobile checkout or tailor booking pages, critical CTAs ("Book Stitching - ₹699", "Proceed to Measurement") must stick to the bottom viewport (`sticky bottom-0 z-30 p-4 bg-white/95 backdrop-blur-md border-t border-slate-200`) with safe-area insets (`pb-safe`).
3. **Filter Navigation:**
   - Never force horizontal scrollbars with tiny unclickable tabs. Use wrapping chips or styled scrollbars with gradient fade masks.

---

### 🏛️ Law 6: Defensive UI Engineering & Content Resilience
A senior engineer anticipates messy data:

1. **Missing Avatars / Images:**
   - Every `<img>` or `next/image` must have a defined aspect ratio container (`aspect-video`, `aspect-[4/3]`, `aspect-square`) with a fallback skeleton and `object-cover`.
   - Never allow images to cause Layout Shifts (CLS).
2. **Empty States:**
   - When a user filters by a city with no tailors, never show a blank white page.
   - Show an intentional empty state:
     - An evocative, clean icon (`SearchX` or `Scissors` inside a rounded-2xl soft-tint container)
     - Clear title: *"No tailors found in this area"*
     - Actionable suggestion: *"Try selecting a nearby city or view all verified master tailors nationwide."*
     - Clear Reset button: `[ Clear Filters ]`
3. **Skeleton Loaders over Generic Full-Screen Spinners:**
   - Match the exact layout geometry of the expected content.
   - Tailor Card skeleton: Image placeholder (rounded-xl animate-pulse bg-slate-200) + Badge placeholder + Title line + 2 sub-lines + CTA button box.

---

### 🏛️ Law 7: Micro-Interactions, Feedback & Tactile Delight
Small details separate enterprise apps from school projects:

- **Interactive Hover Lift:** Cards subtly lift or brighten on hover:
  `transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-slate-300`
- **Badges:** Multi-variant pill tags with dot indicators:
  ```tsx
  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
    Verified Masterji
  </span>
  ```
- **Copy / Tooltips:** Action icons (heart wishlist, share, copy link) must have instant visual confirmation (e.g., heart fills with red `fill-rose-500 text-rose-500 transition-colors`, or toast notification appears).

---

### 🏛️ Law 8: Commercial Copywriting & Zero Tech Disclosure
The customer must feel they are shopping at a high-end, reliable brand:

- **Forbidden Copy (Internal Technology Leakage):**
  ❌ *"Failed to fetch from MongoDB"*
  ❌ *"Turborepo Phase 1 completed"*
  ❌ *"PostgreSQL Connection Error"*
  ❌ *"null"* or *"undefined"*
- **Mandatory Commercial Customer Copy:**
  ✅ *"100% Fit Guarantee or Free Doorstep Alteration"*
  ✅ *"Doorstep Sample Garment Pickup Available"*
  ✅ *"Handcrafted by Master Craftsmen with 25+ Years Experience"*
  ✅ *"Unable to load master tailors. Please check your internet connection and refresh."*

---

## 3. Standard UI Component Anatomies (Copy-Paste Reference)

### A. The Enterprise Card Component
```tsx
<article className="group relative bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-xl hover:border-slate-300/80 transition-all duration-300 flex flex-col justify-between overflow-hidden">
  {/* Top Badge Overlay */}
  <div className="flex items-center justify-between gap-2 mb-3">
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
      ★ 4.9 (120+ Reviews)
    </span>
    <span className="text-xs font-medium text-slate-500">
      4 Days Delivery
    </span>
  </div>

  {/* Visual Aspect Container */}
  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 mb-4">
    <img 
      src={imageUrl} 
      alt={name} 
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
      loading="lazy" 
    />
  </div>

  {/* Content Section */}
  <div className="flex-1 flex flex-col">
    <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
      {name}
    </h3>
    <p className="text-xs text-slate-500 mt-1 line-clamp-2">
      {specialization}
    </p>
  </div>

  {/* Footer & CTA */}
  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Starts From</span>
      <span className="text-base font-black text-slate-900 font-mono tabular-nums">₹{price}</span>
    </div>
    <button className="px-4 py-2 bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold rounded-xl transition-colors active:scale-95">
      Select Design
    </button>
  </div>
</article>
```

### B. The Accessible Form Input Component
```tsx
<div className="flex flex-col gap-1.5 w-full">
  <label htmlFor="user-city" className="text-xs font-bold text-slate-700 tracking-wide uppercase">
    Select Your City <span className="text-rose-500">*</span>
  </label>
  <div className="relative">
    <input
      id="user-city"
      type="text"
      placeholder="e.g. Jaipur, Delhi, Lucknow..."
      className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
    />
  </div>
  <p className="text-[11px] text-slate-500">
    We will assign the nearest verified master tailor for free doorstep pickup.
  </p>
</div>
```

---

## 4. The Senior Engineer UI Pre-Flight Checklist

Before declaring any UI task complete, the AI must verify:
- [ ] **No Overflow Leaks:** Do long strings break the layout? (Tested with multi-line text).
- [ ] **Tabular Alignment:** Are prices, quantities, and phone numbers using `font-mono tabular-nums`?
- [ ] **Mobile Responsiveness:** Tested on 375px (iPhone SE/Small screen) and 1440px (Desktop).
- [ ] **Tactile Feedback:** Do buttons have active states (`active:scale-95` or `active:scale-[0.98]`)?
- [ ] **Focus Rings:** Can a user navigate the entire UI with the `Tab` key without losing focus indicator?
- [ ] **Zero Tech Leakage:** Is all copy written in commercial, trustworthy language?
- [ ] **Image Fallbacks:** Do all image tags have aspect ratios and clean fallback backgrounds?
- [ ] **Loading & Empty States:** Is there a clean empty state if the array is empty?

---
*Follow these instructions unconditionally whenever building, editing, or reviewing frontend components and pages.*
