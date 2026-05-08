"use client";

export interface MatchCardProps {
  scheme_name: string;
  ministry: string;
  amount: string;
  verdict: string;
  why_you_qualify: string;
  one_thing_to_check?: string;
  apply_url: string;
  pdf_url?: string;
}

export default function MatchCard(props: MatchCardProps) {
  const {
    scheme_name,
    ministry,
    amount,
    verdict,
    why_you_qualify,
    one_thing_to_check,
    apply_url,
    pdf_url,
  } = props;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{scheme_name}</h3>
          <p className="text-sm text-slate-500">{ministry}</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
          {verdict}
        </span>
      </div>

      <p className="mt-3 text-sm font-medium text-slate-700">{amount}</p>

      <p className="mt-3 text-sm text-slate-700">
        <span className="font-semibold">Why you qualify: </span>
        {why_you_qualify}
      </p>

      {one_thing_to_check && (
        <p className="mt-2 text-sm text-amber-700">
          <span className="font-semibold">One thing to check: </span>
          {one_thing_to_check}
        </p>
      )}

      <div className="mt-4 flex items-center gap-3">
        <a
          href={apply_url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          Apply on official site
        </a>
        {pdf_url && (
          <a
            href={pdf_url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Download Application
          </a>
        )}
      </div>
    </div>
  );
}
