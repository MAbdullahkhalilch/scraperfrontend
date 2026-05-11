// import React, { useState, useRef } from "react";

// const API = "http://127.0.0.1:5000/api";

// const EXAMPLES = [
//   { url: "https://news.ycombinator.com", prompt: "Extract all post titles, links, points, and comment counts" },
//   { url: "https://quotes.toscrape.com", prompt: "Extract all quotes, author names, and tags" },
//   { url: "https://books.toscrape.com", prompt: "Extract book titles, prices, star ratings, and availability" },
//   { url: "https://jobs.lever.co/anthropic", prompt: "Extract all job titles, departments, and locations" },
// ];

// export default function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [result, setResult] = useState(null);
//   const [filter, setFilter] = useState("");
//   const [downloadingCsv, setDownloadingCsv] = useState(false);
//   const [downloadingJson, setDownloadingJson] = useState(false);
//   const resultRef = useRef(null);
//   const [sendingAirtable, setSendingAirtable] = useState(false);

//   const handleScrape = async () => {
//     if (!url.trim()) { setError("Please enter a URL"); return; }
//     if (!prompt.trim()) { setError("Please describe what to scrape"); return; }

//     setLoading(true);
//     setError("");
//     setResult(null);

//     try {
//       const res = await fetch(`${API}/scrape`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url: url.trim(), prompt: prompt.trim() }),
//       });
//       const data = await res.json();

//       if (!res.ok || data.error) {
//         setError(data.error || "Scraping failed");
//       } else {
//         setResult(data);
//         setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
//       }
//     } catch (e) {
//       setError("Cannot connect to backend. Make sure the Python server is running on port 5000.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const downloadFile = async (format) => {
//     if (!result) return;
//     const setter = format === "csv" ? setDownloadingCsv : setDownloadingJson;
//     setter(true);
//     try {
//       const res = await fetch(`${API}/download/${format}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ columns: result.columns, rows: result.rows }),
//       });
//       const blob = await res.blob();
//       const link = document.createElement("a");
//       link.href = URL.createObjectURL(blob);
//       link.download = `scraped_data.${format}`;
//       link.click();
//     } catch (e) {
//       setError("Download failed");
//     } finally {
//       setter(false);
//     }
//   };

//   const filteredRows = result?.rows?.filter((row) => {
//     if (!filter) return true;
//     return Object.values(row).some((v) =>
//       String(v).toLowerCase().includes(filter.toLowerCase())
//     );
//   }) || [];

//   // const sendToAirtable = async () => {
//   //   if (!result?.rows?.length) {
//   //     setError("No data to send");
//   //     return;
//   //   }

//   //   setSendingAirtable(true);
//   //   setError("");

//   //   try {
//   //     const res = await fetch(`${API}/airtable/push`, {
//   //       method: "POST",
//   //       headers: { "Content-Type": "application/json" },
//   //       body: JSON.stringify({
//   //         rows: result.rows,
//   //       }),
//   //     });

//   //     const data = await res.json();

//   //     if (!res.ok || data.error) {
//   //       setError(data.error || "Failed to send to Airtable");
//   //     } else {
//   //       alert(`Sent to Airtable: ${data.inserted} rows`);
//   //     }
//   //   } catch (e) {
//   //     setError("Airtable request failed");
//   //   } finally {
//   //     setSendingAirtable(false);
//   //   }
//   // };

//   const sendToAirtable = async () => {
//   if (!result?.rows?.length) {
//     setError("No data to send");
//     return;
//   }

//   // Generate a table name from the scraped URL + timestamp
//   const tableName = `Scrape_${new URL(url).hostname.replace("www.", "")}_${Date.now()}`;

//   setSendingAirtable(true);
//   setError("");

//   try {
//     const res = await fetch(`${API}/airtable/push`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         rows: result.rows,
//         columns: result.columns,
//         table_name: tableName,
//       }),
//     });

//     const data = await res.json();

//     if (!res.ok || data.error) {
//       setError(data.error || "Failed to send to Airtable");
//     } else {
//       alert(`✅ Created table "${data.table}" with ${data.inserted} rows in Airtable!`);
//     }
//   } catch (e) {
//     setError("Airtable request failed");
//   } finally {
//     setSendingAirtable(false);
//   }
// };
//   return (
//     <div className="flex flex-col min-h-[100vh]">
//       {/* ── Header ── */}
//       <header className="bg-white border-1 border-[#e8e6e0] sticky top-0 z-50 flex items-center justify-between py-[15px] px-[24px]">
//         <div className="flex items-center gap-[10px]">
//           <div className="w-[34px] h-[34px] bg-[#1a1a1a] rounded-[8px] flex items-center justify-center text-white">
//             <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//               <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//           <span className="text-[17px] font-semibold tracking-[-0.3px]">ScraperAI</span>
//         </div>
//         <div className="text-[11px] font-medium bg-[#e8f5e9] text-[#2e7d32] px-[10px] py-[3px] rounded-[20px] border border-[#c8e6c9]">AI-Powered</div>
//       </header>

//       <main className="max-w-[840px] mx-auto w-full flex-1 pt-[40px] pb-[80px] px-[20px] md:px-[24px]">
//         {/* ── Hero ── */}
//         <section className="text-center mb-[32px]">
//           <h1 className="text-[38px] font-bold mb-[10px] tracking-[-1px] leading-[1.15]">Extract data from <span className="text-[#2563eb]">any website</span></h1>
//           <p className="text-[16px] text-[#666]">Just paste a URL and describe what you want — AI does the rest</p>
//         </section>

//         {/* ── Input Card ── */}
//         <div className="bg-white shadow-md rounded-[16px] py-[28px] px-[20px] flex flex-col gap-[20px]">
//           <div className="flex flex-col gap-[7px]">
//             <label className="text-[13px] text-[#444] font-medium">Website URL</label>
//             <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
//               <div className="py-0 px-[12px] text-[#999] flex items-center">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
//               </div>
//               <input
//                 className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] pl-0 pr-[12px] outline-none"
//                 type="text"
//                 placeholder="https://example.com/jobs"
//                 value={url}
//                 onChange={(e) => setUrl(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleScrape()}
//               />
//             </div>
//           </div>

//           <div className="flex flex-col gap-[7px]">
//             <label className="text-[13px] text-[#444] font-medium">What to extract</label>
//             <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
//               <textarea
//                 className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] px-[14px] outline-none"
//                 placeholder="e.g. Extract all job listings with title, company, location, and salary"
//                 value={prompt}
//                 onChange={(e) => setPrompt(e.target.value)}
//                 rows={3}
//               />
//             </div>
//           </div>

//           {error && (
//             <div className="error-box flex items-center gap-[8px] bg-[#fef2f2] border-1 border-[#fecaca] text-[#b91c1c] rounded-[8px] text-[13px] py-[10px] px-[14px] shadow-md">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
//               {error}
//             </div>
//           )}

//           <button
//             className={`btn-primary ${loading ? "loading" : ""}`}
//             onClick={handleScrape}
//             disabled={loading}
//           >
//             {loading ? (
//               <>
//                 <span className="spinner" />
//                 Scraping with AI...
//               </>
//             ) : (
//               <>
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
//                 Start Scraping
//               </>
//             )}
//           </button>
//         </div>

//         {/* ── Quick Examples ── */}
//         <div className="mt-[20px]">
//           <p className="text-[12px] font-medium text-[#999] uppercase tracking-[0.5px] mb-[10px]">Try an example:</p>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[10px]">
//             {EXAMPLES.map((ex, i) => (
//               <button
//                 key={i}
//                 className="example-chip bg-white border border-[#e8e6e0] shadow-md rounded-[10px] px-[14px] py-[12px] text-left cursor-pointer flex flex-col gap-[4px] transition-all duration-[1000ms] hover:bg-[#f0f7ff] hover:border-blue-500"
//                 onClick={() => { setUrl(ex.url); setPrompt(ex.prompt); }}
//               >
//                 <span className="text-[12px] font-semibold text-[#2563eb]">{ex.url.replace("https://", "")}</span>
//                 <span className="text-[11px] text-[#888] leading-[1.4]">{ex.prompt.slice(0, 42)}…</span>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* ── Results ── */}
//         {result && (
//           <div className="results-section" ref={resultRef}>
//             {/* Stats bar */}
//             <div className="stats-bar">
//               <div className="stat">
//                 <span className="stat-num">{result.total_found}</span>
//                 <span className="stat-label">records found</span>
//               </div>
//               <div className="stat">
//                 <span className="stat-num">{result.columns.length}</span>
//                 <span className="stat-label">columns</span>
//               </div>
//               <div className="stat truncate">
//                 <span className="stat-label url-label">{result.url}</span>
//               </div>
//             </div>

//             {/* Summary */}
//             {result.summary && (
//               <div className="summary-box">
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
//                 {result.summary}
//               </div>
//             )}

//             {/* Table controls */}
//             <div className="table-controls">
//               <div className="filter-wrap">
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
//                 <input
//                   className="filter-input"
//                   placeholder="Filter results…"
//                   value={filter}
//                   onChange={(e) => setFilter(e.target.value)}
//                 />
//               </div>
//               <div className="download-btns">
//                 <button
//                   className="btn-download"
//                   onClick={() => downloadFile("csv")}
//                   disabled={downloadingCsv}
//                 >
//                   {downloadingCsv ? <span className="spinner-sm" /> : (
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
//                   )}
//                   CSV
//                 </button>
//                 <button
//                   className="btn-download"
//                   onClick={() => downloadFile("json")}
//                   disabled={downloadingJson}
//                 >
//                   {downloadingJson ? <span className="spinner-sm" /> : (
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
//                   )}
//                   JSON
//                 </button>
//                 <button
//                   className="btn-download"
//                   onClick={sendToAirtable}
//                   disabled={sendingAirtable}
//                 >
//                   {sendingAirtable ? (
//                     <span className="spinner-sm" />
//                   ) : (
//                     "Send to Airtable"
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Data table */}
//             <div className="table-wrap">
//               {filteredRows.length === 0 ? (
//                 <div className="empty-state">No records match your filter.</div>
//               ) : (
//                 <table className="data-table">
//                   <thead>
//                     <tr>
//                       <th className="row-num">#</th>
//                       {result.columns.map((col) => (
//                         <th key={col}>{col.replace(/_/g, " ")}</th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filteredRows.map((row, i) => (
//                       <tr key={i}>
//                         <td className="row-num muted">{i + 1}</td>
//                         {result.columns.map((col) => (
//                           <td key={col}>
//                             {row[col] != null ? String(row[col]) : <span className="null-val">—</span>}
//                           </td>
//                         ))}
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>

//             <p className="filter-count">
//               Showing {filteredRows.length} of {result.rows.length} records
//             </p>
//           </div>
//         )}

