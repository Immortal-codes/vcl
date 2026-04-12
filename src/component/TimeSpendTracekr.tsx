import React, { useEffect, useMemo, useState } from "react";

type Block = {
  id: string;
  start: string; // HH:MM
  end: string; // HH:MM or empty
  activity: string;
  categoryMain: "Spiritual" | "Material";
  notes?: string;
};

type DayData = {
  date: string; // yyyy-mm-dd
  blocks: Block[];
  highlights: string[]; // up to 3
  reflection?: string;
};

const STORAGE_KEY = "timeSpendTracekr";

// no subcategories — only main categories (Spiritual / Material)

function todayDate() {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function uid() {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function parseHMToMinutes(hm: string) {
  if (!hm) return 0;
  const [hh, mm] = hm.split(":").map((s) => parseInt(s, 10));
  if (Number.isNaN(hh) || Number.isNaN(mm)) return 0;
  return hh * 60 + mm;
}

function minutesToHuman(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}

export default function TimeSpendTracekr(): React.ReactElement {
  const [date, setDate] = useState<string>(todayDate());

  const [dataMap, setDataMap] = useState<Record<string, DayData>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataMap));
  }, [dataMap]);

  const day = dataMap[date] || { date, blocks: [], highlights: [], reflection: "" };

  // form for new block
  const [start, setStart] = useState<string>("");
  const [end, setEnd] = useState<string>("");
  const [activity, setActivity] = useState<string>("");
  const [categoryMain, setCategoryMain] = useState<"Spiritual" | "Material">("Spiritual");
  const [notes, setNotes] = useState<string>("");

  useEffect(() => {
    // when date changes, reset form and local reference
    setStart("");
    setEnd("");
    setActivity("");
  setCategoryMain("Spiritual");
    setNotes("");
  }, [date]);

  const saveBlock = () => {
    if (!start || !activity) {
      alert("Please provide start time and activity.");
      return;
    }

    const b: Block = { id: uid(), start, end, activity, categoryMain, notes: notes || undefined };

    setDataMap((prev) => {
      const day0 = prev[date] ? { ...prev[date] } : { date, blocks: [], highlights: [], reflection: "" };
      day0.blocks = [...day0.blocks, b];
      return { ...prev, [date]: day0 };
    });
  };

  const removeBlock = (id: string) => {
    setDataMap((prev) => {
      const day0 = prev[date] ? { ...prev[date] } : { date, blocks: [], highlights: [], reflection: "" };
      day0.blocks = day0.blocks.filter((x) => x.id !== id);
      return { ...prev, [date]: day0 };
    });
  };

  const updateBlock = (id: string, patch: Partial<Block>) => {
    setDataMap((prev) => {
      const day0 = prev[date] ? { ...prev[date] } : { date, blocks: [], highlights: [], reflection: "" };
      day0.blocks = day0.blocks.map((b) => (b.id === id ? { ...b, ...patch } : b));
      return { ...prev, [date]: day0 };
    });
  };

  // highlights and reflection removed per user request

  // analytics for the day
  const analytics = useMemo(() => {
    const blocks = (day.blocks || []).slice();
    // sort by start time ascending
    blocks.sort((a, b) => parseHMToMinutes(a.start) - parseHMToMinutes(b.start));

    let totalMins = 0;
    const byMain: Record<string, number> = { Spiritual: 0, Material: 0 };

    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      const s = parseHMToMinutes(b.start);
      let e = b.end ? parseHMToMinutes(b.end) : NaN;

      if (Number.isNaN(e)) {
        // infer end as next block's start if available, otherwise assume 60 minutes
        if (i + 1 < blocks.length) {
          e = parseHMToMinutes(blocks[i + 1].start);
        } else {
          e = s + 60; // default 60 minutes
        }
      }

      // cap e within 0..24*60
      e = Math.max(0, Math.min(e, 24 * 60));

      const dur = Math.max(0, e - s);
      totalMins += dur;
      const main = b.categoryMain || "Material";
      byMain[main] = (byMain[main] || 0) + dur;
    }

    return { totalMins, byMain, totalBlocks: blocks.length };
  }, [day]);

  // simple day list sorted by start time asc
  const blocksSorted = [...(day.blocks || [])].sort((a, b) => parseHMToMinutes(a.start) - parseHMToMinutes(b.start));

  // conclusion: derive quick summary of spiritual vs material
  const conclusion = useMemo(() => {
    const s = analytics.byMain?.Spiritual || 0;
    const m = analytics.byMain?.Material || 0;
    const total = s + m;
    if (total === 0) return "No time logged yet.";
    const spPct = Math.round((s / total) * 100);
    const maPct = Math.round((m / total) * 100);
    const lean = s > m ? "leaning towards Spiritual time" : m > s ? "leaning towards Material time" : "balanced Spiritual and Material time";
    return `Today: Spiritual ${minutesToHuman(s)} (${spPct}%), Material ${minutesToHuman(m)} (${maPct}%) — ${lean}.`;
  }, [analytics]);

  // UI helpers
  const formatCategory = (c: string) => c;

  return (
    <div className="bg-[#f5f6f8] min-h-screen p-6 text-gray-800">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold">Time Spend Tracekr</h1>
            <p className="text-sm text-gray-500">Create time-blocks, rate them and reflect — daily timeline + analytics.</p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border px-2 py-1 rounded" />
          </div>
        </div>

        {/* summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <div className="bg-white border rounded p-3">
            <div className="text-sm text-gray-500">Total Time</div>
            <div className="text-lg font-semibold">{minutesToHuman(analytics.totalMins)}</div>
          </div>

          <div className="bg-white border rounded p-3">
            <div className="text-sm text-gray-500">Blocks</div>
            <div className="text-lg font-semibold">{analytics.totalBlocks}</div>
            <div className="text-xs text-gray-400">entries today</div>
          </div>

          <div className="bg-white border rounded p-3">
            <div className="text-sm text-gray-500">Spiritual vs Material</div>
            <div className="mt-2 space-y-1 text-sm">
              {(!analytics.byMain || (analytics.byMain.Spiritual === 0 && analytics.byMain.Material === 0)) && <div className="text-gray-400">No data</div>}
              <div className="flex justify-between">
                <div className="truncate">Spiritual</div>
                <div className="text-gray-600">{minutesToHuman(analytics.byMain.Spiritual || 0)}</div>
              </div>
              <div className="flex justify-between">
                <div className="truncate">Material</div>
                <div className="text-gray-600">{minutesToHuman(analytics.byMain.Material || 0)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* add block form */}
        <div className="bg-white border rounded-xl p-4 mb-4">
          <h2 className="font-medium mb-3">Add Time Block</h2>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-2 items-end">
            <div className="md:col-span-1">
              <label className="text-xs text-gray-600">Start</label>
              <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className="border px-2 py-1 rounded w-full" />
            </div>

            <div className="md:col-span-1">
              <label className="text-xs text-gray-600">End</label>
              <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} className="border px-2 py-1 rounded w-full" />
            </div>

            <div className="md:col-span-1">
              <label className="text-xs text-gray-600">Activity</label>
              <input value={activity} onChange={(e) => setActivity(e.target.value)} placeholder="e.g. Sadhana / Coding" className="border px-2 py-1 rounded w-full" />
            </div>

            <div className="md:col-span-1">
              <label className="text-xs text-gray-600">Main</label>
              <select value={categoryMain} onChange={(e) => setCategoryMain(e.target.value as any)} className="border px-2 py-1 rounded w-full">
                <option value="Spiritual">Spiritual</option>
                <option value="Material">Material</option>
              </select>
            </div>

              

            <div className="md:col-span-6">
              <label className="text-xs text-gray-600">Notes (optional)</label>
              <input value={notes} onChange={(e) => setNotes(e.target.value)} className="border px-2 py-1 rounded w-full" />
            </div>

            <div className="md:col-span-6 flex justify-end">
              <button onClick={saveBlock} className="bg-blue-600 text-white px-3 py-1 rounded">Add Block</button>
            </div>
          </div>
        </div>

        {/* Timeline list */}
        <div className="space-y-2 mb-4">
          {blocksSorted.length === 0 && <div className="bg-white border rounded p-4 text-gray-500">No blocks for this day yet.</div>}

          {blocksSorted.map((b) => {
            const mins = Math.max(0, (b.end ? parseHMToMinutes(b.end) : parseHMToMinutes(b.start)) - parseHMToMinutes(b.start));
            return (
              <div key={b.id} className="bg-white border rounded-xl p-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex items-center gap-3 w-full md:w-96">
                  <div className="text-sm font-medium w-28">{b.start}{b.end ? ` – ${b.end}` : ""}</div>
                  <div>
                    <div className="font-semibold">{b.activity}</div>
                    <div className="text-xs text-gray-500">{b.categoryMain} · {minutesToHuman(mins)}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-sm text-gray-600">{b.notes}</div>
                  <button onClick={() => removeBlock(b.id)} className="text-red-600 text-sm">Delete</button>
                </div>
              </div>
            );
          })}
        </div>
        {/* Highlights & Reflection removed as requested */}
      </div>
    </div>
  );
}

