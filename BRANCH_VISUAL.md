# Branch Comparison Visualization

## Branch Timeline

```
         Initial Commit (Oct 6)
                 |
                 v
         [3341292] switched to correct branch before re-cloning
                 |
         +-------+-------+
         |               |
         v               v
    main branch    improvements-for-portfolio
         |               |
         |               v
         |          [36d5e1e] "small color change"
         |          Oct 12, 10:00:16
         |          (Initial project setup)
         |               |
         v               |
    [3a3f0a7]            |
    "Update README.md"   |
    Oct 12, 12:59:18     |
         |               |
         v               v
    ┌────────────┐  ┌────────────┐
    │    main    │  │improvements│
    │            │  │for-portfolio│
    └────────────┘  └────────────┘
```

## File State Comparison

### README.md
```
main:                           improvements-for-portfolio:
├─ # FED2_css-frameworks       ├─ # FED2_css-frameworks
├─ # Fake Social Media         ├─ CSS frameworks CA for Noroff
├─ Project description         └─ (2 lines total)
├─ Features
├─ Tech Stack
├─ Getting Started
├─ Project Structure
└─ License
   (50 lines total)
```

### src/components/layout/SkinnyFooter.ts
```
main:                           improvements-for-portfolio:
├─ Basic footer placeholder     ├─ NavLinks interfaces
├─ "footer" text                ├─ Navigation data structure
└─ (25 lines)                   ├─ Logo component
                                ├─ Dynamic nav links
                                ├─ Enhanced styling
                                └─ (95 lines)
```

### src/pages/SkinnyHome.ts
```
main:                           improvements-for-portfolio:
├─ text-slate-900 (dark gray)   ├─ text-tea_green-400 (green)
└─ "Home" heading               └─ "Home" heading
```

## Change Flow Diagram

```
                    ┌──────────────────────────────────┐
                    │  improvements-for-portfolio      │
                    │  (Oct 12, 10:00)                 │
                    └──────────────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    v             v             v
            ┌──────────┐  ┌──────────┐  ┌──────────┐
            │ README   │  │ Footer   │  │  Home    │
            │ Minimal  │  │ Enhanced │  │  Color   │
            │ (2 lines)│  │ (+60 ln) │  │ Changed  │
            └──────────┘  └──────────┘  └──────────┘


                    ┌──────────────────────────────────┐
                    │         main branch              │
                    │      (Oct 12, 12:59)             │
                    └──────────────────────────────────┘
                                  │
                                  v
                           ┌──────────┐
                           │ README   │
                           │ Enhanced │
                           │ (+48 ln) │
                           └──────────┘
```

## Merge Strategy Visualization

```
                         IDEAL STATE
                              │
              ┌───────────────┴───────────────┐
              │                               │
              v                               v
      ┌──────────────┐              ┌──────────────┐
      │  From main   │              │    From      │
      │              │              │improvements- │
      │ README.md    │              │for-portfolio │
      │ (50 lines)   │              │              │
      │              │              │ Footer.ts    │
      │ Professional │              │ (Enhanced)   │
      │ docs         │              │              │
      └──────────────┘              │ Home.ts      │
                                    │ (Color)      │
                                    └──────────────┘
                                           │
                                           v
                          ┌─────────────────────────────┐
                          │  PORTFOLIO-READY PROJECT    │
                          │                             │
                          │ ✓ Professional docs         │
                          │ ✓ Enhanced UI               │
                          │ ✓ Consistent design         │
                          └─────────────────────────────┘
```

## File Change Heatmap

```
File                                Lines Changed
─────────────────────────────────────────────────────────
README.md                          ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ -48
src/components/layout/SkinnyFooter.ts  ▓▓▓▓▓▓▓▓▓▓ +60
src/pages/SkinnyHome.ts            ▓ ±0 (substitution)
─────────────────────────────────────────────────────────
```

## Branch Focus Areas

```
┌─────────────────────┐          ┌─────────────────────┐
│       main          │          │  improvements-for-  │
│                     │          │     portfolio       │
│  Focus: 📚 DOCS     │          │   Focus: 🎨 UI      │
│                     │          │                     │
│  ✓ Comprehensive    │          │  ✓ Enhanced footer  │
│    README           │          │  ✓ Navigation       │
│  ✓ Project desc     │          │  ✓ Logo branding    │
│  ✓ Setup guide      │          │  ✓ Color scheme     │
│  ✓ Tech stack       │          │  ✓ UX improvements  │
│  ✓ License info     │          │                     │
└─────────────────────┘          └─────────────────────┘
```

## Statistics Overview

```
                   COMPARISON METRICS
    ┌───────────────────────────────────────────┐
    │                                           │
    │  Files Modified:           3              │
    │  Insertions:            +68 lines         │
    │  Deletions:             -56 lines         │
    │  Net Change:            +12 lines         │
    │                                           │
    │  main commits:           1 (after fork)   │
    │  improvements commits:   1 (total shown)  │
    │                                           │
    └───────────────────────────────────────────┘
```

---

For detailed text analysis, see:
- [BRANCH_COMPARISON.md](./BRANCH_COMPARISON.md) - Full detailed comparison
- [COMPARISON_SUMMARY.md](./COMPARISON_SUMMARY.md) - Quick summary
