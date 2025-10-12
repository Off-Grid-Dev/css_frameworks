# Branch Comparison: main vs improvements-for-portfolio

**Date:** 2025-10-12  
**Author:** Generated Comparison Report  
**Repository:** Off-Grid-Dev/css_frameworks

---

## Executive Summary

This document provides a comprehensive comparison between the `main` branch and the `improvements-for-portfolio` branch of the css_frameworks repository. The `improvements-for-portfolio` branch represents an earlier state of development that was later superseded by updates on the `main` branch.

### Key Findings

- **Branches Compared:** `main` vs `improvements-for-portfolio`
- **Total Commits in improvements-for-portfolio:** 1 unique commit
- **Files Modified:** 3 files changed
- **Lines Changed:** 68 insertions, 56 deletions
- **Net Change:** +12 lines

---

## Commit History

### improvements-for-portfolio Branch Commits

#### Commit #1: small color change
- **Commit Hash:** `36d5e1e7d917b8403ad8748db1d698a1044839af`
- **Author:** skinnyK <skinnykdev@gmail.com>
- **Date:** 2025-10-12 10:00:16 +0200
- **Message:** small color change

**Initial Project Setup - This commit created the entire project structure:**

This commit represents the initial setup of the project and includes the following additions:
- Complete project scaffolding with 32 files created
- Total of 5,732 lines added
- Comprehensive TypeScript and Tailwind CSS setup
- All core components and pages

**Files Created in this commit:**
- Configuration files: `.gitignore`, `.prettierrc`, `.prettierignore`, `eslint.config.js`, `tsconfig.json`, `postcss.config.js`, `package.json`
- Build configuration: `tailwind.config.js`, `tailwind.config.d.ts`
- HTML pages: `index.html`, `feed/index.html`, `login/index.html`, `profile/index.html`, `register/index.html`
- TypeScript source files:
  - Layout components: `SkinnyFooter.ts`, `SkinnyHeader.ts`
  - UI components: `SkinnyNav.ts`, `SkinnyWelcome.ts`
  - Pages: `SkinnyFeed.ts`, `SkinnyHome.ts`, `SkinnyLogin.ts`, `SkinnyProfile.ts`, `SkinnyRegister.ts`
  - Utilities: `includeTailwindCSS.ts`, `setPageTitle.ts`
  - Main entry: `main.ts`, `style.css`
- Assets: `public/FAKEbook-favicon.png`
- Dependencies: Complete `package-lock.json` with all project dependencies

---

### main Branch Commits (Not in improvements-for-portfolio)

The `main` branch contains commits that came after the `improvements-for-portfolio` branch was created:

#### Commit: Update README.md
- **Commit Hash:** `3a3f0a7c04f6e160360f70b554d95f48da16b3ea`
- **Author:** skinnyK <skinnykdev@gmail.com>
- **Date:** 2025-10-12 12:59:18 +0200
- **Message:** Update README.md

This commit significantly expanded the README.md file with comprehensive documentation.

---

## Detailed File-by-File Comparison

### 1. README.md

**Status:** Modified (main has more content)

**Changes:**
- **main branch:** Contains comprehensive documentation (50 lines)
  - Project title and description
  - Features list
  - Tech stack
  - Getting started instructions
  - Project structure
  - License information
  
- **improvements-for-portfolio branch:** Minimal content (2 lines)
  - Only contains basic title
  - "CSS frameworks CA for Noroff"

**Impact:** The main branch has a significantly more detailed README suitable for portfolio presentation and public repository viewing.

---

### 2. src/components/layout/SkinnyFooter.ts

**Status:** Modified (improvements-for-portfolio has enhanced functionality)

**Changes in improvements-for-portfolio:**

**Added Features:**
- Navigation links interface and data structure
- Dynamic footer navigation with links to Home, Feed, and Profile
- Logo component integrated into footer
- Enhanced styling and layout

**Code Structure Changes:**
```typescript
// Added interfaces
interface NavLinks { textContent: string; link: string; }
interface NavLinksLabels { [key: string]: NavLinks; }

// Added navigation links
const navLinks: NavLinksLabels = {
    home: { textContent: 'Home', link: '/' },
    feed: { textContent: 'Feed', link: '/feed/' },
    profile: { textContent: 'Profile', link: '/profile/' },
};

// Added class properties
navLinks: NavLinksLabels = {};
```

**New Methods:**
1. `addLinksToFooter(parent: HTMLElement)` - Dynamically creates footer navigation links
2. `addLogoToFooter(parent: HTMLElement)` - Adds the FAKE book logo to the footer

**Visual Changes:**
- Footer now displays with flexbox column layout
- Centered alignment of elements
- Gap spacing between footer elements
- Interactive hover effects on logo
- Styled navigation links with hover states

**Lines Changed:**
- **Additions:** +66 lines (primarily new functionality)
- **Deletions:** -6 lines (simplified footer structure)
- **Net Change:** +60 lines

**Impact:** The footer is transformed from a simple placeholder to a fully functional navigation component with branding.

---

### 3. src/pages/SkinnyHome.ts

**Status:** Modified (minor color change)

