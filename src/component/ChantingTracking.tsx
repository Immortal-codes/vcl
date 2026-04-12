import React, { useEffect, useState, useMemo } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Option = {
  key: string;
  label: string;
  points: number;
};

type Entry = {
  id: string;
  date: string; // yyyy-mm-dd
  optionKey?: string;
  points: number;
  notes?: string;
};

const STORAGE_KEY = "chantingTracking";

const OPTIONS: Option[] = [
  { key: "no_rounds", label: "No rounds", points: -5 },
  { key: "lt_8", label: "Less than 8", points: -4 },
  { key: "lt_16", label: "Less than 16", points: -3 },
  { key: "somehow_complete", label: "Somehow complete", points: -2 },
  { key: "after_sunset", label: "Done After sunset", points: -1 },
  { key: "before_sunset", label: "Done before Sun Set", points: 0 },
  { key: "one_set", label: "Done in one set", points: 1 },
  { key: "before_8am", label: "Done Before 8 AM", points: 2 },
  { key: "att_2", label: "Attentive 2 rounds", points: 3 },
  { key: "att_4", label: "Attentive 4 rounds", points: 4 },
  { key: "att_6", label: "Attentive 6 rounds", points: 5 },
  { key: "att_8", label: "Attentive 8 rounds", points: 6 },
  { key: "att_12", label: "Attentive 12 rounds", points: 8 },
  { key: "att_16", label: "Attentive 16 rounds", points: 10 },
];

