export default function ExportButton({ jobs }) {
  const exportCSV = () => {
    const headers = ["Title", "Location", "Type", "Department", "Description", "Link"];
    const rows = jobs.map((j) => [
      j.title || "",
      j.location || "",
      j.type || "",
      j.department || "",
      (j.description || "").replace(/,/g, ";"),
      j.link || "",
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `jobs_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(jobs, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `jobs_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={exportCSV}
        className="text-xs px-3 py-1.5 border border-[#1e1e2e] rounded-lg text-[#555] hover:text-white hover:border-[#333] transition-all"
      >
        Export CSV
      </button>
      <button
        onClick={exportJSON}
        className="text-xs px-3 py-1.5 border border-[#1e1e2e] rounded-lg text-[#555] hover:text-white hover:border-[#333] transition-all"
      >
        Export JSON
      </button>
    </div>
  );
}
