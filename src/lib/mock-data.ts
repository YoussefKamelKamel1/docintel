export type DocType = "invoice" | "contract" | "receipt" | "id";
export type DocStatus = "processing" | "ready" | "review" | "approved";

export interface Document {
  id: string;
  name: string;
  type: DocType;
  status: DocStatus;
  date: string;
  fields: Record<string, { value: string; confidence: number }>;
}

export const mockDocuments: Document[] = [
  {
    id: "doc_1", name: "Invoice-2026-042.pdf", type: "invoice", status: "ready",
    date: "2026-05-22",
    fields: {
      invoice_number: { value: "INV-2026-042", confidence: 0.99 },
      date: { value: "2026-05-15", confidence: 0.98 },
      vendor: { value: "Stripe Inc.", confidence: 0.97 },
      total: { value: "$4,200.00", confidence: 0.99 },
      tax: { value: "$336.00", confidence: 0.95 },
      line_items: { value: "3 items", confidence: 0.93 },
      due_date: { value: "2026-06-14", confidence: 0.96 },
    },
  },
  {
    id: "doc_2", name: "Contract-NDA-Acme.pdf", type: "contract", status: "review",
    date: "2026-05-21",
    fields: {
      parties: { value: "Acme Corp & Stellar SaaS", confidence: 0.94 },
      effective_date: { value: "2026-05-21", confidence: 0.98 },
      jurisdiction: { value: "Delaware", confidence: 0.91 },
      term: { value: "3 years", confidence: 0.88 },
      confidentiality_period: { value: "5 years post-termination", confidence: 0.72 },
    },
  },
  {
    id: "doc_3", name: "receipt-office-supplies.jpg", type: "receipt", status: "ready",
    date: "2026-05-20",
    fields: {
      merchant: { value: "Office Depot", confidence: 0.96 },
      date: { value: "2026-05-20", confidence: 0.99 },
      total: { value: "$89.47", confidence: 0.98 },
      category: { value: "Office Supplies", confidence: 0.94 },
      payment_method: { value: "Visa * 4242", confidence: 0.91 },
    },
  },
  {
    id: "doc_4", name: "Invoice-Q1-2026.pdf", type: "invoice", status: "processing",
    date: "2026-05-22", fields: {},
  },
];

export const typeLabels: Record<DocType, string> = {
  invoice: "Invoice", contract: "Contract", receipt: "Receipt", id: "ID Document",
};

export const typeColors: Record<DocType, string> = {
  invoice: "#0ea5e9", contract: "#8b5cf6", receipt: "#10b981", id: "#f59e0b",
};

export const batchStats = [
  { label: "Processed", value: "3,247", desc: "this month" },
  { label: "Auto-approved", value: "74%", desc: "no human needed" },
  { label: "Needs review", value: "18%", desc: "flagged for check" },
  { label: "Avg confidence", value: "94.2%", desc: "field-level" },
];

export const dailyVolume = [
  { day: "Mon", count: 142 }, { day: "Tue", count: 198 }, { day: "Wed", count: 167 },
  { day: "Thu", count: 223 }, { day: "Fri", count: 189 }, { day: "Sat", count: 54 },
  { day: "Sun", count: 32 },
];

export const accuracyTrend = [
  { date: "May 15", accuracy: 0.92 }, { date: "May 16", accuracy: 0.93 },
  { date: "May 17", accuracy: 0.94 }, { date: "May 18", accuracy: 0.94 },
  { date: "May 19", accuracy: 0.95 }, { date: "May 20", accuracy: 0.96 },
  { date: "May 21", accuracy: 0.96 },
];
