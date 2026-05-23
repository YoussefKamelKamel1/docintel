# DocIntel — Document Intelligence Platform

AI-powered document extraction platform. Upload PDFs, invoices, contracts, receipts — get structured data with field-level confidence scores.

## Screenshots

| Documents List | Review UI |
|---|---|
| ![Documents](docs/screenshots/01-documents-list.jpeg) | ![Review](docs/screenshots/02-review-ui.jpeg) |

## Tech Stack

- Next.js 16 + TypeScript + Tailwind CSS v4
- Recharts (analytics)
- Lucide React (icons)
- FastAPI backend (skeleton)
- PDF.js (to integrate)

## Features

- Multi-format ingestion (PDF, JPG, PNG)
- Document type classification (invoice, contract, receipt, ID)
- Side-by-side review UI — document preview + extracted fields
- Field-level confidence scoring with color coding
- Batch processing dashboard with volume charts
- Human-in-the-loop review queue
- Export to JSON
- Analytics dashboard with accuracy trends

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## License

MIT