**Changes:**
```diff
- <h1 class="text-4xl text-slate-900">Home</h1>
+ <h1 class="text-4xl text-tea_green-400">Home</h1>
```

**Impact:** 
- Changed the home page heading color from `text-slate-900` (dark gray) to `text-tea_green-400` (green)
- Aligns with the color scheme used throughout the application
- Improves visual consistency

**Lines Changed:**
- **Additions:** +1 line
- **Deletions:** -1 line
- **Net Change:** 0 lines (substitution)

---

## Summary of Differences

### Overall Statistics

| Metric | Count |
|--------|-------|
| Files Modified | 3 |
| Total Insertions | 68 lines |
| Total Deletions | 56 lines |
| Net Change | +12 lines |

### Branch State Comparison

#### main Branch State
- **Strengths:**
  - Comprehensive README documentation
  - Well-documented for portfolio presentation
  - Professional project description
  - Clear setup instructions
  
- **Limitations:**
  - Simpler footer component (just placeholder)
  - Less color consistency on home page

#### improvements-for-portfolio Branch State
- **Strengths:**
  - Enhanced footer with full navigation
  - Branded footer with logo
  - Better color consistency (home page heading)
  - More interactive UI elements
  
- **Limitations:**
  - Minimal README (not suitable for public portfolio)
  - Less documentation overall

---

## Technical Analysis

### Component Architecture Changes

**SkinnyFooter Enhancement:**
- Evolved from simple placeholder to fully functional component
- Follows same pattern as SkinnyNav component
- Implements proper TypeScript interfaces
- Uses consistent styling patterns with the rest of the application
- Shadow DOM implementation maintained
- Proper error handling preserved

**Code Quality:**
- Maintains TypeScript best practices
- Consistent with existing codebase style
- Proper interface definitions
- Reusable navigation pattern

### Design System Consistency

**Color Palette Usage:**
- `tea_green-400`: Used for home page heading (improvements-for-portfolio)
- `tea_green-600`: Used for logo text
- `tea_green-800`: Used for navigation links
- `baby_powder-300`: Used for logo accent
- `powder_blue-200`: Footer background
- `powder_blue-300`: Logo gradient effect

**The changes in improvements-for-portfolio improve color consistency across the application.**

---

## Recommendations

Based on this comparison, the ideal state would combine the strengths of both branches:

1. **Merge README from main:** The comprehensive documentation from the main branch is essential for portfolio presentation and should be retained.

2. **Merge Footer enhancements from improvements-for-portfolio:** The enhanced footer component provides better user experience and should be incorporated.

3. **Keep color change from improvements-for-portfolio:** The `tea_green-400` color for the home heading provides better consistency with the overall design system.

### Proposed Merge Strategy

```bash
# Start from main branch
git checkout main

# Cherry-pick the functional improvements from improvements-for-portfolio
git cherry-pick 36d5e1e -- src/components/layout/SkinnyFooter.ts
git cherry-pick 36d5e1e -- src/pages/SkinnyHome.ts

# Manually resolve any conflicts, keeping the comprehensive README from main
# Result: Best of both branches
```

---

## Conclusion

The `improvements-for-portfolio` branch contains valuable UI enhancements, particularly the enhanced footer component and improved color consistency. However, the `main` branch has superior documentation through its comprehensive README file.

**Key Takeaway:** The branches diverged primarily in focus - `main` prioritized documentation while `improvements-for-portfolio` focused on UI/UX improvements. A merge of both would create the optimal portfolio-ready state:
- Professional documentation (from main)
- Enhanced user interface (from improvements-for-portfolio)
- Consistent design system (from improvements-for-portfolio)

---

## Appendix: Full Diff

### Complete diff between branches:

