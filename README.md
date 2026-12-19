# Chethan Jewellers Billing

Responsive React + Vite frontend for Gold and Silver jewellery billing, GST calculation, invoice history, customer records, CSV export and printable invoices.

## Run locally
```bash
npm install
npm run dev
```

## Free static deployment
1. Create a GitHub repository and upload this project.
2. Import the repository into Vercel (or Netlify).
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

## Important data note
This starter stores data in the current browser using localStorage. It is suitable for preview/testing on one browser, but data does **not** sync between mobile and computer and can be lost if browser data is cleared. Do not use it as the only record system for live shop billing yet. For secure multi-device use, add a private authenticated cloud database (e.g. Supabase with Row Level Security) before entering real customer or invoice data.

## Tax note
The app defaults to 3% GST and displays an intra-state CGST/SGST split. Confirm the applicable tax treatment, HSN classification and invoice particulars with your accountant before issuing statutory invoices.
