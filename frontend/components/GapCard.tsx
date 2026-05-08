"use client";

export interface GapCardProps {
  scheme_name: string;
  blocking_condition: string;
  gap_type: "hard" | "soft";
  fix_required: string;
  time_to_eligible?: string;
  recommended_action: string;
}

export default function GapCard(props: GapCardProps) {
  const {
    scheme_name,
    blocking_condition,
    gap_type,
    fix_required,
    time_to_eligible,
    recommended_action,
  } = props;

  const badgeClasses =
    gap_type === "hard"
      ? "bg-red-100 text-red-800"
      : "bg-amber-100 text-amber-800";

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-slate-900">{scheme_name}</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${badgeClasses}`}
        >
          {gap_type === "hard" ? "Hard gap" : "Soft gap"}
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-700">
        <span className="font-semibold">Why you don't qualify yet: </span>
        {blocking_condition}
      </p>

      <p className="mt-2 text-sm text-slate-700">
        <span className="font-semibold">Fix required: </span>
        {fix_required}
      </p>

      {time_to_eligible && (
        <p className="mt-2 text-sm text-slate-700">
          <span className="font-semibold">Time to eligible: </span>
          {time_to_eligible}
        </p>
      )}

      <p className="mt-3 text-sm font-medium text-indigo-700">
        {recommended_action}
      </p>
    </div>
  );
}