//         {/* ── How it works ── */}
//         {!result && !loading && (
//           <div className="mt-[48px]">
//             <h2 className="text-[20px] font-semibold text-center mb-[24px] text-[#444]">How it works</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
//               {[
//                 { num: "1", icon: "🔗", title: "Paste any URL", desc: "Works on job boards, e-commerce, news sites, directories, and more." },
//                 { num: "2", icon: "✍️", title: "Describe what you want", desc: "Plain English. 'Extract job titles and salaries' or 'Get all product names and prices'." },
//                 { num: "3", icon: "🤖", title: "AI extracts the data", desc: "GPT reads the page and intelligently identifies the structured information you need." },
//                 { num: "4", icon: "⬇️", title: "Download CSV or JSON", desc: "Get your clean, structured data instantly in your preferred format." },
//               ].map((step) => (
//                 <div className="bg-white shadow-md rounded-[12px] p-[20px] text-center" key={step.num}>
//                   <div className="text-[28px] mb-[10px]">{step.icon}</div>
//                   <h3 className="text-[14px] font-semibold mb-[6px]">{step.title}</h3>
//                   <p className="text-[12px] text-[#888] leading-normal">{step.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </main>

//       <footer className="bg-white border-t border-[#e8e6e0] text-center p-[16px] text-[12px] text-black">
//         Discover opportunities faster with AI-powered job scraping
//       </footer>
//     </div>
//   );
// }
// import React, { useState, useRef } from "react";

// const API = "http://127.0.0.1:5000/api";

// const EXAMPLES = [
//   { url: "https://news.ycombinator.com", prompt: "Extract all post titles, links, points, and comment counts" },
//   { url: "https://quotes.toscrape.com", prompt: "Extract all quotes, author names, and tags" },
//   { url: "https://books.toscrape.com", prompt: "Extract book titles, prices, star ratings, and availability" },
//   { url: "https://jobs.lever.co/anthropic", prompt: "Extract all job titles, departments, and locations" },
// ];

// export default function App() {
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [loadingPhase, setLoadingPhase] = useState(""); // "scraping" | "deep_scraping"
//   const [error, setError] = useState("");
//   const [result, setResult] = useState(null);
//   const [filter, setFilter] = useState("");
//   const [downloadingCsv, setDownloadingCsv] = useState(false);
//   const [downloadingJson, setDownloadingJson] = useState(false);
//   const [deepScrape, setDeepScrape] = useState(false);
//   const [sendingAirtable, setSendingAirtable] = useState(false);
//   const resultRef = useRef(null);

//   const handleScrape = async () => {
//     if (!url.trim()) { setError("Please enter a URL"); return; }
//     if (!prompt.trim()) { setError("Please describe what to scrape"); return; }

//     setLoading(true);
//     setLoadingPhase("scraping");
//     setError("");
//     setResult(null);

//     if (deepScrape) {
//       // Simulate phase transition after a few seconds for UX
//       setTimeout(() => setLoadingPhase("deep_scraping"), 8000);
//     }

//     try {
//       const res = await fetch(`${API}/scrape`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           url: url.trim(),
//           prompt: prompt.trim(),
//           deep_scrape: deepScrape,
//         }),
//       });
//       const data = await res.json();

//       if (!res.ok || data.error) {
//         setError(data.error || "Scraping failed");
//       } else {
//         setResult(data);
//         setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
//       }
//     } catch (e) {
//       setError("Cannot connect to backend. Make sure the Python server is running on port 5000.");
//     } finally {
//       setLoading(false);
//       setLoadingPhase("");
//     }
//   };

//   const downloadFile = async (format) => {
//     if (!result) return;
//     const setter = format === "csv" ? setDownloadingCsv : setDownloadingJson;
//     setter(true);
//     try {
//       const res = await fetch(`${API}/download/${format}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ columns: result.columns, rows: result.rows }),
//       });
//       const blob = await res.blob();
//       const link = document.createElement("a");
//       link.href = URL.createObjectURL(blob);
//       link.download = `scraped_data.${format}`;
//       link.click();
//     } catch (e) {
//       setError("Download failed");
//     } finally {
//       setter(false);
//     }
//   };

//   const filteredRows = result?.rows?.filter((row) => {
//     if (!filter) return true;
//     return Object.values(row).some((v) =>
//       String(v).toLowerCase().includes(filter.toLowerCase())
//     );
//   }) || [];

//   const sendToAirtable = async () => {
//     if (!result?.rows?.length) {
//       setError("No data to send");
//       return;
//     }

//     const tableName = `Scrape_${new URL(url).hostname.replace("www.", "")}_${Date.now()}`;

//     setSendingAirtable(true);
//     setError("");

//     try {
//       const res = await fetch(`${API}/airtable/push`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           rows: result.rows,
//           columns: result.columns,
//           table_name: tableName,
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok || data.error) {
//         setError(data.error || "Failed to send to Airtable");
//       } else {
//         alert(`✅ Created table "${data.table}" with ${data.inserted} rows in Airtable!`);
//       }
//     } catch (e) {
//       setError("Airtable request failed");
//     } finally {
//       setSendingAirtable(false);
//     }
//   };

//   const getLoadingLabel = () => {
//     if (loadingPhase === "deep_scraping") return "Deep scraping detail pages…";
//     if (loadingPhase === "scraping") return "Scraping with AI…";
//     return "Scraping with AI…";
//   };

//   return (
//     <div className="flex flex-col min-h-[100vh]">
//       {/* ── Header ── */}
//       <header className="bg-white border-1 border-[#e8e6e0] sticky top-0 z-50 flex items-center justify-between py-[15px] px-[24px]">
//         <div className="flex items-center gap-[10px]">
//           <div className="w-[34px] h-[34px] bg-[#1a1a1a] rounded-[8px] flex items-center justify-center text-white">
//             <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//               <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//           <span className="text-[17px] font-semibold tracking-[-0.3px]">ScraperAI</span>
//         </div>
//         <div className="text-[11px] font-medium bg-[#e8f5e9] text-[#2e7d32] px-[10px] py-[3px] rounded-[20px] border border-[#c8e6c9]">AI-Powered</div>
//       </header>

//       <main className="max-w-[840px] mx-auto w-full flex-1 pt-[40px] pb-[80px] px-[20px] md:px-[24px]">
//         {/* ── Hero ── */}
//         <section className="text-center mb-[32px]">
//           <h1 className="text-[38px] font-bold mb-[10px] tracking-[-1px] leading-[1.15]">Extract data from <span className="text-[#2563eb]">any website</span></h1>
//           <p className="text-[16px] text-[#666]">Just paste a URL and describe what you want — AI does the rest</p>
//         </section>

//         {/* ── Input Card ── */}
//         <div className="bg-white shadow-md rounded-[16px] py-[28px] px-[20px] flex flex-col gap-[20px]">
//           <div className="flex flex-col gap-[7px]">
//             <label className="text-[13px] text-[#444] font-medium">Website URL</label>
//             <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
//               <div className="py-0 px-[12px] text-[#999] flex items-center">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
//               </div>
//               <input
//                 className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] pl-0 pr-[12px] outline-none"
//                 type="text"
//                 placeholder="https://example.com/jobs"
//                 value={url}
//                 onChange={(e) => setUrl(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleScrape()}
//               />
//             </div>
//           </div>

//           <div className="flex flex-col gap-[7px]">
//             <label className="text-[13px] text-[#444] font-medium">What to extract</label>
//             <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
//               <textarea
//                 className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] px-[14px] outline-none"
//                 placeholder="e.g. Extract all job listings with title, company, location, and salary"
//                 value={prompt}
//                 onChange={(e) => setPrompt(e.target.value)}
//                 rows={3}
//               />
//             </div>
//           </div>

//           {/* ── Deep Scrape Toggle ── */}
//           <div
//             className={`flex items-start gap-[14px] rounded-[12px] border px-[16px] py-[14px] cursor-pointer transition-all duration-200 ${
//               deepScrape
//                 ? "bg-[#eff6ff] border-[#93c5fd]"
//                 : "bg-[#fafaf8] border-[#e8e6e0]"
//             }`}
//             onClick={() => setDeepScrape((v) => !v)}
//           >
//             {/* Custom checkbox */}
//             <div
//               className={`mt-[1px] w-[18px] h-[18px] rounded-[5px] border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${
//                 deepScrape
//                   ? "bg-[#2563eb] border-[#2563eb]"
//                   : "bg-white border-[#ccc]"
//               }`}
//             >
//               {deepScrape && (
//                 <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
//                   <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                 </svg>
//               )}
//             </div>

//             <div className="flex flex-col gap-[2px]">
//               <div className="flex items-center gap-[8px]">
//                 <span className="text-[13px] font-semibold text-[#1a1a1a]">Deep Scrape</span>
//                 <span className="text-[10px] font-semibold bg-[#dbeafe] text-[#1d4ed8] px-[7px] py-[2px] rounded-[20px] uppercase tracking-[0.4px]">New</span>
//               </div>
//               <p className="text-[12px] text-[#666] leading-[1.5]">
//                 After scraping the listing page, automatically open each result's link and extract the full detail page — job description, requirements, salary, benefits, and more.
//                 <span className="text-[#f59e0b] font-medium"> Takes longer but gives much richer data.</span>
//               </p>
//             </div>
//           </div>

//           {error && (
//             <div className="error-box flex items-center gap-[8px] bg-[#fef2f2] border-1 border-[#fecaca] text-[#b91c1c] rounded-[8px] text-[13px] py-[10px] px-[14px] shadow-md">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
//               {error}
//             </div>
//           )}

//           <button
//             className={`btn-primary ${loading ? "loading" : ""}`}
//             onClick={handleScrape}
//             disabled={loading}
//           >
//             {loading ? (
//               <>
//                 <span className="spinner" />
//                 {getLoadingLabel()}
//               </>
//             ) : (
//               <>
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
//                 {deepScrape ? "Start Deep Scraping" : "Start Scraping"}
//               </>
//             )}
//           </button>

//           {/* Phase progress indicator (shown during deep scrape) */}
//           {loading && deepScrape && (
//             <div className="flex items-center gap-[10px] pt-[4px]">
//               {/* Phase 1 */}
//               <div className={`flex items-center gap-[6px] text-[12px] font-medium transition-colors ${
//                 loadingPhase === "scraping" ? "text-[#2563eb]" : "text-[#22c55e]"
//               }`}>
//                 {loadingPhase === "scraping" ? (
//                   <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#2563eb] animate-ping" />
//                 ) : (
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
//                 )}
//                 Listing page
//               </div>

//               <div className="flex-1 h-[2px] bg-[#e8e6e0] rounded-full overflow-hidden">
//                 <div className={`h-full bg-[#2563eb] rounded-full transition-all duration-700 ${
//                   loadingPhase === "deep_scraping" ? "w-full" : "w-[40%]"
//                 }`} />
//               </div>

//               {/* Phase 2 */}
//               <div className={`flex items-center gap-[6px] text-[12px] font-medium transition-colors ${
//                 loadingPhase === "deep_scraping" ? "text-[#2563eb]" : "text-[#aaa]"
//               }`}>
//                 {loadingPhase === "deep_scraping" && (
//                   <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#2563eb] animate-ping" />
//                 )}
//                 Detail pages
//               </div>
//             </div>
//           )}
//         </div>

//         {/* ── Quick Examples ── */}
//         <div className="mt-[20px]">
//           <p className="text-[12px] font-medium text-[#999] uppercase tracking-[0.5px] mb-[10px]">Try an example:</p>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[10px]">
//             {EXAMPLES.map((ex, i) => (
//               <button
//                 key={i}
//                 className="example-chip bg-white border border-[#e8e6e0] shadow-md rounded-[10px] px-[14px] py-[12px] text-left cursor-pointer flex flex-col gap-[4px] transition-all duration-[1000ms] hover:bg-[#f0f7ff] hover:border-blue-500"
//                 onClick={() => { setUrl(ex.url); setPrompt(ex.prompt); }}
//               >
//                 <span className="text-[12px] font-semibold text-[#2563eb]">{ex.url.replace("https://", "")}</span>
//                 <span className="text-[11px] text-[#888] leading-[1.4]">{ex.prompt.slice(0, 42)}…</span>
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* ── Results ── */}
//         {result && (
//           <div className="results-section" ref={resultRef}>
//             {/* Stats bar */}
//             <div className="stats-bar">
//               <div className="stat">
//                 <span className="stat-num">{result.total_found}</span>
//                 <span className="stat-label">records found</span>
//               </div>
//               <div className="stat">
//                 <span className="stat-num">{result.columns.length}</span>
//                 <span className="stat-label">columns</span>
//               </div>
//               {result.deep_scraped && (
//                 <div className="stat">
//                   <span className="stat-num" style={{ color: "#2563eb", fontSize: "11px" }}>✦ Deep</span>
//                   <span className="stat-label">enriched</span>
//                 </div>
//               )}
//               <div className="stat truncate">
//                 <span className="stat-label url-label">{result.url}</span>
//               </div>
//             </div>