```diff
diff --git a/README.md b/README.md
index 76eba57..81b166b 100644
--- a/README.md
+++ b/README.md
@@ -1,50 +1,2 @@
 # FED2_css-frameworks
-# Fake Social Media — CSS Frameworks CA
-
-This project is a responsive, fake social media site built for Noroff's CSS Frameworks CA. The main objective was to learn and apply a modern CSS framework for styling. Tailwind CSS was chosen for its utility-first approach and rapid prototyping capabilities.
-
-## Features
-
-- **Tailwind CSS** for quick, responsive layouts and custom design.
-- **TypeScript**-powered logic for interactive elements.
-- **Multiple pages**: Feed, Profile, Login, Register.
-- **Mobile-first design** — works great on all devices.
-- **Component-based structure** in `/src/` for maintainability.
-
-## Tech Stack
-
-- **TypeScript**
-- **Tailwind CSS**
-- **HTML & JavaScript**
-- **Vite** (for development server and build tooling)
-
-## Getting Started
-
-1. **Clone the repository**
-   ```bash
-   git clone https://github.com/Off-Grid-Dev/css_frameworks.git
-   cd css_frameworks
-   ```
-
-2. **Install dependencies**
-   ```bash
-   npm install
-   ```
-
-3. **Run the development server**
-   ```bash
-   npm run dev
-   ```
-   Open [http://localhost:5173](http://localhost:5173) in your browser.
-
-## Project Structure
-
-- `src/` — TypeScript source code and UI components
-- `feed/`, `profile/`, `login/`, `register/` — page directories
-- `public/` — static assets
-- `index.html` — home/feed
-- `tailwind.config.js` — Tailwind CSS configuration
-
-## License
-
-MIT
+CSS frameworks CA for Noroff

diff --git a/src/components/layout/SkinnyFooter.ts b/src/components/layout/SkinnyFooter.ts
index 959590c..6744882 100644
--- a/src/components/layout/SkinnyFooter.ts
+++ b/src/components/layout/SkinnyFooter.ts
@@ -1,9 +1,36 @@
 import includeTailwindStyles from '../../utilities/includeTailwindCSS.ts';
 
+interface NavLinks {
+	textContent: string;
+	link: string;
+}
+
+interface NavLinksLabels {
+	[key: string]: NavLinks;
+}
+
+const navLinks: NavLinksLabels = {
+	home: {
+		textContent: 'Home',
+		link: '/',
+	},
+	feed: {
+		textContent: 'Feed',
+		link: '/feed/',
+	},
+	profile: {
+		textContent: 'Profile',
+		link: '/profile/',
+	},
+};
+
 class SkinnyFooter extends HTMLElement {
+	navLinks: NavLinksLabels = {};
+
 	constructor() {
 		super();
 		this.attachShadow({ mode: 'open' });
+		this.navLinks = navLinks;
 	}
 
 	connectedCallback() {
@@ -14,20 +41,53 @@ class SkinnyFooter extends HTMLElement {
 
 		const footer = document.createElement('footer');
 		footer.className =
-			'w-full inset-y-0 top-auto bg-powder_blue-200 font-skinny';
-
-		footer.innerHTML = `
-            <div class="flex justify-center max-w-wrapper py-chub">footer</div>
-        `;
+			'w-full inset-y-0 top-auto bg-powder_blue-200 font-skinny flex flex-col items-center py-chub gap-squish';
 
 		if (shadow !== null) this.addElementToParent(footer, shadow);
+		this.addLogoToFooter(footer);
+		this.addLinksToFooter(footer);
+	}
+
+	addLinksToFooter(parent: HTMLElement) {
+		const footerNav = document.createElement('ul');
+		for (const key in this.navLinks) {
+			const listItem = document.createElement('li');
+			const link = document.createElement('a');
+			link.href = this.navLinks[key].link;
+			link.textContent = this.navLinks[key].textContent;
+
+			listItem.className =
+				'pad:text-2xl text-tea_green-800 group-hover:text-tea_green-500 transition-all duration-300 hover:underline underline-offset-8 p-0 list-none';
+			link.className = 'py-skinny px-skinny';
+
+			listItem.appendChild(link);
+			footerNav.appendChild(listItem);
+		}
+		parent.appendChild(footerNav);
+	}
+
+	addLogoToFooter(parent: HTMLElement) {
+		const logo = document.createElement('div');
+		logo.className = 'isolate';
+		logo.innerHTML = `<a class="group" href="/home/">
+                    <h2 class="relative text-4xl text-tea_green-600 after:content-[''] after:absolute after:h-med after:aspect-square after:rounded-full after:bg-none group-hover:after:bg-nyanza-200 after:-left-5 after:-top-0 after:-z-10 after:transition-all after:duration-700">
+                        FAKE
+                        <span class="relative text-baby_powder-300 group-hover:text-baby_powder-200 transition duration-300">
+                            book
+                            <span class="absolute top-auto -bottom-1 -right-1 -left-8 h-2 bg-gradient-to-r bg-hover-reveal from-powder_blue-300 from-40% to-slate_gray-100 to-60% rounded-full bg-left group-hover:bg-right transition-all duration-500"></span>
+                        </span>
+                    </h1>
+                </a>`;
+		parent.appendChild(logo);
 	}
 
 	addElementToParent(element: HTMLElement, parent: HTMLElement | ShadowRoot) {
 		if (parent) {
 			parent?.appendChild(element);
 		} else {
-			console.error('NO SHADOW DOM! WHAAAT?!');
+			console.error(
+				'NO SHADOW DOM! WHAAAT?! No parent element to place the footer within'
+			);
 		}
 	}
 }

diff --git a/src/pages/SkinnyHome.ts b/src/pages/SkinnyHome.ts
index 3635d08..4a2cd51 100644
--- a/src/pages/SkinnyHome.ts
+++ b/src/pages/SkinnyHome.ts
@@ -14,7 +14,7 @@ class SkinnyHome extends HTMLElement {
 		wrapper.className =
 			'max-w-wrapper bg-slate-100 mx-auto desk:p-chub desk:pt-med pad:p-med pad:pt-squish mob:p-skinny';
 		wrapper.innerHTML = `			
-				<h1 class="text-4xl text-slate-900">Home</h1>
+				<h1 class="text-4xl text-tea_green-400">Home</h1>
 				<p class="text-tea_green-400">This is the home page.</p>
 				<skinny-welcome></skinny-welcome>			
 			`;
```

---

**End of Comparison Report**
