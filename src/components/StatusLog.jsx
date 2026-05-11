import { useEffect, useRef } from "react";

export default function StatusLog({ logs, scraping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="bg-[#0d0d1a] border border-[#1e1e2e] rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#1e1e2e]">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${scraping ? "bg-violet-500 animate-pulse" : "bg-[#333]"}`} />
          <span className="text-xs text-[#555] uppercase tracking-widest">Activity Log</span>
        </div>
        <span className="text-xs text-[#333]">{logs.length} events</span>
      </div>
      <div className="h-36 overflow-y-auto px-4 py-3 space-y-1.5 scrollbar-thin">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-3 text-xs">
            <span className="text-[#333] shrink-0 font-mono">{log.time}</span>
            <span className="text-[#666]">{log.msg}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