//             {/* Summary */}
//             {result.summary && (
//               <div className="summary-box">
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
//                 {result.summary}
//               </div>
//             )}

//             {/* Table controls */}
//             <div className="table-controls">
//               <div className="filter-wrap">
//                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
//                 <input
//                   className="filter-input"
//                   placeholder="Filter results…"
//                   value={filter}
//                   onChange={(e) => setFilter(e.target.value)}
//                 />
//               </div>
//               <div className="download-btns">
//                 <button
//                   className="btn-download"
//                   onClick={() => downloadFile("csv")}
//                   disabled={downloadingCsv}
//                 >
//                   {downloadingCsv ? <span className="spinner-sm" /> : (
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
//                   )}
//                   CSV
//                 </button>
//                 <button
//                   className="btn-download"
//                   onClick={() => downloadFile("json")}
//                   disabled={downloadingJson}
//                 >
//                   {downloadingJson ? <span className="spinner-sm" /> : (
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
//                   )}
//                   JSON
//                 </button>
//                 <button
//                   className="btn-download"
//                   onClick={sendToAirtable}
//                   disabled={sendingAirtable}
//                 >
//                   {sendingAirtable ? <span className="spinner-sm" /> : "Send to Airtable"}
//                 </button>
//               </div>
//             </div>

//             {/* Data table */}
//             <div className="table-wrap">
//               {filteredRows.length === 0 ? (
//                 <div className="empty-state">No records match your filter.</div>
//               ) : (
//                 <table className="data-table">
//                   <thead>
//                     <tr>
//                       <th className="row-num">#</th>
//                       {result.columns.map((col) => (
//                         <th key={col}>{col.replace(/_/g, " ")}</th>
//                       ))}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {filteredRows.map((row, i) => (
//                       <tr key={i}>
//                         <td className="row-num muted">{i + 1}</td>
//                         {result.columns.map((col) => (
//                           <td key={col}>
//                             {row[col] != null ? String(row[col]) : <span className="null-val">—</span>}
//                           </td>
//                         ))}
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>

//             <p className="filter-count">
//               Showing {filteredRows.length} of {result.rows.length} records
//             </p>
//           </div>
//         )}

//         {/* ── How it works ── */}
//         {!result && !loading && (
//           <div className="mt-[48px]">
//             <h2 className="text-[20px] font-semibold text-center mb-[24px] text-[#444]">How it works</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
//               {[
//                 { num: "1", icon: "🔗", title: "Paste any URL", desc: "Works on job boards, e-commerce, news sites, directories, and more." },
//                 { num: "2", icon: "✍️", title: "Describe what you want", desc: "Plain English. 'Extract job titles and salaries' or 'Get all product names and prices'." },
//                 { num: "3", icon: "🤖", title: "AI extracts the data", desc: "GPT reads the page and intelligently identifies the structured information you need." },
//                 { num: "4", icon: "⬇️", title: "Download CSV or JSON", desc: "Get your clean, structured data instantly in your preferred format." },
//               ].map((step) => (
//                 <div className="bg-white shadow-md rounded-[12px] p-[20px] text-center" key={step.num}>
//                   <div className="text-[28px] mb-[10px]">{step.icon}</div>
//                   <h3 className="text-[14px] font-semibold mb-[6px]">{step.title}</h3>
//                   <p className="text-[12px] text-[#888] leading-normal">{step.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </main>

//       <footer className="bg-white border-t border-[#e8e6e0] text-center p-[16px] text-[12px] text-black">
//         Discover opportunities faster with AI-powered job scraping
//       </footer>
//     </div>
//   );
// }

// import React, { useState, useRef, useEffect } from "react";

// const API = "http://127.0.0.1:5000/api";

// const EXAMPLES = [
//   { url: "https://news.ycombinator.com", prompt: "Extract all post titles, links, points, and comment counts" },
//   { url: "https://quotes.toscrape.com", prompt: "Extract all quotes, author names, and tags" },
//   { url: "https://books.toscrape.com", prompt: "Extract book titles, prices, star ratings, and availability" },
//   { url: "https://jobs.lever.co/anthropic", prompt: "Extract all job titles, departments, and locations" },
// ];

// const DEFAULT_JOB_PROMPT =
//   "Extract all job listings from this page. For each job extract: title, link, location, department, employment_type, salary (if shown).";

// // ─── Tab header ───────────────────────────────────────────────────────────────
// function TabBar({ active, onChange }) {
//   return (
//     <div className="flex gap-0 mb-[28px] bg-[#f5f4f0] rounded-[12px] p-[4px]">
//       {[
//         { id: "manual", label: "🔗 Manual URL" },
//         { id: "airtable", label: "📋 From Airtable" },
//       ].map((tab) => (
//         <button
//           key={tab.id}
//           onClick={() => onChange(tab.id)}
//           className={`flex-1 py-[9px] px-[16px] rounded-[9px] text-[13px] font-semibold transition-all duration-150 border-none cursor-pointer ${
//             active === tab.id
//               ? "bg-white shadow text-[#1a1a1a]"
//               : "bg-transparent text-[#888] hover:text-[#444]"
//           }`}
//         >
//           {tab.label}
//         </button>
//       ))}
//     </div>
//   );
// }

// // ─── Status badge ─────────────────────────────────────────────────────────────
// function StatusBadge({ entry }) {
//   if (entry.error)
//     return (
//       <span className="text-[11px] font-semibold text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] px-[8px] py-[2px] rounded-full">
//         Error
//       </span>
//     );
//   if (entry.jobs_found === 0)
//     return (
//       <span className="text-[11px] font-semibold text-[#92400e] bg-[#fffbeb] border border-[#fde68a] px-[8px] py-[2px] rounded-full">
//         No jobs
//       </span>
//     );
//   return (
//     <span className="text-[11px] font-semibold text-[#166534] bg-[#f0fdf4] border border-[#bbf7d0] px-[8px] py-[2px] rounded-full">
//       ✓ {entry.inserted} inserted
//     </span>
//   );
// }

// export default function App() {
//   const [activeTab, setActiveTab] = useState("manual");

//   // ── Manual scrape state ──
//   const [url, setUrl] = useState("");
//   const [prompt, setPrompt] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [loadingPhase, setLoadingPhase] = useState("");
//   const [error, setError] = useState("");
//   const [result, setResult] = useState(null);
//   const [filter, setFilter] = useState("");
//   const [downloadingCsv, setDownloadingCsv] = useState(false);
//   const [downloadingJson, setDownloadingJson] = useState(false);
//   const [deepScrape, setDeepScrape] = useState(false);
//   const [sendingAirtable, setSendingAirtable] = useState(false);
//   const resultRef = useRef(null);

//   // ── Airtable-sourced scrape state ──
//   const [atDomains, setAtDomains] = useState([]); // preview list
//   const [atLoadingDomains, setAtLoadingDomains] = useState(false);
//   const [atDomainsError, setAtDomainsError] = useState("");
//   const [atPrompt, setAtPrompt] = useState(DEFAULT_JOB_PROMPT);
//   const [atDeepScrape, setAtDeepScrape] = useState(false);
//   const [atLimit, setAtLimit] = useState("");
//   const [atRunning, setAtRunning] = useState(false);
//   const [atResult, setAtResult] = useState(null);
//   const [atError, setAtError] = useState("");
//   const atResultRef = useRef(null);

//   // Load domains preview when switching to Airtable tab
//   useEffect(() => {
//     if (activeTab === "airtable" && atDomains.length === 0 && !atLoadingDomains) {
//       loadDomains();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [activeTab]);

//   const loadDomains = async () => {
//     setAtLoadingDomains(true);
//     setAtDomainsError("");
//     try {
//       const res = await fetch(`${API}/airtable/domains`);
//       const data = await res.json();
//       if (data.error) {
//         setAtDomainsError(data.error);
//       } else {
//         setAtDomains(data.domains || []);
//       }
//     } catch (e) {
//       setAtDomainsError("Cannot reach backend. Make sure the Python server is running.");
//     } finally {
//       setAtLoadingDomains(false);
//     }
//   };

//   const handleAirtableScrape = async () => {
//     setAtRunning(true);
//     setAtError("");
//     setAtResult(null);

//     try {
//       const res = await fetch(`${API}/scrape-from-airtable`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           prompt: atPrompt,
//           deep_scrape: atDeepScrape,
//           limit: atLimit ? parseInt(atLimit) : null,
//         }),
//       });
//       const data = await res.json();
//       if (!res.ok || data.error) {
//         setAtError(data.error || "Scraping failed");
//       } else {
//         setAtResult(data);
//         setTimeout(() => atResultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
//       }
//     } catch (e) {
//       setAtError("Cannot connect to backend. Make sure the Python server is running on port 5000.");
//     } finally {
//       setAtRunning(false);
//     }
//   };

