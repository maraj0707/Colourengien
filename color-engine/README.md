# Color Palette, Contrast & Gradient Engine

Static site. No build step.

## Deploy on Vercel
1. Install: npm i -g vercel
2. In this folder run: vercel
3. For production run: vercel --prod

Or drag this folder into vercel.com/new (Framework Preset: Other, no build command, output directory: ./).

## Tests
The color math in index.html is extracted into core.js and tested against WCAG reference values.

    npm run build:core   # regenerate core.js from index.html
    npm test
    npm run coverage
