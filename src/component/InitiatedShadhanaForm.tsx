import { useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { useEffect } from "react";

export default function SadhanaTracker() {


    const [form, setForm] = useState({
        date: "",

        sleepHour: "",
        sleepMinute: "",
        sleepPeriod: "PM",

        wakeHour: "",
        wakeMinute: "",
        wakePeriod: "AM",

        rounds: 0,

        chantingHour: "",
        chantingMinute: "",
        chantingPeriod: "AM",

        rest: 0,

        hearingTopic: "",
        hearing: 0,

        readingTopic: "",
        reading: 0,

        serviceName: "",
        service: 0,

        // ✅ Morning Program
        mp_mangalArti: false,
        mp_narshingArti: false,
        mp_tulasiArti: false,
        mp_sikshastakam: false,
        mp_16Rounds: false,
        mp_guruPooja: false,
        mp_sbClass: false,

        comments: "",
    });

    type HistoryItem = {
        date: string;
        rounds: number;
        rest: number;
        score: number;
        [key: string]: any;
    };

    const [history, setHistory] = useState<HistoryItem[]>([]);

    // share modal state
    const [isShareOpen, setIsShareOpen] = useState(false);

    const buildShareText = (entry?: any) => {
        const src = entry || form;
        const lines: string[] = [];
        lines.push("============================");
        lines.push(`Sadhana Report — ${formatDate(src.date || todayDateString())}`);
        lines.push("============================\n");

        if (src.rounds !== undefined) lines.push(`Rounds: ${src.rounds}`);
        if (src.sleepHour) lines.push(`Sleeping: ${String(src.sleepHour).padStart(2,'0')}:${String(src.sleepMinute).padStart(2,'0')} ${src.sleepPeriod}`);
        if (src.wakeHour) lines.push(`Wakeup: ${String(src.wakeHour).padStart(2,'0')}:${String(src.wakeMinute).padStart(2,'0')} ${src.wakePeriod}`);
        if (src.chantingHour) lines.push(`Chanting End: ${String(src.chantingHour).padStart(2,'0')}:${String(src.chantingMinute).padStart(2,'0')} ${src.chantingPeriod}`);
        if (src.rest !== undefined) lines.push(`Rest: ${src.rest} min`);

        if (src.hearingTopic) lines.push(`Hearing: ${src.hearingTopic} (${src.hearing} min)`);
        if (src.readingTopic) lines.push(`Reading: ${src.readingTopic} (${src.reading} min)`);
        if (src.serviceName) lines.push(`Service: ${src.serviceName} (${src.service} min)`);

        // Morning program (compact)
        const mp: string[] = [];
        if (src.mp_mangalArti) mp.push("Mangal Arti");
        if (src.mp_narshingArti) mp.push("Narshing Arti");
        if (src.mp_tulasiArti) mp.push("Tulasi Arti");
        if (src.mp_sikshastakam) mp.push("Sikshastakam");
        if (src.mp_16Rounds) mp.push("16 Rounds");
        if (src.mp_guruPooja) mp.push("Guru Pooja");
        if (src.mp_sbClass) mp.push("SB Class");
        if (mp.length) lines.push(`Morning Program: ${mp.join(", ")}`);

        lines.push("\nSchedule / Timeline:");
        // Use comments as schedule if provided
        if (src.comments) {
            // keep comments intact (multi-line)
            lines.push(src.comments);
        }

        lines.push("\n" + `Score: ${src.score !== undefined ? src.score + "/100" : "—"}`);

        lines.push("\nShared via SadhanaTracker app");

        return lines.join("\n");
    };

    const todayDateString = () => {
        const d = new Date();
        return d.toISOString().slice(0,10);
    }

    const openShareForForm = () => setIsShareOpen(true);
    const closeShare = () => setIsShareOpen(false);

    const handleShareWhatsApp = (entry?: any) => {
        const text = buildShareText(entry);
        const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, "_blank");
    };

    const handleShareEmail = (entry?: any) => {
        const text = buildShareText(entry);
        const subject = `Sadhana Report ${entry?.date || form.date || todayDateString()}`;
        const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
        window.location.href = mailto;
    };

    const handleCopy = async (entry?: any) => {
        const text = buildShareText(entry);
        try {
            await navigator.clipboard.writeText(text);
            alert("Copied to clipboard");
        } catch (e) {
            alert("Unable to copy");
        }
    };

    const handleChange = (e: any) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const formatDate = (iso?: string) => {
        const s = iso || todayDateString();
        // expect yyyy-mm-dd
        const parts = s.split("-");
        if (parts.length !== 3) return s;
        const [yyyy, mm, dd] = parts;
        const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const mIndex = parseInt(mm,10) - 1;
        const mName = months[mIndex] || mm;
        return `${dd} ${mName} ${yyyy}`;
    }

    // ✅ Convert time to minutes
    const getTimeInMinutes = (hour: any, minute: any, period: any) => {
        if (!hour || !minute) return null;

        let h = parseInt(hour);
        const m = parseInt(minute);

        if (period === "PM" && h !== 12) h += 12;
        if (period === "AM" && h === 12) h = 0;

        return h * 60 + m;
    };

    // ✅ Score Calculation
    const calculateScore = () => {
        let score = 0;

        const wake = getTimeInMinutes(form.wakeHour, form.wakeMinute, form.wakePeriod);
        const sleep = getTimeInMinutes(form.sleepHour, form.sleepMinute, form.sleepPeriod);
        const chant = getTimeInMinutes(form.chantingHour, form.chantingMinute, form.chantingPeriod);

        // Wakeup
        if (wake !== null) {
            if (wake <= 4 * 60 + 30) score += 10;
            else if (wake <= 7 * 60 + 30) score += 5;
            else score += 2;
        }

        // Sleep
        if (sleep !== null) {
            if (sleep <= 22 * 60 + 31) score += 10;
            else if (sleep <= 23 * 60 + 59) score += 5;
            else score += 2;
        }

        // Chanting
        if (chant !== null) {
            if (chant <= 8 * 60) score += 10;
            else if (chant <= 16 * 60) score += 5;
            else score += 2;
        }

        // Morning Program
        if (form.mp_mangalArti) score += 10;
        if (form.mp_narshingArti) score += 10;
        if (form.mp_tulasiArti) score += 10;
        if (form.mp_sikshastakam) score += 10;
        if (form.mp_guruPooja) score += 10;
        if (form.mp_sbClass) score += 10;

        // Rest penalty
        if (form.rest > 120) score -= 5;

        // Reading
        if (form.reading >= 15) score += 10;

        // Hearing
        if (form.hearing >= 15) score += 10;

        return score;
    };

    const handleSave = () => {
        if (!form.date) {
            alert("Please select date");
            return;
        }

        const exists = history.find(h => h.date === form.date);
        if (exists) {
            alert("Already saved for this date");
            return;
        }

        const newEntry = {
            ...form,
            score: calculateScore(),
        };

        setHistory((prev) => {
            const updated = [newEntry, ...prev];
            localStorage.setItem("sadhanaHistory2", JSON.stringify(updated));
            return updated;
        });

        alert("Saved successfully!");
    };


    useEffect(() => {
        const saved = localStorage.getItem("sadhanaHistory2");
        if (saved) {
            setHistory(JSON.parse(saved));
        }
    }, []);
    return (
        <div className="min-h-screen bg-[#f5f6f8] flex items-center justify-center p-6 text-[#1f2937]">
            <div className="w-full max-w-2xl bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-6 shadow-lg">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">Sadhana Tracker</h2>
                    <button className="text-[#6b7280] hover:text-[#1f2937] text-lg"></button>
                </div>

                {/* Date */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Date</label>
                    <input
                        type="date"
                        name="date"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>


                {/* Sleep Time */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Previous Night Sleep Time</label>
                    <div className="flex gap-2 mt-1">
                        <input name="sleepHour" placeholder="HH" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2" />
                        <input name="sleepMinute" placeholder="MM" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2" />
                        <select name="sleepPeriod" onChange={handleChange} className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2">
                            <option>AM</option>
                            <option>PM</option>
                        </select>
                    </div>
                </div>

                {/* Wakeup Time */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Morning Wakeup Time</label>
                    <div className="flex gap-2 mt-1">
                        <input name="wakeHour" placeholder="HH" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2" />
                        <input name="wakeMinute" placeholder="MM" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2" />
                        <select name="wakePeriod" onChange={handleChange} className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2">
                            <option>AM</option>
                            <option>PM</option>
                        </select>
                    </div>
                </div>

                {/* Chanting */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Chanting Rounds</label>
                    <input
                        type="number"
                        name="rounds"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />

                    {/* ✅ Chanting End Time */}
                    {/* Chanting */}
                    <div className="mb-4">


                        {/* ✅ Chanting End Time (same as wake/sleep) */}
                        <label className="text-sm text-[#6b7280] mt-3 block">
                            Chanting End Time
                        </label>
                        <div className="flex gap-2 mt-1">
                            <input
                                name="chantingHour"
                                placeholder="HH"
                                onChange={handleChange}
                                className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2"
                            />
                            <input
                                name="chantingMinute"
                                placeholder="MM"
                                onChange={handleChange}
                                className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2"
                            />
                            <select
                                name="chantingPeriod"
                                onChange={handleChange}
                                className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2"
                            >
                                <option>AM</option>
                                <option>PM</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* ✅ Morning Program Detailed Section */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280] block mb-2 uppercase tracking-wide">
                        Morning Program
                    </label>

                    <div className="grid grid-cols-2 gap-2">

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_mangalArti" onChange={handleChange} className="accent-[#fb923c]" />
                            Mangal Arti
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_narshingArti" onChange={handleChange} className="accent-[#fb923c]" />
                            Narshing Arti
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_tulasiArti" onChange={handleChange} className="accent-[#fb923c]" />
                            Tulasi Arti
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_sikshastakam" onChange={handleChange} className="accent-[#fb923c]" />
                            Sikshastakam
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_16Rounds" onChange={handleChange} className="accent-[#fb923c]" />
                            Chanting 16 Rounds
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_guruPooja" onChange={handleChange} className="accent-[#fb923c]" />
                            Guru Pooja
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_sbClass" onChange={handleChange} className="accent-[#fb923c]" />
                            Morning SB Class
                        </label>


                    </div>
                </div>

                {/* Rest */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Day Rest Duration (min)</label>
                    <input
                        type="number"
                        name="rest"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>

                {/* Hearing */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Personal Hearing</label>
                    <input
                        type="text"
                        name="hearingTopic"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                    <input
                        type="number"
                        name="hearing"
                        placeholder="Duration (min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>

                {/* Reading */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Personal Reading (Only Srila Prabhupada, Previous Acharya and Maharaj Books Consider )</label>
                    <input
                        type="text"
                        name="readingTopic"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                    <input
                        type="number"
                        name="reading"
                        placeholder="Duration (min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>

                {/* Service */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Any Other Activity related to Devotional Service (Cooking,Instrument,Course,Training,Paiting,Anything for Guru and Gauranga)</label>
                    <input
                        type="text"
                        name="serviceName"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                    <input
                        type="number"
                        name="service"
                        placeholder="Duration (min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>

                {/* Comments */}
                <div className="mb-6">
                    <label className="text-sm text-[#6b7280]">Comments</label>
                    <textarea
                        name="comments"
                        maxLength={1000}
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 h-36 resize-y"
                        placeholder="You can enter a longer schedule or reflection here (up to 1000 characters)."
                    />
                </div>

                {/* Score */}
                <div className="border-t border-[#e5e7eb] pt-4 mb-4">
                    <p className="text-sm text-[#6b7280]">Daily Score</p>
                    <h3 className="text-2xl font-semibold text-[#1f2937]">{calculateScore()} / 100</h3>
                </div>


                {/* Buttons */}
                <div className="flex justify-end gap-3">
                    <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg text-[#6b7280] hover:bg-[#f3f4f6]">
                        Cancel
                    </button>
                    <button onClick={openShareForForm} className="px-4 py-2 border border-[#e5e7eb] rounded-lg text-[#6b7280] hover:bg-[#f3f4f6]">Share</button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-[#fb923c] text-white rounded-lg hover:opacity-90 transition">
                        Save
                    </button>
                </div>

                {isShareOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                        <div className="bg-white w-full max-w-lg p-4 rounded shadow-lg">
                            <h3 className="text-lg font-semibold mb-2">Share Sadhana</h3>
                            <p className="text-sm text-gray-600 mb-3">Share current form data with your mentor via WhatsApp or Email.</p>

                            <div className="flex gap-2 mb-3">
                                <button onClick={() => handleShareWhatsApp()} className="px-3 py-2 bg-green-500 text-white rounded">WhatsApp</button>
                                <button onClick={() => handleShareEmail()} className="px-3 py-2 bg-blue-600 text-white rounded">Email</button>
                                <button onClick={() => handleCopy()} className="px-3 py-2 border rounded">Copy</button>
                                <button onClick={closeShare} className="ml-auto px-3 py-2 border rounded">Close</button>
                            </div>

                            <textarea readOnly value={buildShareText()} className="w-full h-48 border p-2 rounded text-sm" />
                        </div>
                    </div>
                )}

                <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-3">History</h3>

                    {history.length === 0 && (
                        <p className="text-sm text-gray-500">No history yet</p>
                    )}

                    <div className="space-y-3">
                        {history.map((item, index) => (
                            <div
                                key={index}
                                className="border border-gray-200 rounded-lg p-3 bg-gray-50"
                            >
                                <div className="flex justify-between">
                                    <span className="font-medium">{formatDate(item.date)}</span>
                                    <span className="text-sm">Score: {item.score}/100</span>
                                </div>

                                <p className="text-sm text-gray-600 mt-1">
                                    🕉 Rounds: {item.rounds} | 😴 Rest: {item.rest} min
                                </p>
                                <div className="mt-2 flex gap-2">
                                    <button onClick={() => handleShareWhatsApp(item)} className="px-2 py-1 bg-green-500 text-white rounded text-sm">WhatsApp</button>
                                    <button onClick={() => handleShareEmail(item)} className="px-2 py-1 bg-blue-600 text-white rounded text-sm">Email</button>
                                    <button onClick={() => handleCopy(item)} className="px-2 py-1 border rounded text-sm">Copy</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
