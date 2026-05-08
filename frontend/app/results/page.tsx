"use client";

import MatchCard from "../../components/MatchCard";
import GapCard from "../../components/GapCard";

export default function ResultsPage() {
  // Read results from URL search params or localStorage in the real impl.
  // For now this is a placeholder.
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-bold text-slate-900">Your matches</h1>
      <p className="mt-2 text-slate-600">Results will appear here</p>
    </main>
  );
}
