"use client";

import CommunityMap from "../../components/CommunityMap";

export default function CommunityPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900">
        Community intelligence dashboard
      </h1>
      <CommunityMap />
    </main>
  );
}
