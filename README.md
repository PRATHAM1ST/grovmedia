# Sustained Landing Page

This page is split into reusable static components for easier maintenance.

## Structure

- `index.html` - shell page that mounts components
- `assets/css/main.css` - all shared styles and responsive rules
- `assets/js/main.js` - component loader and page interactions
- `components/sections/*.html` - one file per page section

## Component Order

The order is controlled in `assets/js/main.js` by the `COMPONENTS` array.

## Local Development

Use a local web server so `fetch()` can load section files.

Examples:

- VS Code Live Server
- Python: `python -m http.server`
- Node: `npx serve`