//   // ── Manual scrape handlers ──
//   const handleScrape = async () => {
//     if (!url.trim()) { setError("Please enter a URL"); return; }
//     if (!prompt.trim()) { setError("Please describe what to scrape"); return; }

//     setLoading(true);
//     setLoadingPhase("scraping");
//     setError("");
//     setResult(null);

//     if (deepScrape) {
//       setTimeout(() => setLoadingPhase("deep_scraping"), 8000);
//     }

//     try {
//       const res = await fetch(`${API}/scrape`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ url: url.trim(), prompt: prompt.trim(), deep_scrape: deepScrape }),
//       });
//       const data = await res.json();

//       if (!res.ok || data.error) {
//         setError(data.error || "Scraping failed");
//       } else {
//         setResult(data);
//         setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
//       }
//     } catch (e) {
//       setError("Cannot connect to backend. Make sure the Python server is running on port 5000.");
//     } finally {
//       setLoading(false);
//       setLoadingPhase("");
//     }
//   };

//   const downloadFile = async (format) => {
//     if (!result) return;
//     const setter = format === "csv" ? setDownloadingCsv : setDownloadingJson;
//     setter(true);
//     try {
//       const res = await fetch(`${API}/download/${format}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ columns: result.columns, rows: result.rows }),
//       });
//       const blob = await res.blob();
//       const link = document.createElement("a");
//       link.href = URL.createObjectURL(blob);
//       link.download = `scraped_data.${format}`;
//       link.click();
//     } catch (e) {
//       setError("Download failed");
//     } finally {
//       setter(false);
//     }
//   };

//   const filteredRows = result?.rows?.filter((row) => {
//     if (!filter) return true;
//     return Object.values(row).some((v) =>
//       String(v).toLowerCase().includes(filter.toLowerCase())
//     );
//   }) || [];

//   const sendToAirtable = async () => {
//     if (!result?.rows?.length) { setError("No data to send"); return; }
//     const tableName = `Scrape_${new URL(url).hostname.replace("www.", "")}_${Date.now()}`;
//     setSendingAirtable(true);
//     setError("");
//     try {
//       const res = await fetch(`${API}/airtable/push`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ rows: result.rows, columns: result.columns, table_name: tableName }),
//       });
//       const data = await res.json();
//       if (!res.ok || data.error) {
//         setError(data.error || "Failed to send to Airtable");
//       } else {
//         alert(`✅ Created table "${data.table}" with ${data.inserted} rows in Airtable!`);
//       }
//     } catch (e) {
//       setError("Airtable request failed");
//     } finally {
//       setSendingAirtable(false);
//     }
//   };

//   const getLoadingLabel = () => {
//     if (loadingPhase === "deep_scraping") return "Deep scraping detail pages…";
//     return "Scraping with AI…";
//   };

//   return (
//     <div className="flex flex-col min-h-[100vh]">
//       {/* ── Header ── */}
//       <header className="bg-white border-1 border-[#e8e6e0] sticky top-0 z-50 flex items-center justify-between py-[15px] px-[24px]">
//         <div className="flex items-center gap-[10px]">
//           <div className="w-[34px] h-[34px] bg-[#1a1a1a] rounded-[8px] flex items-center justify-center text-white">
//             <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//               <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//           <span className="text-[17px] font-semibold tracking-[-0.3px]">ScraperAI</span>
//         </div>
//         <div className="text-[11px] font-medium bg-[#e8f5e9] text-[#2e7d32] px-[10px] py-[3px] rounded-[20px] border border-[#c8e6c9]">AI-Powered</div>
//       </header>

//       <main className="max-w-[840px] mx-auto w-full flex-1 pt-[40px] pb-[80px] px-[20px] md:px-[24px]">
//         {/* ── Hero ── */}
//         <section className="text-center mb-[32px]">
//           <h1 className="text-[38px] font-bold mb-[10px] tracking-[-1px] leading-[1.15]">
//             Extract data from <span className="text-[#2563eb]">any website</span>
//           </h1>
//           <p className="text-[16px] text-[#666]">Just paste a URL and describe what you want — AI does the rest</p>
//         </section>

//         {/* ── Tab switcher ── */}
//         <TabBar active={activeTab} onChange={setActiveTab} />

//         {/* ══════════════════════════════════════════════════════════════
//             TAB 1 — MANUAL SCRAPE
//         ══════════════════════════════════════════════════════════════ */}
//         {activeTab === "manual" && (
//           <>
//             <div className="bg-white shadow-md rounded-[16px] py-[28px] px-[20px] flex flex-col gap-[20px]">
//               {/* URL */}
//               <div className="flex flex-col gap-[7px]">
//                 <label className="text-[13px] text-[#444] font-medium">Website URL</label>
//                 <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
//                   <div className="py-0 px-[12px] text-[#999] flex items-center">
//                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
//                   </div>
//                   <input
//                     className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] pl-0 pr-[12px] outline-none"
//                     type="text"
//                     placeholder="https://example.com/jobs"
//                     value={url}
//                     onChange={(e) => setUrl(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && handleScrape()}
//                   />
//                 </div>
//               </div>

//               {/* Prompt */}
//               <div className="flex flex-col gap-[7px]">
//                 <label className="text-[13px] text-[#444] font-medium">What to extract</label>
//                 <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
//                   <textarea
//                     className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] px-[14px] outline-none"
//                     placeholder="e.g. Extract all job listings with title, company, location, and salary"
//                     value={prompt}
//                     onChange={(e) => setPrompt(e.target.value)}
//                     rows={3}
//                   />
//                 </div>
//               </div>

//               {/* Deep Scrape toggle */}
//               <div
//                 className={`flex items-start gap-[14px] rounded-[12px] border px-[16px] py-[14px] cursor-pointer transition-all duration-200 ${
//                   deepScrape ? "bg-[#eff6ff] border-[#93c5fd]" : "bg-[#fafaf8] border-[#e8e6e0]"
//                 }`}
//                 onClick={() => setDeepScrape((v) => !v)}
//               >
//                 <div className={`mt-[1px] w-[18px] h-[18px] rounded-[5px] border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${deepScrape ? "bg-[#2563eb] border-[#2563eb]" : "bg-white border-[#ccc]"}`}>
//                   {deepScrape && (
//                     <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
//                       <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                   )}
//                 </div>
//                 <div className="flex flex-col gap-[2px]">
//                   <div className="flex items-center gap-[8px]">
//                     <span className="text-[13px] font-semibold text-[#1a1a1a]">Deep Scrape</span>
//                     <span className="text-[10px] font-semibold bg-[#dbeafe] text-[#1d4ed8] px-[7px] py-[2px] rounded-[20px] uppercase tracking-[0.4px]">New</span>
//                   </div>
//                   <p className="text-[12px] text-[#666] leading-[1.5]">
//                     After scraping the listing page, automatically open each result's link and extract the full detail page.
//                     <span className="text-[#f59e0b] font-medium"> Takes longer but gives much richer data.</span>
//                   </p>
//                 </div>
//               </div>

//               {error && (
//                 <div className="error-box flex items-center gap-[8px] bg-[#fef2f2] border-1 border-[#fecaca] text-[#b91c1c] rounded-[8px] text-[13px] py-[10px] px-[14px] shadow-md">
//                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
//                   {error}
//                 </div>
//               )}

//               <button className={`btn-primary ${loading ? "loading" : ""}`} onClick={handleScrape} disabled={loading}>
//                 {loading ? (
//                   <><span className="spinner" />{getLoadingLabel()}</>
//                 ) : (
//                   <>
//                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
//                     {deepScrape ? "Start Deep Scraping" : "Start Scraping"}
//                   </>
//                 )}
//               </button>

//               {loading && deepScrape && (
//                 <div className="flex items-center gap-[10px] pt-[4px]">
//                   <div className={`flex items-center gap-[6px] text-[12px] font-medium ${loadingPhase === "scraping" ? "text-[#2563eb]" : "text-[#22c55e]"}`}>
//                     {loadingPhase === "scraping"
//                       ? <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#2563eb] animate-ping" />
//                       : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>}
//                     Listing page
//                   </div>
//                   <div className="flex-1 h-[2px] bg-[#e8e6e0] rounded-full overflow-hidden">
//                     <div className={`h-full bg-[#2563eb] rounded-full transition-all duration-700 ${loadingPhase === "deep_scraping" ? "w-full" : "w-[40%]"}`} />
//                   </div>
//                   <div className={`flex items-center gap-[6px] text-[12px] font-medium ${loadingPhase === "deep_scraping" ? "text-[#2563eb]" : "text-[#aaa]"}`}>
//                     {loadingPhase === "deep_scraping" && <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#2563eb] animate-ping" />}
//                     Detail pages
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Quick Examples */}
//             <div className="mt-[20px]">
//               <p className="text-[12px] font-medium text-[#999] uppercase tracking-[0.5px] mb-[10px]">Try an example:</p>
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[10px]">
//                 {EXAMPLES.map((ex, i) => (
//                   <button
//                     key={i}
//                     className="example-chip bg-white border border-[#e8e6e0] shadow-md rounded-[10px] px-[14px] py-[12px] text-left cursor-pointer flex flex-col gap-[4px] transition-all duration-[1000ms] hover:bg-[#f0f7ff] hover:border-blue-500"
//                     onClick={() => { setUrl(ex.url); setPrompt(ex.prompt); }}
//                   >
//                     <span className="text-[12px] font-semibold text-[#2563eb]">{ex.url.replace("https://", "")}</span>
//                     <span className="text-[11px] text-[#888] leading-[1.4]">{ex.prompt.slice(0, 42)}…</span>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Results */}
//             {result && (
//               <div className="results-section" ref={resultRef}>
//                 <div className="stats-bar">
//                   <div className="stat"><span className="stat-num">{result.total_found}</span><span className="stat-label">records found</span></div>
//                   <div className="stat"><span className="stat-num">{result.columns.length}</span><span className="stat-label">columns</span></div>
//                   {result.deep_scraped && (
//                     <div className="stat"><span className="stat-num" style={{ color: "#2563eb", fontSize: "11px" }}>✦ Deep</span><span className="stat-label">enriched</span></div>
//                   )}
//                   <div className="stat truncate"><span className="stat-label url-label">{result.url}</span></div>
//                 </div>

//                 {result.summary && (
//                   <div className="summary-box">
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
//                     {result.summary}
//                   </div>
//                 )}

