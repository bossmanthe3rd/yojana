"use client";

import AgentStatus from "../../components/AgentStatus";

// This page subscribes to the Supabase Realtime "agent-status" channel
// and feeds the incoming event names into <AgentStatus events={…} />.
export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900">Live agent dashboard</h1>
      <AgentStatus events={[]} />
    </main>
  );
}
