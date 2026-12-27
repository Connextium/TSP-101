# TSP–01 · Token Framework

The TSP-101 repository contains the interactive folio edition of the Tokenization Structures Programme. The site includes nine chapters across three research domains, 24 reports and references, and the supporting SVG and PDF files.

## Local preview

Serve the static site from its document root with `python3 -m http.server 8080 --directory dist`. Open http://localhost:8080/ and use the wheel, touch, or arrow keys to move through the folds. Select an open card to read its chapter.

## Editing

- `dist/index.html` defines the cover, display styles and navigation.
- `dist/book.js` draws the chapter illustrations and controls the responsive folds.
- `dist/research/` and `dist/reports/` contain the chapter and report pages.
- `dist/folio.css` contains the shared reader styling.

## Deployment

Vercel project `tsp-101` serves [tsp-101.vercel.app](https://tsp-101.vercel.app/). Vercel tracks the `main` branch of [Connextium/TSP-101](https://github.com/Connextium/TSP-101) for production deployments. The output directory is `dist`. No build command, dependencies or environment variables are required. The original TSP-01 site is maintained separately.
