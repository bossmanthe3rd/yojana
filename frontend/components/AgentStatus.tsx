"use client";

interface AgentStatusProps {
  events: string[];
}

// In the real implementation this component subscribes to the Supabase
// Realtime "agent-status" channel and pushes each incoming event into
// `events`. Here we just render whatever the parent passes in.
export default function AgentStatus({ events }: AgentStatusProps) {
  return (
    <ul className="mt-6 space-y-3">
      {events.map((event, i) => {
        const isLatest = i === events.length - 1;
        return (
          <li key={i} className="flex items-center gap-3 text-sm text-slate-700">
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full ${
                isLatest
                  ? "bg-emerald-500 animate-pulse"
                  : "bg-slate-300"
              }`}
            />
            <span className="font-mono">{event}</span>
          </li>
        );
      })}
    </ul>
  );
}
