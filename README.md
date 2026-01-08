# Next.js 16 Turbopack CSS Source Maps Bug Reproduction

Minimal reproduction repository demonstrating incorrect CSS source map filenames in Next.js 16 with Turbopack and SASS.

## Bug Description

When using Next.js 16 with Turbopack in dev mode and SASS with `@use` or `@import` directives, CSS source maps show **incorrect filenames**. The source maps **always point to the FIRST `@use` import** in `index.scss`, regardless of which file actually contains the styles.

### Critical Finding

**All source maps point to the first `@use` import**, not the actual source file:

- **Actual file**: `styles/components/button-primary.scss:2`
- **DevTools shows**: `styles/components/empty-file.scss:2` ❌

This happens because `empty-file.scss` is the **first** `@use` import in `index.scss`. Even though it contains no button styles, ALL button styles point to it.

The line numbers are correct, but the filename is **always the first imported file**. This happens for **ALL** component files.

## Environment

- **Next.js**: 16.1.1-canary.18
- **Turbopack**: Dev mode (`next dev --turbopack`)
- **SASS**: 1.97.0
- **Module system**: `@use` / `@forward` / `@import`

## Project Structure

```
styles/
├── index.scss                    # Main entry point with @use directives
└── components/
    ├── empty-file.scss           # FIRST @use import - contains only placeholder class
    ├── header.scss               # Header component styles
    ├── button-primary.scss       # Primary button styles
    ├── button-secondary.scss     # Secondary button styles
    ├── button-success.scss       # Success button styles
    └── button-danger.scss        # Danger button styles
```

**Key Detail:** `empty-file.scss` is the **first** `@use` import in `index.scss`. It contains NO button or header styles (just a placeholder `.empty-placeholder` class), yet **ALL source maps point to it**. This makes the bug extremely obvious.

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/nextjs-turbopack-sass-sourcemap-bug.git
   cd nextjs-turbopack-sass-sourcemap-bug
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open the browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Reproduction Steps

1. Open Chrome/Edge DevTools (F12)
2. Right-click on any button (Primary, Secondary, Success, or Danger) and select **Inspect Element**
3. In the **Styles** panel, look at the CSS rules (e.g., `.button-primary`, `.button-secondary`)
4. Click on the source file link next to the CSS rule
5. **Observe**: DevTools opens `empty-file.scss` instead of the correct `components/button-*.scss` file
6. Try inspecting different buttons - they **ALL incorrectly point to `empty-file.scss`**
7. Repeat with the header element - it **ALSO** points to `empty-file.scss`
8. Open `empty-file.scss` - notice it contains NO button or header styles, just a placeholder class

## Expected vs Actual Behavior

### Expected
CSS source maps should point to the actual component files:
- `.button-primary` styles → `components/button-primary.scss:2` ✓
- `.button-secondary` styles → `components/button-secondary.scss:2` ✓
- `.button-success` styles → `components/button-success.scss:2` ✓
- `.button-danger` styles → `components/button-danger.scss:2` ✓
- `.header` styles → `components/header.scss:2` ✓

### Actual
**All styles incorrectly point to `empty-file.scss`** (the first `@use` import):
- `.button-primary` styles → `components/empty-file.scss:5` ❌
- `.button-secondary` styles → `components/empty-file.scss:5` ❌
- `.button-success` styles → `components/empty-file.scss:5` ❌
- `.button-danger` styles → `components/empty-file.scss:5` ❌
- `.header` styles → `components/empty-file.scss:5` ❌

**Note:** `empty-file.scss` contains ZERO button or header styles - just a placeholder `.empty-placeholder` class. Yet Turbopack claims all styles come from this file!

## Root Cause

The Turbopack CSS handler **always uses the first `@use` import** when mapping source files:
- **Before v16.1.1-canary.14**: The `names` field wasn't extracted from source maps at all
- **After v16.1.1-canary.14**: The `names` field is now populated, BUT the Turbopack CSS handler always uses **index 0** (first imported file) instead of the actual source file index
- **Proven by:** Adding `empty-file.scss` as the first import causes ALL source maps to point to it, even though it contains no actual component styles

## Technical Details

The source map structure includes:
```json
{
  "sources": [
    "styles/components/empty-file.scss",     // Index 0 - FIRST @use import
    "styles/components/header.scss",         // Index 1
    "styles/components/button-primary.scss", // Index 2
    "styles/components/button-secondary.scss", // Index 3
    "styles/components/button-success.scss", // Index 4
    "styles/components/button-danger.scss"   // Index 5
  ],
  "mappings": "..."
}
```

**The Bug:** Mappings should reference `sources[1]`, `sources[2]`, `sources[3]`, etc. for the respective component files, but Turbopack **always uses `sources[0]`** (the first `@use` import) for **ALL** styles, regardless of which file actually contains them.

This is why all button and header styles incorrectly point to `empty-file.scss` - it's simply the first import, not because it contains any of those styles.

## Related Issues

- This reproduction was created to help debug and fix the source map filename issue in Next.js 16 Turbopack

## Additional Notes

- This is a **minimal reproduction** - only includes files necessary to demonstrate the bug
- The bug affects all SASS files imported via `@use` or even via `@import` directives
- Webpack mode does not have this issue (only Turbopack)
- Line numbers are correct, only filenames are wrong
- **Key proof:** `empty-file.scss` was deliberately added as the first `@use` import to prove the bug - all source maps now point to it instead of the actual component files
