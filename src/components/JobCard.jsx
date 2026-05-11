export default function JobCard({ job, index }) {
  const typeColors = {
    "full-time": "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    "part-time": "text-amber-400 bg-amber-400/10 border-amber-400/20",
    "contract": "text-blue-400 bg-blue-400/10 border-blue-400/20",
    "internship": "text-pink-400 bg-pink-400/10 border-pink-400/20",
    "remote": "text-violet-400 bg-violet-400/10 border-violet-400/20",
  };

  const typeKey = job.type?.toLowerCase() || "";
  const colorClass = Object.keys(typeColors).find((k) => typeKey.includes(k));
  const badgeClass = colorClass ? typeColors[colorClass] : "text-[#555] bg-[#1a1a2e] border-[#252535]";

  return (
    <div
      className="group bg-[#0d0d1a] border border-[#1e1e2e] rounded-xl p-5 hover:border-violet-500/30 transition-all duration-200 hover:bg-[#0f0f1f] flex flex-col gap-3"
      style={{ animationDelay: `${(index % 9) * 50}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-violet-300 transition-colors">
          {job.title || "Untitled Position"}
        </h3>
        {job.type && job.type !== "Not specified" && (
          <span className={`shrink-0 text-[10px] px-2 py-0.5 rounded border font-medium uppercase tracking-wide ${badgeClass}`}>
            {job.type}
          </span>
        )}
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-2 text-xs text-[#555]">
        {job.location && job.location !== "Not specified" && (
          <span className="flex items-center gap-1">
            <span>📍</span> {job.location}
          </span>
        )}
        {job.department && (
          <span className="flex items-center gap-1">
            <span>🏢</span> {job.department}
          </span>
        )}
      </div>

      {/* Description */}
      {job.description && (
        <p className="text-xs text-[#444] leading-relaxed line-clamp-2">{job.description}</p>
      )}

      {/* Apply link */}
      {job.link && (
        <a
          href={job.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors"
        >
          View & Apply ↗
        </a>
      )}
    </div>
  );
}