function todayDate() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function ChantingTracking(): React.ReactElement {
  const [entries, setEntries] = useState<Entry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as Entry[];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = () => {
    // open modal to collect date and measure
    setIsModalOpen(true);
  };

  // modal state for adding an entry
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDate, setModalDate] = useState<string>(todayDate());
  const [modalOptionKey, setModalOptionKey] = useState<string | undefined>(undefined);
  const [modalNotes, setModalNotes] = useState<string>("");

  const closeModal = () => {
    setIsModalOpen(false);
    setModalDate(todayDate());
    setModalOptionKey(undefined);
    setModalNotes("");
  };

  const saveModalEntry = () => {
    const opt = OPTIONS.find((o) => o.key === modalOptionKey);
    const newEntry: Entry = {
      id: `${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      date: modalDate,
      optionKey: modalOptionKey,
      points: opt ? opt.points : 0,
      notes: modalNotes || undefined,
    };

    setEntries((s) => [newEntry, ...s]);
    closeModal();
  };

  const updateEntryOption = (id: string, optionKey?: string) => {
    const opt = OPTIONS.find((o) => o.key === optionKey);
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, optionKey, points: opt ? opt.points : 0 } : e))
    );
  };

  const updateEntryDate = (id: string, date: string) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, date } : e)));
  };

  const updateEntryNotes = (id: string, notes: string) => {
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, notes } : e)));
  };

  const removeEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const totalPoints = entries.reduce((acc, e) => acc + (e.points || 0), 0);

  // helper: find option by key
  const getOptionByKey = (k?: string) => OPTIONS.find((o) => o.key === k);

  const getPointsColor = (p: number) => {
    if (p < 0) return "text-red-700 bg-red-100";
    if (p === 0) return "text-gray-700 bg-gray-100";
    return "text-green-700 bg-green-100";
  };

  const sorted = [...entries].sort((a, b) => (a.date < b.date ? 1 : -1));

  const clearAll = () => {
    if (confirm("Clear all chanting entries? This cannot be undone.")) setEntries([]);
  };

  // graph toggle
  const [showGraph, setShowGraph] = useState(false);

  const chartData = useMemo(() => {
    // sum points per date
    const map = new Map<string, number>();
    entries.forEach((e) => {
      const cur = map.get(e.date) || 0;
      map.set(e.date, cur + (e.points || 0));
    });

    const arr = Array.from(map.entries()).map(([date, points]) => ({ date, points }));
    // sort ascending by date
    arr.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    return arr;
  }, [entries]);

  return (
    <div className="bg-[#f5f6f8] min-h-screen p-6 text-gray-800">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-start justify-between mb-4 gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Quality Chanting Tracking</h1>
            <p className="text-sm text-gray-500 mt-1">Track quality of chanting — choose one measure per day. Marks are color-coded for clarity.</p>
          </div>

          <div className="flex-shrink-0 flex flex-col items-end gap-2">
            <div className="text-sm text-gray-600">Total Points: <span className="font-medium">{totalPoints}</span></div>
            <div className="flex gap-2">
              <button onClick={addEntry} className="bg-blue-600 text-white px-3 py-1 rounded">+ Add</button>
              <button onClick={() => setShowGraph((s) => !s)} className="bg-gray-50 text-gray-700 px-3 py-1 rounded border">{showGraph ? 'Hide Graph' : 'Show Graph'}</button>
              <button onClick={clearAll} className="bg-red-50 text-red-600 px-3 py-1 rounded border">Clear</button>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-2">
          {OPTIONS.map((o) => (
            <div key={o.key} className="flex items-center gap-2 text-xs text-gray-700 bg-white border rounded px-2 py-1">
              <div className={`w-8 h-6 flex items-center justify-center rounded text-[12px] ${getPointsColor(o.points)}`}>{o.points}</div>
              <div className="truncate">{o.label}</div>
            </div>
          ))}
        </div>

        {/* Modal for adding entry */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-4">
              <h3 className="text-lg font-semibold mb-2">Add Chanting Entry</h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-600">Date</label>
                  <input type="date" value={modalDate} onChange={(e) => setModalDate(e.target.value)} className="w-full border px-2 py-1 rounded" />
                </div>

                <div>
                  <label className="block text-sm text-gray-600">Measure</label>
                  <select value={modalOptionKey || ""} onChange={(e) => setModalOptionKey(e.target.value || undefined)} className="w-full border rounded px-2 py-1">
                    <option value="">Select measure</option>
                    {OPTIONS.map((o) => (
                      <option key={o.key} value={o.key}>{o.label} ({o.points >= 0 ? `+${o.points}` : o.points})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-600">Notes (optional)</label>
                  <input value={modalNotes} onChange={(e) => setModalNotes(e.target.value)} className="w-full border px-2 py-1 rounded" />
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button onClick={closeModal} className="px-3 py-1 rounded border">Cancel</button>
                <button onClick={saveModalEntry} className="px-3 py-1 rounded bg-blue-600 text-white">Save</button>
              </div>
            </div>
          </div>
        )}

        {/* Entries list */}
        {/* Chart */}
        {showGraph && (
          <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4">
            <h3 className="text-sm font-semibold mb-2">Marks over time</h3>
            {chartData.length === 0 ? (
              <div className="text-gray-500 text-sm">No data to plot.</div>
            ) : (
              <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="points" stroke="#16a34a" strokeWidth={2} dot />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}
        <div className="space-y-3">
          {sorted.length === 0 && (
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center text-gray-500">No entries yet — click Add to create one.</div>
          )}

          {sorted.map((e) => {
            const opt = getOptionByKey(e.optionKey);
            return (
              <div key={e.id} className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex items-center gap-3 w-full md:w-72">
                  <input type="date" value={e.date} onChange={(ev) => updateEntryDate(e.id, ev.target.value)} className="border px-2 py-1 rounded w-full md:w-auto" />
                </div>

                <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-between gap-3 w-full">
                  <div className="flex items-center gap-3 flex-1">
                    <select value={e.optionKey || ""} onChange={(ev) => updateEntryOption(e.id, ev.target.value)} className="border rounded px-3 py-1 w-full md:w-auto">
                      <option value="">Select measure</option>
                      {OPTIONS.map((o) => (
                        <option key={o.key} value={o.key}>{o.label} ({o.points >= 0 ? `+${o.points}` : o.points})</option>
                      ))}
                    </select>

                    <input value={e.notes || ""} onChange={(ev) => updateEntryNotes(e.id, ev.target.value)} placeholder="Notes (optional)" className="border px-3 py-1 rounded w-full" />
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1 rounded text-sm font-semibold ${getPointsColor(e.points)}`}>{e.points >= 0 ? `+${e.points}` : e.points}</div>
                    <button onClick={() => removeEntry(e.id)} className="text-red-600 text-sm">Delete</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