//                 <div className="table-controls">
//                   <div className="filter-wrap">
//                     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
//                     <input className="filter-input" placeholder="Filter results…" value={filter} onChange={(e) => setFilter(e.target.value)} />
//                   </div>
//                   <div className="download-btns">
//                     <button className="btn-download" onClick={() => downloadFile("csv")} disabled={downloadingCsv}>
//                       {downloadingCsv ? <span className="spinner-sm" /> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>}
//                       CSV
//                     </button>
//                     <button className="btn-download" onClick={() => downloadFile("json")} disabled={downloadingJson}>
//                       {downloadingJson ? <span className="spinner-sm" /> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>}
//                       JSON
//                     </button>
//                     <button className="btn-download" onClick={sendToAirtable} disabled={sendingAirtable}>
//                       {sendingAirtable ? <span className="spinner-sm" /> : "Send to Airtable"}
//                     </button>
//                   </div>
//                 </div>

//                 <div className="table-wrap">
//                   {filteredRows.length === 0 ? (
//                     <div className="empty-state">No records match your filter.</div>
//                   ) : (
//                     <table className="data-table">
//                       <thead>
//                         <tr>
//                           <th className="row-num">#</th>
//                           {result.columns.map((col) => <th key={col}>{col.replace(/_/g, " ")}</th>)}
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {filteredRows.map((row, i) => (
//                           <tr key={i}>
//                             <td className="row-num muted">{i + 1}</td>
//                             {result.columns.map((col) => (
//                               <td key={col}>{row[col] != null ? String(row[col]) : <span className="null-val">—</span>}</td>
//                             ))}
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   )}
//                 </div>
//                 <p className="filter-count">Showing {filteredRows.length} of {result.rows.length} records</p>
//               </div>
//             )}
//           </>
//         )}

//         {/* ══════════════════════════════════════════════════════════════
//             TAB 2 — FROM AIRTABLE
//         ══════════════════════════════════════════════════════════════ */}
//         {activeTab === "airtable" && (
//           <>
//             <div className="bg-white shadow-md rounded-[16px] py-[28px] px-[20px] flex flex-col gap-[20px]">

//               {/* Domain preview panel */}
//               <div className="flex flex-col gap-[10px]">
//                 <div className="flex items-center justify-between">
//                   <label className="text-[13px] text-[#444] font-medium">
//                     Domains from <span className="text-[#2563eb]"> Websites &amp; Jobs</span>
//                   </label>
//                   <button
//                     onClick={loadDomains}
//                     disabled={atLoadingDomains}
//                     className="text-[12px] text-[#2563eb] bg-[#eff6ff] border border-[#bfdbfe] px-[10px] py-[4px] rounded-[6px] cursor-pointer hover:bg-[#dbeafe] transition-colors"
//                   >
//                     {atLoadingDomains ? "Refreshing…" : "↻ Refresh"}
//                   </button>
//                 </div>

//                 {atDomainsError && (
//                   <div className="text-[12px] text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] rounded-[8px] px-[12px] py-[8px]">
//                     {atDomainsError}
//                   </div>
//                 )}

//                 {atLoadingDomains ? (
//                   <div className="text-[13px] text-[#888] py-[10px] flex items-center gap-[8px]">
//                     <span className="spinner-sm" /> Loading domains…
//                   </div>
//                 ) : atDomains.length > 0 ? (
//                   <div className="max-h-[180px] overflow-y-auto rounded-[10px] border border-[#e8e6e0] bg-[#fafaf8]">
//                     {atDomains.map((rec, i) => (
//                       <div
//                         key={rec.record_id}
//                         className={`flex items-center justify-between px-[14px] py-[9px] text-[13px] ${
//                           i < atDomains.length - 1 ? "border-b border-[#f0eee8]" : ""
//                         }`}
//                       >
//                         <span className="font-medium text-[#1a1a1a] truncate max-w-[200px]">{rec.name}</span>
//                         <span className="text-[#2563eb] text-[11px] truncate max-w-[220px]">{rec.domain}</span>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="text-[13px] text-[#aaa] py-[8px]">No domains loaded yet.</div>
//                 )}

//                 <p className="text-[11px] text-[#999]">
//                   {atDomains.length} domain{atDomains.length !== 1 ? "s" : ""} found — jobs will be written to the <strong>JobListings</strong> table.
//                 </p>
//               </div>

//               {/* Divider */}
//               <hr className="border-[#f0eee8]" />

//               {/* Extraction prompt */}
//               <div className="flex flex-col gap-[7px]">
//                 <label className="text-[13px] text-[#444] font-medium">Extraction prompt</label>
//                 <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
//                   <textarea
//                     className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] px-[14px] outline-none"
//                     value={atPrompt}
//                     onChange={(e) => setAtPrompt(e.target.value)}
//                     rows={3}
//                   />
//                 </div>
//               </div>

//               {/* Options row */}
//               <div className="flex flex-wrap items-center gap-[16px]">
//                 {/* Deep scrape toggle */}
//                 <div
//                   className={`flex items-center gap-[10px] rounded-[10px] border px-[14px] py-[10px] cursor-pointer transition-all duration-200 flex-1 min-w-[220px] ${
//                     atDeepScrape ? "bg-[#eff6ff] border-[#93c5fd]" : "bg-[#fafaf8] border-[#e8e6e0]"
//                   }`}
//                   onClick={() => setAtDeepScrape((v) => !v)}
//                 >
//                   <div className={`w-[16px] h-[16px] rounded-[4px] border-2 flex items-center justify-center flex-shrink-0 ${atDeepScrape ? "bg-[#2563eb] border-[#2563eb]" : "bg-white border-[#ccc]"}`}>
//                     {atDeepScrape && (
//                       <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
//                         <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                       </svg>
//                     )}
//                   </div>
//                   <div>
//                     <span className="text-[12px] font-semibold text-[#1a1a1a]">Deep Scrape each job</span>
//                     <p className="text-[11px] text-[#888]">Visit detail pages for richer data</p>
//                   </div>
//                 </div>

//                 {/* Limit input */}
//                 <div className="flex flex-col gap-[4px]">
//                   <label className="text-[11px] text-[#888] font-medium uppercase tracking-[0.4px]">Limit (optional)</label>
//                   <input
//                     type="number"
//                     min="1"
//                     placeholder="All"
//                     value={atLimit}
//                     onChange={(e) => setAtLimit(e.target.value)}
//                     className="w-[80px] border border-[#e8e6e0] rounded-[8px] bg-[#fafaf8] px-[10px] py-[7px] text-[13px] text-[#1a1a1a] outline-none focus:border-blue-400"
//                   />
//                 </div>
//               </div>

//               {atError && (
//                 <div className="flex items-center gap-[8px] bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] rounded-[8px] text-[13px] py-[10px] px-[14px]">
//                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
//                   {atError}
//                 </div>
//               )}

//               <button
//                 className={`btn-primary ${atRunning ? "loading" : ""}`}
//                 onClick={handleAirtableScrape}
//                 disabled={atRunning || atDomains.length === 0}
//               >
//                 {atRunning ? (
//                   <><span className="spinner" />Scraping {atLimit || atDomains.length} domains & filling JobListings…</>
//                 ) : (
//                   <>
//                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                       <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
//                       <polyline points="22 4 12 14.01 9 11.01" />
//                     </svg>
//                     Scrape {atLimit ? `first ${atLimit}` : "all"} domain{(!atLimit || parseInt(atLimit) > 1) ? "s" : ""} → JobListings
//                   </>
//                 )}
//               </button>
//             </div>

//             {/* Airtable run results */}
//             {atResult && (
//               <div className="results-section" ref={atResultRef}>
//                 {/* Summary stats */}
//                 <div className="stats-bar">
//                   <div className="stat"><span className="stat-num">{atResult.domains_processed}</span><span className="stat-label">domains</span></div>
//                   <div className="stat"><span className="stat-num">{atResult.total_jobs_found}</span><span className="stat-label">jobs found</span></div>
//                   <div className="stat"><span className="stat-num" style={{ color: "#166534" }}>{atResult.total_inserted}</span><span className="stat-label">inserted</span></div>
//                   {atResult.errors_count > 0 && (
//                     <div className="stat"><span className="stat-num" style={{ color: "#b91c1c" }}>{atResult.errors_count}</span><span className="stat-label">errors</span></div>
//                   )}
//                 </div>

//                 <div className="summary-box" style={{ background: "#f0fdf4", borderColor: "#bbf7d0", color: "#166534" }}>
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
//                   Done! {atResult.total_inserted} job{atResult.total_inserted !== 1 ? "s" : ""} written to your <strong>JobListings</strong> table in Airtable.
//                 </div>

//                 {/* Per-domain breakdown */}
//                 <div className="table-wrap">
//                   <table className="data-table">
//                     <thead>
//                       <tr>
//                         <th className="row-num">#</th>
//                         <th>Company</th>
//                         <th>Domain</th>
//                         <th>Jobs page</th>
//                         <th>Found</th>
//                         <th>Inserted</th>
//                         <th>Status</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {atResult.results.map((entry, i) => (
//                         <tr key={i}>
//                           <td className="row-num muted">{i + 1}</td>
//                           <td><strong>{entry.company}</strong></td>
//                           <td className="text-[#2563eb] text-[11px]">{entry.domain}</td>
//                           <td className="text-[11px] text-[#666]">{entry.jobs_url || "—"}</td>
//                           <td>{entry.jobs_found}</td>
//                           <td>{entry.inserted}</td>
//                           <td><StatusBadge entry={entry} /></td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* How it works — only when no result */}
//             {!atResult && !atRunning && (
//               <div className="mt-[36px]">
//                 <h2 className="text-[16px] font-semibold text-center mb-[20px] text-[#444]">How Airtable mode works</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px]">
//                   {[
//                     { icon: "📋", title: "Reads your Airtable", desc: "Pulls all domains from the \"Company Domain\" field in \"Live Client Websites & Jobs\"." },
//                     { icon: "🤖", title: "AI scrapes each site", desc: "Visits each domain, auto-detects the careers/jobs page, and extracts job listings." },
//                     { icon: "✅", title: "Fills JobListings", desc: "Every job is pushed straight into your existing JobListings table with company metadata." },
//                   ].map((step) => (
//                     <div className="bg-white shadow-md rounded-[12px] p-[20px] text-center" key={step.title}>
//                       <div className="text-[28px] mb-[10px]">{step.icon}</div>
//                       <h3 className="text-[14px] font-semibold mb-[6px]">{step.title}</h3>
//                       <p className="text-[12px] text-[#888] leading-normal">{step.desc}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </>
//         )}

//         {/* ── How it works (Manual tab, no result) ── */}
//         {activeTab === "manual" && !result && !loading && (
//           <div className="mt-[48px]">
//             <h2 className="text-[20px] font-semibold text-center mb-[24px] text-[#444]">How it works</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
//               {[
//                 { num: "1", icon: "🔗", title: "Paste any URL", desc: "Works on job boards, e-commerce, news sites, directories, and more." },
//                 { num: "2", icon: "✍️", title: "Describe what you want", desc: "Plain English. 'Extract job titles and salaries' or 'Get all product names and prices'." },
//                 { num: "3", icon: "🤖", title: "AI extracts the data", desc: "GPT reads the page and intelligently identifies the structured information you need." },
//                 { num: "4", icon: "⬇️", title: "Download CSV or JSON", desc: "Get your clean, structured data instantly in your preferred format." },
//               ].map((step) => (
//                 <div className="bg-white shadow-md rounded-[12px] p-[20px] text-center" key={step.num}>
//                   <div className="text-[28px] mb-[10px]">{step.icon}</div>
//                   <h3 className="text-[14px] font-semibold mb-[6px]">{step.title}</h3>
//                   <p className="text-[12px] text-[#888] leading-normal">{step.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </main>

//       <footer className="bg-white border-t border-[#e8e6e0] text-center p-[16px] text-[12px] text-black">
//         Discover opportunities faster with AI-powered job scraping
//       </footer>
//     </div>
//   );
// }


import React, { useState, useRef, useEffect } from "react";

const API = "http://152.53.152.204:5000/api";
// const API = "http://192.168.1.25:5001/api";

const EXAMPLES = [
  { url: "https://news.ycombinator.com", prompt: "Extract all post titles, links, points, and comment counts" },
  { url: "https://quotes.toscrape.com", prompt: "Extract all quotes, author names, and tags" },
  { url: "https://books.toscrape.com", prompt: "Extract book titles, prices, star ratings, and availability" },
  { url: "https://jobs.lever.co/anthropic", prompt: "Extract all job titles, departments, and locations" },
];

const DEFAULT_JOB_PROMPT =
  "Extract all job listings from this page. For each job extract: title, link, location, department, employment_type, salary (if shown).";

// ─── Tab header ───────────────────────────────────────────────────────────────
function TabBar({ active, onChange }) {
  return (
    <div className="flex gap-0 mb-[28px] bg-[#f5f4f0] rounded-[12px] p-[4px]">
      {[
        { id: "manual", label: "🔗 Manual URL" },
        { id: "airtable", label: "📋 From Airtable" },
      ].map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex-1 py-[9px] px-[16px] rounded-[9px] text-[13px] font-semibold transition-all duration-150 border-none cursor-pointer ${active === tab.id
            ? "bg-white shadow text-[#1a1a1a]"
            : "bg-transparent text-[#888] hover:text-[#444]"
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ─── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ entry }) {
  if (entry.error)
    return (
      <span className="text-[11px] font-semibold text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] px-[8px] py-[2px] rounded-full">
        Error
      </span>
    );
  if (entry.jobs_found === 0)
    return (
      <span className="text-[11px] font-semibold text-[#92400e] bg-[#fffbeb] border border-[#fde68a] px-[8px] py-[2px] rounded-full">
        No jobs
      </span>
    );
  return (
    <span className="text-[11px] font-semibold text-[#166534] bg-[#f0fdf4] border border-[#bbf7d0] px-[8px] py-[2px] rounded-full">
      ✓ {entry.inserted} inserted
    </span>
  );
}

// ─── Domain Detail Modal ──────────────────────────────────────────────────────
function DomainModal({ entry, onClose }) {
  if (!entry) return null;

  const hasError = !!entry.error;
  const hasJobs = entry.jobs_found > 0;

  // Mock rows for display — in real flow, backend would return per-domain rows.
  // We show what we know from the entry object.
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-[16px]"
      style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="bg-white rounded-[18px] shadow-2xl w-full max-w-[680px] max-h-[85vh] flex flex-col overflow-hidden"
        style={{ animation: "modalIn 0.18s ease" }}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-[24px] pt-[22px] pb-[16px] border-b border-[#f0eee8]">
          <div className="flex flex-col gap-[4px]">
            <div className="flex items-center gap-[10px]">
              <div className="w-[36px] h-[36px] rounded-[10px] bg-[#f5f4f0] flex items-center justify-center text-[18px]">
                🏢
              </div>
              <div>
                <h2 className="text-[16px] font-bold text-[#1a1a1a] leading-tight">{entry.company}</h2>
                <a
                  href={entry.domain}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] text-[#2563eb] hover:underline"
                >
                  {entry.domain}
                </a>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-[30px] h-[30px] rounded-full bg-[#f5f4f0] hover:bg-[#e8e6e0] flex items-center justify-center border-none cursor-pointer text-[#666] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-0 px-[24px] py-[14px] border-b border-[#f0eee8] bg-[#fafaf8]">
          <div className="flex-1 flex flex-col items-center gap-[2px]">
            <span className="text-[20px] font-bold text-[#1a1a1a]">{entry.jobs_found}</span>
            <span className="text-[11px] text-[#888]">Jobs Found</span>
          </div>
          <div className="w-[1px] h-[32px] bg-[#e8e6e0]" />
          <div className="flex-1 flex flex-col items-center gap-[2px]">
            <span className="text-[20px] font-bold text-[#166534]">{entry.inserted}</span>
            <span className="text-[11px] text-[#888]">Inserted</span>
          </div>
          <div className="w-[1px] h-[32px] bg-[#e8e6e0]" />
          <div className="flex-1 flex flex-col items-center gap-[2px]">
            <span className="text-[11px] font-semibold text-[#444] truncate max-w-[140px] text-center">
              {entry.jobs_url || entry.domain}
            </span>
            <span className="text-[11px] text-[#888]">Jobs Page</span>
          </div>
          <div className="w-[1px] h-[32px] bg-[#e8e6e0]" />
          <div className="flex-1 flex flex-col items-center gap-[2px]">
            <StatusBadge entry={entry} />
            <span className="text-[11px] text-[#888]">Status</span>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-[24px] py-[20px] flex flex-col gap-[16px]">

          {/* ── Error section ── */}
          {hasError && (
            <div className="rounded-[12px] border border-[#fecaca] bg-[#fef2f2] ">
              <div className="flex items-center gap-[8px] px-[16px] py-[12px] border-b border-[#fecaca] bg-[#fff5f5]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                <span className="text-[13px] font-semibold text-[#b91c1c]">Scraping Error</span>
                <span className="ml-auto text-[11px] text-[#ef4444] bg-[#fee2e2] px-[8px] py-[2px] rounded-full font-medium">
                  Logged to Airtable
                </span>
              </div>
              <div className="px-[16px] py-[14px]">
                <p className="text-[12px] text-[#7f1d1d] font-mono leading-[1.6] break-all whitespace-pre-wrap">
                  {entry.error}
                </p>
              </div>
            </div>
          )}

          {/* ── No jobs found ── */}
          {!hasError && !hasJobs && (
            <div className="rounded-[12px] border border-[#fde68a] bg-[#fffbeb] px-[16px] py-[14px] flex items-center gap-[10px]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#92400e" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
              </svg>
              <p className="text-[13px] text-[#92400e]">
                No job listings were found on this page. The careers page may require login, use a different URL pattern, or have no open positions.
              </p>
            </div>
          )}

          {/* ── Success section ── */}
          {hasJobs && !hasError && (
            <div className="rounded-[12px] border border-[#bbf7d0] bg-[#f0fdf4] px-[16px] py-[14px] flex items-center gap-[10px]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <p className="text-[13px] text-[#166534]">
                <strong>{entry.jobs_found}</strong> jobs scraped and <strong>{entry.inserted}</strong> successfully inserted into Airtable.
              </p>
            </div>
          )}

          {/* ── Jobs URL info ── */}
          {entry.jobs_url && (
            <div className="flex items-center gap-[10px] rounded-[10px] border border-[#e8e6e0] bg-[#fafaf8] px-[14px] py-[10px]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span className="text-[12px] text-[#444]">Scraped from:</span>
              <a
                href={entry.jobs_url}
                target="_blank"
                rel="noreferrer"
                className="text-[12px] text-[#2563eb] hover:underline truncate"
              >
                {entry.jobs_url}
              </a>
            </div>
          )}

          {/* ── Summary table of what was extracted ── */}
          <div className="rounded-[12px] border border-[#e8e6e0]">
            <div className="px-[16px] py-[0px] bg-[#f5f4f0] border-b border-[#e8e6e0]">
              <span className="text-[12px] font-semibold text-[#444] uppercase tracking-[0.5px]">Extraction Summary</span>
            </div>
            <div className="divide-y divide-[#f0eee8]">
              {[
                { label: "Company", value: entry.company },
                { label: "Domain", value: entry.domain },
                { label: "Jobs Page URL", value: entry.jobs_url || "—" },
                { label: "Jobs Found", value: entry.jobs_found },
                { label: "Records Inserted", value: entry.inserted },
                { label: "Status", value: entry.error ? "Failed" : entry.jobs_found === 0 ? "No listings" : "Success" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center px-[16px] py-[10px] gap-[16px]">
                  <span className="text-[12px] text-[#888] w-[140px] flex-shrink-0">{label}</span>
                  <span className="text-[12px] text-[#1a1a1a] font-medium break-all">{String(value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-[24px] py-[16px] border-t border-[#f0eee8] flex items-center justify-between bg-[#fafaf8]">
          <span className="text-[11px] text-[#aaa]">
            {hasError ? "Error has been logged to Airtable → Errors table" : hasJobs ? "Data saved to Airtable → JobListings" : "No data to save"}
          </span>
          <button
            onClick={onClose}
            className="px-[16px] py-[8px] bg-[#1a1a1a] text-white text-[13px] font-semibold rounded-[8px] border-none cursor-pointer hover:bg-[#333] transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.96) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("manual");

  // ── Manual scrape state ──
  const [url, setUrl] = useState("");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingPhase, setLoadingPhase] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [filter, setFilter] = useState("");
  const [downloadingCsv, setDownloadingCsv] = useState(false);
  const [downloadingJson, setDownloadingJson] = useState(false);
  const [deepScrape, setDeepScrape] = useState(false);
  const [sendingAirtable, setSendingAirtable] = useState(false);
  const resultRef = useRef(null);

  // ── Airtable-sourced scrape state ──
  const [atDomains, setAtDomains] = useState([]);
  const [atLoadingDomains, setAtLoadingDomains] = useState(false);
  const [atDomainsError, setAtDomainsError] = useState("");
  const [atPrompt, setAtPrompt] = useState(DEFAULT_JOB_PROMPT);
  const [atDeepScrape, setAtDeepScrape] = useState(false);
  const [atLimit, setAtLimit] = useState("");
  const [atRunning, setAtRunning] = useState(false);
  const [atResult, setAtResult] = useState(null);
  const [atError, setAtError] = useState("");
  const atResultRef = useRef(null);

  // ── Modal state ──
  const [modalEntry, setModalEntry] = useState(null);

  useEffect(() => {
    if (activeTab === "airtable" && atDomains.length === 0 && !atLoadingDomains) {
      loadDomains();
    }
  }, [activeTab]);

  // Close modal on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") setModalEntry(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const loadDomains = async () => {
    setAtLoadingDomains(true);
    setAtDomainsError("");
    try {
      const res = await fetch(`${API}/airtable/domains`);
      const data = await res.json();
      if (data.error) setAtDomainsError(data.error);
      else setAtDomains(data.domains || []);
    } catch (e) {
      setAtDomainsError("Cannot reach backend. Make sure the Python server is running.");
    } finally {
      setAtLoadingDomains(false);
    }
  };

  const handleAirtableScrape = async () => {
    setAtRunning(true);
    setAtError("");
    setAtResult(null);
    try {
      const res = await fetch(`${API}/scrape-from-airtable`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: atPrompt,
          deep_scrape: atDeepScrape,
          limit: atLimit ? parseInt(atLimit) : null,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) setAtError(data.error || "Scraping failed");
      else {
        setAtResult(data);
        setTimeout(() => atResultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
      }
    } catch (e) {
      setAtError("Cannot connect to backend. Make sure the Python server is running on port 5000.");
    } finally {
      setAtRunning(false);
    }
  };

  const handleScrape = async () => {
    if (!url.trim()) { setError("Please enter a URL"); return; }
    if (!prompt.trim()) { setError("Please describe what to scrape"); return; }
    setLoading(true);
    setLoadingPhase("scraping");
    setError("");
    setResult(null);
    if (deepScrape) setTimeout(() => setLoadingPhase("deep_scraping"), 8000);
    try {
      const res = await fetch(`${API}/scrape`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim(), prompt: prompt.trim(), deep_scrape: deepScrape }),
      });
      const data = await res.json();
      if (!res.ok || data.error) setError(data.error || "Scraping failed");
      else {
        setResult(data);
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
      }
    } catch (e) {
      setError("Cannot connect to backend. Make sure the Python server is running on port 5000.");
    } finally {
      setLoading(false);
      setLoadingPhase("");
    }
  };

  const downloadFile = async (format) => {
    if (!result) return;
    const setter = format === "csv" ? setDownloadingCsv : setDownloadingJson;
    setter(true);
    try {
      const res = await fetch(`${API}/download/${format}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ columns: result.columns, rows: result.rows }),
      });
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `scraped_data.${format}`;
      link.click();
    } catch (e) {
      setError("Download failed");
    } finally {
      setter(false);
    }
  };

  const filteredRows = result?.rows?.filter((row) => {
    if (!filter) return true;
    return Object.values(row).some((v) => String(v).toLowerCase().includes(filter.toLowerCase()));
  }) || [];

  const sendToAirtable = async () => {
    if (!result?.rows?.length) { setError("No data to send"); return; }
    const tableName = `Scrape_${new URL(url).hostname.replace("www.", "")}_${Date.now()}`;
    setSendingAirtable(true);
    setError("");
    try {
      const res = await fetch(`${API}/airtable/push`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rows: result.rows, columns: result.columns, table_name: tableName }),
      });
      const data = await res.json();
      if (!res.ok || data.error) setError(data.error || "Failed to send to Airtable");
      else alert(`✅ Created table "${data.table}" with ${data.inserted} rows in Airtable!`);
    } catch (e) {
      setError("Airtable request failed");
    } finally {
      setSendingAirtable(false);
    }
  };

  const getLoadingLabel = () =>
    loadingPhase === "deep_scraping" ? "Deep scraping detail pages…" : "Scraping with AI…";

  return (
    <div className="flex flex-col min-h-[100vh]">
      {/* Modal */}
      {modalEntry && <DomainModal entry={modalEntry} onClose={() => setModalEntry(null)} />}

      {/* ── Header ── */}
      <header className="bg-white border-1 border-[#e8e6e0] sticky top-0 z-50 flex items-center justify-between py-[15px] px-[24px]">
        <div className="flex items-center gap-[10px]">
          <div className="w-[34px] h-[34px] bg-[#1a1a1a] rounded-[8px] flex items-center justify-center text-white">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-[17px] font-semibold tracking-[-0.3px]">ScraperAI</span>
        </div>
        <div className="text-[11px] font-medium bg-[#e8f5e9] text-[#2e7d32] px-[10px] py-[3px] rounded-[20px] border border-[#c8e6c9]">AI-Powered</div>
      </header>

      <main className="max-w-[840px] mx-auto w-full flex-1 pt-[40px] pb-[80px] px-[20px] md:px-[24px]">
        {/* ── Hero ── */}
        <section className="text-center mb-[32px]">
          <h1 className="text-[38px] font-bold mb-[10px] tracking-[-1px] leading-[1.15]">
            Extract data from <span className="text-[#2563eb]">any website</span>
          </h1>
          <p className="text-[16px] text-[#666]">Just paste a URL and describe what you want — AI does the rest</p>
        </section>

        <TabBar active={activeTab} onChange={setActiveTab} />

        {/* ══ TAB 1 — MANUAL ══ */}
        {activeTab === "manual" && (
          <>
            <div className="bg-white shadow-md rounded-[16px] py-[28px] px-[20px] flex flex-col gap-[20px]">
              <div className="flex flex-col gap-[7px]">
                <label className="text-[13px] text-[#444] font-medium">Website URL</label>
                <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
                  <div className="py-0 px-[12px] text-[#999] flex items-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                  </div>
                  <input
                    className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] pl-0 pr-[12px] outline-none"
                    type="text"
                    placeholder="https://example.com/jobs"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleScrape()}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[7px]">
                <label className="text-[13px] text-[#444] font-medium">What to extract</label>
                <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
                  <textarea
                    className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] px-[14px] outline-none"
                    placeholder="e.g. Extract all job listings with title, company, location, and salary"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>

              <div
                className={`flex items-start gap-[14px] rounded-[12px] border px-[16px] py-[14px] cursor-pointer transition-all duration-200 ${deepScrape ? "bg-[#eff6ff] border-[#93c5fd]" : "bg-[#fafaf8] border-[#e8e6e0]"}`}
                onClick={() => setDeepScrape((v) => !v)}
              >
                <div className={`mt-[1px] w-[18px] h-[18px] rounded-[5px] border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150 ${deepScrape ? "bg-[#2563eb] border-[#2563eb]" : "bg-white border-[#ccc]"}`}>
                  {deepScrape && <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </div>
                <div className="flex flex-col gap-[2px]">
                  <div className="flex items-center gap-[8px]">
                    <span className="text-[13px] font-semibold text-[#1a1a1a]">Deep Scrape</span>
                    <span className="text-[10px] font-semibold bg-[#dbeafe] text-[#1d4ed8] px-[7px] py-[2px] rounded-[20px] uppercase tracking-[0.4px]">New</span>
                  </div>
                  <p className="text-[12px] text-[#666] leading-[1.5]">
                    After scraping the listing page, automatically open each result's link and extract the full detail page.
                    <span className="text-[#f59e0b] font-medium"> Takes longer but gives much richer data.</span>
                  </p>
                </div>
              </div>

              {error && (
                <div className="error-box flex items-center gap-[8px] bg-[#fef2f2] border-1 border-[#fecaca] text-[#b91c1c] rounded-[8px] text-[13px] py-[10px] px-[14px] shadow-md">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
                  {error}
                </div>
              )}

              <button className={`btn-primary ${loading ? "loading" : ""}`} onClick={handleScrape} disabled={loading}>
                {loading ? (
                  <><span className="spinner" />{getLoadingLabel()}</>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                    {deepScrape ? "Start Deep Scraping" : "Start Scraping"}
                  </>
                )}
              </button>

              {loading && deepScrape && (
                <div className="flex items-center gap-[10px] pt-[4px]">
                  <div className={`flex items-center gap-[6px] text-[12px] font-medium ${loadingPhase === "scraping" ? "text-[#2563eb]" : "text-[#22c55e]"}`}>
                    {loadingPhase === "scraping"
                      ? <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#2563eb] animate-ping" />
                      : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>}
                    Listing page
                  </div>
                  <div className="flex-1 h-[2px] bg-[#e8e6e0] rounded-full overflow-hidden">
                    <div className={`h-full bg-[#2563eb] rounded-full transition-all duration-700 ${loadingPhase === "deep_scraping" ? "w-full" : "w-[40%]"}`} />
                  </div>
                  <div className={`flex items-center gap-[6px] text-[12px] font-medium ${loadingPhase === "deep_scraping" ? "text-[#2563eb]" : "text-[#aaa]"}`}>
                    {loadingPhase === "deep_scraping" && <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#2563eb] animate-ping" />}
                    Detail pages
                  </div>
                </div>
              )}
            </div>

            <div className="mt-[20px]">
              <p className="text-[12px] font-medium text-[#999] uppercase tracking-[0.5px] mb-[10px]">Try an example:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[10px]">
                {EXAMPLES.map((ex, i) => (
                  <button
                    key={i}
                    className="example-chip bg-white border border-[#e8e6e0] shadow-md rounded-[10px] px-[14px] py-[12px] text-left cursor-pointer flex flex-col gap-[4px] transition-all duration-[1000ms] hover:bg-[#f0f7ff] hover:border-blue-500"
                    onClick={() => { setUrl(ex.url); setPrompt(ex.prompt); }}
                  >
                    <span className="text-[12px] font-semibold text-[#2563eb]">{ex.url.replace("https://", "")}</span>
                    <span className="text-[11px] text-[#888] leading-[1.4]">{ex.prompt.slice(0, 42)}…</span>
                  </button>
                ))}
              </div>
            </div>

            {result && (
              <div className="results-section" ref={resultRef}>
                <div className="stats-bar">
                  <div className="stat"><span className="stat-num">{result.total_found}</span><span className="stat-label">records found</span></div>
                  <div className="stat"><span className="stat-num">{result.columns.length}</span><span className="stat-label">columns</span></div>
                  {result.deep_scraped && (
                    <div className="stat"><span className="stat-num" style={{ color: "#2563eb", fontSize: "11px" }}>✦ Deep</span><span className="stat-label">enriched</span></div>
                  )}
                  <div className="stat truncate"><span className="stat-label url-label">{result.url}</span></div>
                </div>

                {result.summary && (
                  <div className="summary-box">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
                    {result.summary}
                  </div>
                )}

                <div className="table-controls">
                  <div className="filter-wrap">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                    <input className="filter-input" placeholder="Filter results…" value={filter} onChange={(e) => setFilter(e.target.value)} />
                  </div>
                  <div className="download-btns">
                    <button className="btn-download" onClick={() => downloadFile("csv")} disabled={downloadingCsv}>
                      {downloadingCsv ? <span className="spinner-sm" /> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>}
                      CSV
                    </button>
                    <button className="btn-download" onClick={() => downloadFile("json")} disabled={downloadingJson}>
                      {downloadingJson ? <span className="spinner-sm" /> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>}
                      JSON
                    </button>
                    <button className="btn-download" onClick={sendToAirtable} disabled={sendingAirtable}>
                      {sendingAirtable ? <span className="spinner-sm" /> : "Send to Airtable"}
                    </button>
                  </div>
                </div>

                <div className="table-wrap">
                  {filteredRows.length === 0 ? (
                    <div className="empty-state">No records match your filter.</div>
                  ) : (
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th className="row-num">#</th>
                          {result.columns.map((col) => <th key={col}>{col.replace(/_/g, " ")}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRows.map((row, i) => (
                          <tr key={i}>
                            <td className="row-num muted">{i + 1}</td>
                            {result.columns.map((col) => (
                              <td key={col}>{row[col] != null ? String(row[col]) : <span className="null-val">—</span>}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
                <p className="filter-count">Showing {filteredRows.length} of {result.rows.length} records</p>
              </div>
            )}
          </>
        )}

        {/* ══ TAB 2 — FROM AIRTABLE ══ */}
        {activeTab === "airtable" && (
          <>
            <div className="bg-white shadow-md rounded-[16px] py-[28px] px-[20px] flex flex-col gap-[20px]">
              <div className="flex flex-col gap-[10px]">
                <div className="flex items-center justify-between">
                  <label className="text-[13px] text-[#444] font-medium">
                    Domains from <span className="text-[#2563eb]"> Websites &amp; Jobs</span>
                  </label>
                  <button
                    onClick={loadDomains}
                    disabled={atLoadingDomains}
                    className="text-[12px] text-[#2563eb] bg-[#eff6ff] border border-[#bfdbfe] px-[10px] py-[4px] rounded-[6px] cursor-pointer hover:bg-[#dbeafe] transition-colors"
                  >
                    {atLoadingDomains ? "Refreshing…" : "↻ Refresh"}
                  </button>
                </div>

                {atDomainsError && (
                  <div className="text-[12px] text-[#b91c1c] bg-[#fef2f2] border border-[#fecaca] rounded-[8px] px-[12px] py-[8px]">
                    {atDomainsError}
                  </div>
                )}

                {atLoadingDomains ? (
                  <div className="text-[13px] text-[#888] py-[10px] flex items-center gap-[8px]">
                    <span className="spinner-sm" /> Loading domains…
                  </div>
                ) : atDomains.length > 0 ? (
                  <div className="max-h-[180px] overflow-y-auto rounded-[10px] border border-[#e8e6e0] bg-[#fafaf8]">
                    {atDomains.map((rec, i) => (
                      <div
                        key={rec.record_id}
                        className={`flex items-center justify-between px-[14px] py-[9px] text-[13px] ${i < atDomains.length - 1 ? "border-b border-[#f0eee8]" : ""}`}
                      >
                        <span className="font-medium text-[#1a1a1a] truncate max-w-[200px]">{rec.name}</span>
                        <span className="text-[#2563eb] text-[11px] truncate max-w-[220px]">{rec.domain}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-[13px] text-[#aaa] py-[8px]">No domains loaded yet.</div>
                )}

                <p className="text-[11px] text-[#999]">
                  {atDomains.length} domain{atDomains.length !== 1 ? "s" : ""} found — jobs will be written to the <strong>JobListings</strong> table.
                </p>
              </div>

              <hr className="border-[#f0eee8]" />

              <div className="flex flex-col gap-[7px]">
                <label className="text-[13px] text-[#444] font-medium">Extraction prompt</label>
                <div className="flex items-center shadow-md rounded-[10px] bg-[#fafaf8] overflow-hidden border border-[#e8e6e0] focus-within:border-blue-500 transition-all duration-[1000ms]">
                  <textarea
                    className="w-full flex border-none bg-transparent text-[14px] text-[#1a1a1a] py-[11px] px-[14px] outline-none"
                    value={atPrompt}
                    onChange={(e) => setAtPrompt(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-[16px]">
                <div
                  className={`flex items-center gap-[10px] rounded-[10px] border px-[14px] py-[10px] cursor-pointer transition-all duration-200 flex-1 min-w-[220px] ${atDeepScrape ? "bg-[#eff6ff] border-[#93c5fd]" : "bg-[#fafaf8] border-[#e8e6e0]"}`}
                  onClick={() => setAtDeepScrape((v) => !v)}
                >
                  <div className={`w-[16px] h-[16px] rounded-[4px] border-2 flex items-center justify-center flex-shrink-0 ${atDeepScrape ? "bg-[#2563eb] border-[#2563eb]" : "bg-white border-[#ccc]"}`}>
                    {atDeepScrape && <svg width="8" height="8" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </div>
                  <div>
                    <span className="text-[12px] font-semibold text-[#1a1a1a]">Deep Scrape each job</span>
                    <p className="text-[11px] text-[#888]">Visit detail pages for richer data</p>
                  </div>
                </div>

                <div className="flex flex-col gap-[4px]">
                  <label className="text-[11px] text-[#888] font-medium uppercase tracking-[0.4px]">
                    {/* Limit (optional) */}
                    Limit (1–{atDomains.length || "?"})
                  </label>
                  <input
                    type="number"
                    min="1"
                    // 
                    max={atDomains.length || undefined}
                    placeholder="All"
                    value={atLimit}
                    // 
                    // onChange={(e) => setAtLimit(e.target.value)}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === "" || (parseInt(val) >= 1 && parseInt(val) <= atDomains.length)) {
                        setAtLimit(val);
                      }
                    }}
                    className="w-[80px] border border-[#e8e6e0] rounded-[8px] bg-[#fafaf8] px-[10px] py-[7px] text-[13px] text-[#1a1a1a] outline-none focus:border-blue-400"
                  />
                </div>
              </div>

              {atError && (
                <div className="flex items-center gap-[8px] bg-[#fef2f2] border border-[#fecaca] text-[#b91c1c] rounded-[8px] text-[13px] py-[10px] px-[14px]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
                  {atError}
                </div>
              )}

              <button
                className={`btn-primary ${atRunning ? "loading" : ""}`}
                onClick={handleAirtableScrape}
                disabled={atRunning || atDomains.length === 0}
              >
                {atRunning ? (
                  <><span className="spinner" />Scraping {atLimit || atDomains.length} domains & filling JobListings…</>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    Scrape {atLimit ? `first ${atLimit}` : "all"} domain{(!atLimit || parseInt(atLimit) > 1) ? "s" : ""} → JobListings
                  </>
                )}
              </button>
            </div>

            {/* Results table */}
            {atResult && (
              <div className="results-section" ref={atResultRef}>
                <div className="stats-bar">
                  <div className="stat"><span className="stat-num">{atResult.domains_processed}</span><span className="stat-label">domains</span></div>
                  <div className="stat"><span className="stat-num">{atResult.total_jobs_found}</span><span className="stat-label">jobs found</span></div>
                  <div className="stat"><span className="stat-num" style={{ color: "#166534" }}>{atResult.total_inserted}</span><span className="stat-label">inserted</span></div>
                  {atResult.errors_count > 0 && (
                    <div className="stat"><span className="stat-num" style={{ color: "#b91c1c" }}>{atResult.errors_count}</span><span className="stat-label">errors</span></div>
                  )}
                </div>

                <div className="summary-box" style={{ background: "#f0fdf4", borderColor: "#bbf7d0", color: "#166534" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                  Done! {atResult.total_inserted} job{atResult.total_inserted !== 1 ? "s" : ""} written to your <strong>JobListings</strong> table in Airtable.
                  {atResult.errors_count > 0 && (
                    <span className="ml-[6px] text-[#b91c1c]">· {atResult.errors_count} error{atResult.errors_count !== 1 ? "s" : ""} logged to Airtable.</span>
                  )}
                </div>

                {/* ── Hint ── */}
                <p className="text-[11px] text-[#aaa] mb-[8px] flex items-center gap-[6px]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>
                  Click any row to see details
                </p>

                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th className="row-num">#</th>
                        <th>Company</th>
                        <th>Domain</th>
                        <th>Jobs page</th>
                        <th>Found</th>
                        <th>Inserted</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {atResult.results.map((entry, i) => (
                        <tr
                          key={i}
                          onClick={() => setModalEntry(entry)}
                          className="cursor-pointer hover:bg-[#f0f7ff] transition-colors"
                          title="Click to see details"
                        >
                          <td className="row-num muted">{i + 1}</td>
                          <td><strong>{entry.company}</strong></td>
                          <td className="text-[#2563eb] text-[11px]">{entry.domain}</td>
                          <td className="text-[11px] text-[#666]">{entry.jobs_url || "—"}</td>
                          <td>{entry.jobs_found}</td>
                          <td>{entry.inserted}</td>
                          <td><StatusBadge entry={entry} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {!atResult && !atRunning && (
              <div className="mt-[36px]">
                <h2 className="text-[16px] font-semibold text-center mb-[20px] text-[#444]">How Airtable mode works</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px]">
                  {[
                    { icon: "📋", title: "Reads your Airtable", desc: "Pulls all domains from the \"Company Domain\" field in \"Live Client Websites & Jobs\"." },
                    { icon: "🤖", title: "AI scrapes each site", desc: "Visits each domain, auto-detects the careers/jobs page, and extracts job listings." },
                    { icon: "✅", title: "Fills JobListings", desc: "Every job is pushed straight into your existing JobListings table with company metadata." },
                  ].map((step) => (
                    <div className="bg-white shadow-md rounded-[12px] p-[20px] text-center" key={step.title}>
                      <div className="text-[28px] mb-[10px]">{step.icon}</div>
                      <h3 className="text-[14px] font-semibold mb-[6px]">{step.title}</h3>
                      <p className="text-[12px] text-[#888] leading-normal">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === "manual" && !result && !loading && (
          <div className="mt-[48px]">
            <h2 className="text-[20px] font-semibold text-center mb-[24px] text-[#444]">How it works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
              {[
                { num: "1", icon: "🔗", title: "Paste any URL", desc: "Works on job boards, e-commerce, news sites, directories, and more." },
                { num: "2", icon: "✍️", title: "Describe what you want", desc: "Plain English. 'Extract job titles and salaries' or 'Get all product names and prices'." },
                { num: "3", icon: "🤖", title: "AI extracts the data", desc: "GPT reads the page and intelligently identifies the structured information you need." },
                { num: "4", icon: "⬇️", title: "Download CSV or JSON", desc: "Get your clean, structured data instantly in your preferred format." },
              ].map((step) => (
                <div className="bg-white shadow-md rounded-[12px] p-[20px] text-center" key={step.num}>
                  <div className="text-[28px] mb-[10px]">{step.icon}</div>
                  <h3 className="text-[14px] font-semibold mb-[6px]">{step.title}</h3>
                  <p className="text-[12px] text-[#888] leading-normal">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-[#e8e6e0] text-center p-[16px] text-[12px] text-black">
        Discover opportunities faster with AI-powered job scraping
      </footer>
    </div>
  );
}