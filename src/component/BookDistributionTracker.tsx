import { useState, useEffect } from "react";



export const theme = {
  background: "#f5f6f8",
  surface: "#ffffff",

  textPrimary: "#1f2937",
  textSecondary: "#6b7280",

  border: "#e5e7eb",

  completedBg: "#ecfdf5",
  completedBorder: "#bbf7d0",
  completedText: "#16a34a",

  readingBg: "#fff7ed",
  readingBorder: "#fed7aa",
  readingText: "#f97316",

  category1Bg: "#eff6ff",
  category1Border: "#bfdbfe",
  category1Text: "#2563eb",

  category2Bg: "#fefce8",
  category2Border: "#fde68a",
  category2Text: "#ca8a04",

  category3Bg: "#fef2f2",
  category3Border: "#fecaca",
  category3Text: "#dc2626",

  progressBg: "#e5e7eb",
  progressFill: "#fb923c",
};

interface Entry {
  date: string;
  small: number;
  medium: number;
  large: number;
  gita: number;
  bhagavatam: number;
  chaitanya: number;
}

export default function BookDistributionTracker() {


const [entries, setEntries] = useState<Entry[]>(() => {
  const saved = localStorage.getItem("bookEntries");
  return saved ? JSON.parse(saved) : [];
});

  // const [entries, setEntries] = useState<Entry[]>([]);
  const [form, setForm] = useState<Entry>({
    date: "",
    small: 0,
    medium: 0,
    large: 0,
    gita: 0,
    bhagavatam: 0,
    chaitanya: 0,
  });

  const handleChange = (key: keyof Entry, value: string | number) => {
    setForm({ ...form, [key]: key === "date" ? value : Number(value) });
  };

  // const handleAdd = () => {
  //   if (!form.date) return;
  //   setEntries([form, ...entries]);
  //   setForm({
  //     date: "",
  //     small: 0,
  //     medium: 0,
  //     large: 0,
  //     gita: 0,
  //     bhagavatam: 0,
  //     chaitanya: 0,
  //   });
  // };

  // Totals
  const totals = entries.reduce(
    (acc, e) => {
      acc.small += e.small;
      acc.medium += e.medium;
      acc.large += e.large;
      acc.gita += e.gita;
      acc.bhagavatam += e.bhagavatam;
      acc.chaitanya += e.chaitanya;
      return acc;
    },
    {
      small: 0,
      medium: 0,
      large: 0,
      gita: 0,
      bhagavatam: 0,
      chaitanya: 0,
    }
  );

  const grandTotal =
    totals.small +
    totals.medium +
    totals.large +
    totals.gita +
    totals.bhagavatam +
    totals.chaitanya;


    const handleAdd = () => {
  if (!form.date) return;

  setEntries(prev => [form, ...prev]); // ✅ better

  setForm({
    date: "",
    small: 0,
    medium: 0,
    large: 0,
    gita: 0,
    bhagavatam: 0,
    chaitanya: 0,
  });
};

    useEffect(() => {
  localStorage.setItem("bookEntries", JSON.stringify(entries));
}, [entries]);
    

  return (
    <div style={{ background: theme.background }} className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <h1 className="text-2xl font-bold text-[#1f2937]">
          Book Distribution Tracker
        </h1>

        {/* Form */}
        {/* <div className="bg-white border border-[#e5e7eb] rounded-xl p-4 grid md:grid-cols-7 gap-3">
          <input
            type="date"
            value={form.date}
            onChange={(e) => handleChange("date", e.target.value)}
            className="border rounded px-2 py-1"
          />

          {["small", "medium", "large", "gita", "bhagavatam", "chaitanya"].map((key) => (
            <input
              key={key}
              type="number"
              placeholder={key}
              value={(form as any)[key]}
              onChange={(e) => handleChange(key as keyof Entry, e.target.value)}
              className="border rounded px-2 py-1"
            />
          ))}

          <button
            onClick={handleAdd}
            className="bg-[#fb923c] text-white rounded px-3 py-1"
          >
            Add
          </button>
        </div> */}

        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 shadow-sm">

  {/* Header */}
  <h2 className="text-lg font-semibold text-[#1f2937] mb-4">
    Add Distribution Entry
  </h2>

  {/* Form Grid */}
  <div className="grid md:grid-cols-4 gap-4">

    {/* Date */}
    <div className="flex flex-col">
      <label className="text-xs text-[#6b7280] mb-1">Date</label>
      <input
        type="date"
        value={form.date}
        onChange={(e) => handleChange("date", e.target.value)}
        className="border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#fb923c]"
      />
    </div>

    {/* Small */}
    <div className="flex flex-col">
      <label className="text-xs text-[#6b7280] mb-1">Small Books</label>
      <input
        type="number"
        value={form.small}
        onChange={(e) => handleChange("small", e.target.value)}
        className="border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#fb923c]"
      />
    </div>

    {/* Medium */}
    <div className="flex flex-col">
      <label className="text-xs text-[#6b7280] mb-1">Medium Books</label>
      <input
        type="number"
        value={form.medium}
        onChange={(e) => handleChange("medium", e.target.value)}
        className="border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#fb923c]"
      />
    </div>

    {/* Large */}
    <div className="flex flex-col">
      <label className="text-xs text-[#6b7280] mb-1">Large Books</label>
      <input
        type="number"
        value={form.large}
        onChange={(e) => handleChange("large", e.target.value)}
        className="border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#fb923c]"
      />
    </div>

    {/* Gita */}
    <div className="flex flex-col">
      <label className="text-xs text-[#6b7280] mb-1">Bhagavad Gita</label>
      <input
        type="number"
        value={form.gita}
        onChange={(e) => handleChange("gita", e.target.value)}
        className="border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#fb923c]"
      />
    </div>

    {/* Bhagavatam */}
    <div className="flex flex-col">
      <label className="text-xs text-[#6b7280] mb-1">Bhagavatam</label>
      <input
        type="number"
        value={form.bhagavatam}
        onChange={(e) => handleChange("bhagavatam", e.target.value)}
        className="border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#fb923c]"
      />
    </div>

    {/* Chaitanya */}
    <div className="flex flex-col">
      <label className="text-xs text-[#6b7280] mb-1">Chaitanya Charitamrita</label>
      <input
        type="number"
        value={form.chaitanya}
        onChange={(e) => handleChange("chaitanya", e.target.value)}
        className="border border-[#e5e7eb] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#fb923c]"
      />
    </div>

    {/* Button */}
    <div className="flex items-end">
      <button
        onClick={handleAdd}
        className="w-full bg-[#fb923c] hover:bg-[#f97316] text-white rounded-lg py-2 font-medium transition"
      >
        Add Entry
      </button>
    </div>

  </div>
</div>

        {/* Overview */}
        {/* <div className="bg-white border border-[#e5e7eb] rounded-xl p-5">
          <h2 className="font-semibold text-[#1f2937] mb-3">
            Distribution Overview
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-[#6b7280]">Small Books</p>
              <p className="text-xl font-bold">{totals.small}</p>
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Medium Books</p>
              <p className="text-xl font-bold">{totals.medium}</p>
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Large Books</p>
              <p className="text-xl font-bold">{totals.large}</p>
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Bhagavad Gita</p>
              <p className="text-xl font-bold">{totals.gita}</p>
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Bhagavatam</p>
              <p className="text-xl font-bold">{totals.bhagavatam}</p>
            </div>
            <div>
              <p className="text-sm text-[#6b7280]">Chaitanya Charitamrita</p>
              <p className="text-xl font-bold">{totals.chaitanya}</p>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-[#6b7280] text-sm">Total Books Distributed</p>
            <p className="text-2xl font-bold text-[#16a34a]">
              {grandTotal}
            </p>
          </div>
        </div> */}

        {/* 🔥 Progress Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#e5e7eb]">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-[#1f2937]">
              Progress Overview
            </h2>
            <p className="text-sm text-[#6b7280]">Updated: Today</p>
          </div>

          {/* Top Cards */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">

            {/* Total Distributed */}
            <div
              className="rounded-xl p-5 border"
              style={{
                background: theme.completedBg,
                borderColor: theme.completedBorder,
              }}
            >
              <p className="text-sm text-[#6b7280] mb-1">
                Total Distributed
              </p>
              <p
                className="text-3xl font-bold"
                style={{ color: theme.completedText }}
              >
                {grandTotal}
              </p>
            </div>

            {/* Entries Count */}
            <div
              className="rounded-xl p-5 border"
              style={{
                background: theme.readingBg,
                borderColor: theme.readingBorder,
              }}
            >
              <p className="text-sm text-[#6b7280] mb-1">
                Total Entries
              </p>
              <p
                className="text-3xl font-bold"
                style={{ color: theme.readingText }}
              >
                {entries.length}
              </p>
            </div>
          </div>

          {/* Overall Progress (you can later connect with goal) */}
          <div className="mb-6">
            <div className="flex justify-between mb-1">
              <p className="text-sm font-medium text-[#1f2937]">
                Overall Progress
              </p>
              <p className="text-sm text-[#f97316] font-semibold">
                {grandTotal}
              </p>
            </div>

            <div className="w-full h-3 rounded-full bg-[#e5e7eb]">
              <div
                className="h-3 rounded-full"
                style={{
                  width: `${Math.min(grandTotal, 100)}%`,
                  background: theme.progressFill,
                }}
              />
            </div>
          </div>

          {/* Category Progress */}
          <div>
            <h3 className="text-lg font-semibold text-[#1f2937] mb-4">
              Category Progress
            </h3>

            <div className="grid md:grid-cols-3 gap-4">

              {/* Category 1 */}
              <div
                className="p-4 rounded-xl border"
                style={{
                  background: theme.category1Bg,
                  borderColor: theme.category1Border,
                }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: theme.category1Text }}
                >
                  Small Books
                </p>
                <p className="text-2xl font-bold text-[#1f2937]">
                  {totals.small + totals.medium}
                </p>
              </div>

              

              {/* Category 2 */}
              <div
                className="p-4 rounded-xl border"
                style={{
                  background: theme.category2Bg,
                  borderColor: theme.category2Border,
                }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: theme.category2Text }}
                >
                  Medium Books
                </p>
                <p className="text-2xl font-bold text-[#1f2937]">
                  {totals.large}
                </p>
              </div>

              {/* Category 3 */}
              <div
                className="p-4 rounded-xl border"
                style={{
                  background: theme.category3Bg,
                  borderColor: theme.category3Border,
                }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: theme.category3Text }}
                >
                 Large Books  (Gita / Bhagavatam / CC)
                </p>
                <p className="text-2xl font-bold text-[#1f2937]">
                  {totals.gita + totals.bhagavatam + totals.chaitanya}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Entries List */}
        <div className="bg-white border border-[#e5e7eb] rounded-xl p-4">
          <h2 className="font-semibold mb-3 text-[#1f2937]">
            History
          </h2>

          <div className="space-y-2">
            {entries.map((e, i) => (
              <div
                key={i}
                className="border border-[#e5e7eb] rounded p-3 flex justify-between text-sm"
              >
                <span>{e.date}</span>
                <span>
                  S:{e.small} M:{e.medium} L:{e.large} G:{e.gita} B:{e.bhagavatam} C:{e.chaitanya}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}