"use client";

import { useState, FormEvent, ChangeEvent } from "react";

const BENEFICIARY_TYPES = [
  "student",
  "farmer",
  "woman_entrepreneur",
  "msme_owner",
  "disabled_person",
  "senior_citizen",
  "bpl_family",
  "sc_st",
  "artisan",
  "other",
] as const;

const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
] as const;

const AGE_GROUPS = ["under_18", "18_25", "26_40", "41_60", "above_60"] as const;

const INCOME_BRACKETS = [
  "below_1l",
  "1l_2.5l",
  "2.5l_5l",
  "5l_8l",
  "above_8l",
] as const;

const HELP_CATEGORIES = [
  "education",
  "housing",
  "health",
  "business",
  "agriculture",
  "skill",
  "welfare",
  "other",
] as const;

export default function HomePage() {
  const [beneficiaryType, setBeneficiaryType] = useState<string>("");
  const [stateName, setStateName] = useState<string>("");
  const [ageGroup, setAgeGroup] = useState<string>("");
  const [incomeBracket, setIncomeBracket] = useState<string>("");
  const [helpCategories, setHelpCategories] = useState<string[]>([]);
  const [email, setEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const toggleHelpCategory = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHelpCategories((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    await fetch(`${apiUrl}/match`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        beneficiary_type: beneficiaryType,
        state_name: stateName,
        age_group: ageGroup,
        income_bracket: incomeBracket,
        help_categories: helpCategories,
        email,
      }),
    });
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Yojana</h1>
      <p className="mt-2 text-slate-600">
        Find the Indian government schemes you qualify for in under a minute.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Beneficiary type
          </label>
          <select
            value={beneficiaryType}
            onChange={(e) => setBeneficiaryType(e.target.value)}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
          >
            <option value="">Select…</option>
            {BENEFICIARY_TYPES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            State / UT
          </label>
          <select
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
          >
            <option value="">Select…</option>
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Age group
          </label>
          <select
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
          >
            <option value="">Select…</option>
            {AGE_GROUPS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Annual household income
          </label>
          <select
            value={incomeBracket}
            onChange={(e) => setIncomeBracket(e.target.value)}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
          >
            <option value="">Select…</option>
            {INCOME_BRACKETS.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            What do you need help with?
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {HELP_CATEGORIES.map((c) => (
              <label key={c} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  value={c}
                  checked={helpCategories.includes(c)}
                  onChange={toggleHelpCategory}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                {c}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full rounded-md border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-60"
        >
          {loading ? "Finding your schemes…" : "Find my schemes"}
        </button>
      </form>
    </main>
  );
}
