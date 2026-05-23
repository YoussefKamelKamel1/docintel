"use client";

import { useState, useRef } from "react";
import {
  Upload, FileText, Eye, CheckCircle, AlertTriangle,
  Download, BarChart3, Zap, Receipt, Shield, CreditCard, Loader,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar,
} from "recharts";
import {
  mockDocuments, Document, DocType, typeLabels, typeColors,
  batchStats, dailyVolume, accuracyTrend,
} from "@/lib/mock-data";

const typeIcons: Record<DocType, typeof FileText> = {
  invoice: Receipt, contract: Shield, receipt: FileText, id: CreditCard,
};

export default function Home() {
  const [tab, setTab] = useState<"list"|"review"|"upload"|"analytics">("list");
  const [selected, setSelected] = useState<Document|null>(null);
  const [uploading, setUploading] = useState(false);
  const [hoverField, setHoverField] = useState<string|null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const nav = [
    { id: "list" as const, icon: FileText, label: "Documents" },
    { id: "review" as const, icon: Eye, label: "Review", badge: 2 },
    { id: "upload" as const, icon: Upload, label: "Upload" },
    { id: "analytics" as const, icon: BarChart3, label: "Analytics" },
  ];

  return (
    <div className="flex h-screen bg-[#f8fafc]">
      <aside className="w-56 border-r bg-white flex flex-col shrink-0">
        <div className="flex items-center gap-2 px-5 h-14 border-b">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0ea5e9] text-white font-bold text-xs">DI</div>
          <span className="font-semibold text-sm">DocIntel</span>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map((n) => (
            <button key={n.id} onClick={() => setTab(n.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                tab===n.id ? "bg-[#0ea5e9]/10 text-[#0ea5e9]" : "text-gray-500 hover:bg-gray-100"
              }`}>
              <n.icon className="h-4 w-4"/>{n.label}
              {n.badge && <span className="ml-auto bg-orange-100 text-orange-600 text-xs px-1.5 py-0.5 rounded-full">{n.badge}</span>}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-auto">
        <header className="flex items-center justify-between h-14 px-6 border-b bg-white shrink-0">
          <h1 className="font-semibold text-sm">
            {tab==="list"&&"Documents"}{tab==="review"&&(selected?selected.name:"Review Queue")}
            {tab==="upload"&&"Upload"}{tab==="analytics"&&"Analytics"}
          </h1>
          <button onClick={()=>fileRef.current?.click()}
            className="flex items-center gap-2 rounded-lg bg-[#0ea5e9] text-white px-4 py-2 text-sm font-medium hover:opacity-90">
            <Upload className="h-4 w-4"/>Upload
          </button>
          <input ref={fileRef} type="file" className="hidden" accept=".pdf,.jpg,.png" onChange={()=>{setUploading(true);setTimeout(()=>{setUploading(false);setTab("review")},2000)}}/>
        </header>

        <div className="flex-1 p-6 overflow-auto">
          {tab==="list"&&(
            <div className="grid gap-3 max-w-4xl">
              {mockDocuments.map(doc=>{const Icon=typeIcons[doc.type];return(
                <button key={doc.id} onClick={()=>{setSelected(doc);setTab("review")}}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white border hover:border-[#0ea5e9]/50 hover:shadow-sm transition-all text-left">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100" style={{color:typeColors[doc.type]}}><Icon className="h-5 w-5"/></div>
                  <div className="flex-1 min-w-0"><p className="font-medium text-sm">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500">
                      <span>{typeLabels[doc.type]}</span><span>·</span><span>{doc.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {doc.status!=="processing"&&<span className="text-xs text-gray-500">{Object.keys(doc.fields).length} fields</span>}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      doc.status==="ready"?"bg-green-100 text-green-700":doc.status==="review"?"bg-orange-100 text-orange-700":doc.status==="approved"?"bg-blue-100 text-blue-700":"bg-yellow-100 text-yellow-700"
                    }`}>{doc.status}</span>
                  </div>
                </button>
              )})}
            </div>
          )}

          {tab==="review"&&selected&&(
            <div className="flex gap-6 h-full max-h-[calc(100vh-180px)]">
              <div className="flex-1 bg-white rounded-xl border overflow-hidden flex flex-col">
                <div className="flex items-center gap-2 px-4 h-10 border-b text-xs font-medium text-gray-500">
                  <FileText className="h-3.5 w-3.5"/> Document Preview
                </div>
                <div className="flex-1 p-8 flex flex-col items-center justify-center text-gray-400 gap-2">
                  <div className="w-full max-w-sm aspect-[3/4] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-3">
                    <FileText className="h-12 w-12 opacity-30"/>
                    <p className="text-sm font-medium">{selected.name}</p>
                    <p className="text-xs">{typeLabels[selected.type]}</p>
                  </div>
                  <div className="mt-4 text-xs text-gray-400">PDF viewer requires PDF.js (install for production)</div>
                </div>
              </div>
              <div className="w-96 bg-white rounded-xl border overflow-auto shrink-0">
                <div className="flex items-center justify-between px-4 h-10 border-b text-xs font-medium text-gray-500">
                  <span>Extracted Fields</span>
                  <span className="text-green-600">{Math.round(Object.values(selected.fields).reduce((s,f)=>s+f.confidence,0)/Math.max(1,Object.keys(selected.fields).length)*100)}% avg confidence</span>
                </div>
                <div className="p-4 space-y-3">
                  {Object.entries(selected.fields).map(([key,field])=>(
                    <div key={key} onMouseEnter={()=>setHoverField(key)} onMouseLeave={()=>setHoverField(null)}
                      className={`p-3 rounded-lg border transition-colors ${hoverField===key?"border-[#0ea5e9] bg-[#f0f9ff]":"border-gray-100"}`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-500 uppercase">{key.replace(/_/g," ")}</span>
                        <span className={`text-xs font-medium ${field.confidence>0.9?"text-green-600":field.confidence>0.7?"text-orange-500":"text-red-500"}`}>
                          {(field.confidence*100).toFixed(0)}%
                        </span>
                      </div>
                      <p className="text-sm font-medium">{field.value}</p>
                      {field.confidence<0.85&&
                        <div className="flex items-center gap-1 mt-1 text-xs text-orange-500">
                          <AlertTriangle className="h-3 w-3"/> Low confidence — verify
                        </div>
                      }
                    </div>
                  ))}
                  <div className="flex gap-2 pt-2">
                    <button className="flex-1 py-2 rounded-lg bg-green-50 text-green-700 text-sm font-medium hover:bg-green-100 flex items-center justify-center gap-1">
                      <CheckCircle className="h-4 w-4"/>Approve
                    </button>
                    <button className="flex-1 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 flex items-center justify-center gap-1">
                      <AlertTriangle className="h-4 w-4"/>Flag
                    </button>
                  </div>
                  <button className="w-full py-2 rounded-lg border text-sm font-medium text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-1">
                    <Download className="h-4 w-4"/>Export JSON
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab==="review"&&!selected&&(
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
              <Eye className="h-12 w-12 opacity-30"/>
              <p className="text-sm font-medium">Select a document to review</p>
            </div>
          )}

          {tab==="upload"&&(
            <div className="max-w-lg mx-auto mt-8 space-y-6">
              <div className="border-2 border-dashed rounded-xl p-12 text-center bg-white hover:border-[#0ea5e9] transition-colors cursor-pointer"
                onClick={()=>fileRef.current?.click()}>
                {uploading?(
                  <div className="flex flex-col items-center gap-3">
                    <Loader className="h-8 w-8 animate-spin text-[#0ea5e9]"/>
                    <p className="font-medium">Processing document...</p>
                    <p className="text-sm text-gray-500">Classifying and extracting fields</p>
                  </div>
                ):(
                  <div className="flex flex-col items-center gap-3">
                    <Upload className="h-10 w-10 text-gray-300"/>
                    <p className="font-medium">Drop files here or click to upload</p>
                    <p className="text-sm text-gray-500">PDF, JPG, PNG, DOCX — up to 50MB</p>
                  </div>
                )}
              </div>
              <div className="bg-white rounded-xl border p-4 text-sm text-gray-600 space-y-2">
                <p className="font-medium text-gray-900 mb-2">Supported formats</p>
                <p>· PDF documents — contracts, invoices, forms</p>
                <p>· Images (JPG, PNG) — receipts, ID cards, handwritten notes</p>
                <p>· Word documents — .docx files with tables and forms</p>
              </div>
            </div>
          )}

          {tab==="analytics"&&(
            <div className="max-w-6xl space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {batchStats.map(s=>(
                  <div key={s.label} className="bg-white rounded-xl p-6 border">
                    <p className="text-sm text-gray-500 mb-1">{s.label}</p>
                    <p className="text-3xl font-bold">{s.value}</p>
                    <p className="text-xs text-gray-400 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border p-6">
                  <h3 className="text-sm font-semibold mb-4">Daily Volume</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={dailyVolume}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/><XAxis dataKey="day" tick={{fontSize:12}}/><YAxis/><Tooltip/><Bar dataKey="count" fill="#0ea5e9" radius={[4,4,0,0]}/></BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-xl border p-6">
                  <h3 className="text-sm font-semibold mb-4">Accuracy Trend</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={accuracyTrend}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/><XAxis dataKey="date" tick={{fontSize:12}}/><YAxis domain={[0.88,1]} tickFormatter={v=>`${(v*100).toFixed(0)}%`}/><Tooltip/><Line type="monotone" dataKey="accuracy" stroke="#0ea5e9" strokeWidth={2} dot={{fill:"#0ea5e9"}}/></LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
