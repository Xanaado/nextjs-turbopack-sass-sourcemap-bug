# Next.js 16 Turbopack CSS Source Maps Bug Reproduction

Minimal reproduction repository demonstrating incorrect CSS source map filenames in Next.js 16 with Turbopack and SASS.

## Bug Description

When using Next.js 16 with Turbopack in dev mode and SASS with `@use` directives, CSS source maps show **incorrect filenames**. The source maps point to the main `index.scss` file instead of the actual component files where the styles are defined.

### Example

- **Actual file**: `styles/components/button.scss:3`
- **DevTools shows**: `styles/index.scss:3` ❌

The line numbers are correct, but the filename is wrong.

## Environment

- **Next.js**: 16.1.1-canary.14
- **Turbopack**: Dev mode (`next dev --turbopack`)
- **SASS**: 1.97.0
- **Module system**: `@use` / `@forward` (not `@import`)

## Project Structure

```
styles/
├── index.scss              # Main entry point (@use './components/button'; @use './components/header';)
└── components/
    ├── button.scss         # Button component styles
    └── header.scss         # Header component styles
```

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
2. Right-click on the "Primary Button" and select **Inspect Element**
3. In the **Styles** panel, look at the `.button` CSS rules
4. Click on the source file link (should show as `index.scss:3`)
5. **Observe**: DevTools opens `index.scss` instead of `components/button.scss`
6. Repeat with the header element at the top of the page

## Expected vs Actual Behavior

### Expected
CSS source maps should point to the actual component files:
- `.button` styles → `components/button.scss:3`
- `.header` styles → `components/header.scss:2`

### Actual
All styles incorrectly show `index.scss` with line numbers from the original component files:
- `.button` styles → `index.scss:3` ❌
- `.header` styles → `index.scss:2` ❌

## Root Cause

According to the issue investigation:
- **Before v16.1.1-canary.14**: The `names` field wasn't extracted from source maps at all
- **After v16.1.1-canary.14**: The `names` field is now populated, BUT the Turbopack CSS handler always uses the **first index** (main file) instead of the actual source file index

## Technical Details

The source map structure includes:
```json
{
  "sources": [
    "styles/index.scss",
    "styles/components/button.scss",
    "styles/components/header.scss"
  ],
  "mappings": "..."
}
```

The mappings should reference `sources[1]` and `sources[2]`, but they incorrectly reference `sources[0]` for all styles.

## Related Issues

- This reproduction was created to help debug and fix the source map filename issue in Next.js 16 Turbopack

## Additional Notes

- This is a **minimal reproduction** - only includes files necessary to demonstrate the bug
- The bug affects all SASS files imported via `@use` directives
- Webpack mode does not have this issue (only Turbopack)
- Line numbers are correct, only filenames are wrong
