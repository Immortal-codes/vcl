import { useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { useEffect } from "react";



import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

export default function SadhanaTracker() {

    const [filter, setFilter] = useState("month");
    const [history, setHistory] = useState<{ date: string; score: number }[]>([]);

    //     const formatFormData = () => {
    //         const score = calculateScore();

    //         return `
    // Sadhana Tracker Report

    // Date: ${form.date}

    // Wake Time: ${form.wakeHour}:${form.wakeMinute} ${form.wakePeriod}
    // Sleep Time: ${form.sleepHour}:${form.sleepMinute} ${form.sleepPeriod}

    // Rounds: ${form.rounds}
    // Chanting Time: ${form.chantingHour}:${form.chantingMinute} ${form.chantingPeriod}

    // Hearing: ${form.hearingTopic} (${form.hearing} min)
    // Reading: ${form.readingTopic} (${form.reading} min)

    // Service: ${form.serviceName} (${form.service} min)

    // Regulative Principles:
    // - No Meat: ${form.rp_noMeat ? "Yes" : "No"}
    // - No Gambling: ${form.rp_noGambling ? "Yes" : "No"}
    // - No Intox: ${form.rp_noIntox ? "Yes" : "No"}
    // - No Illicit: ${form.rp_noIllicit ? "Yes" : "No"}

    // Diet:
    // - Milk: ${form.diet_milk ? "Yes" : "No"}
    // - Fruit: ${form.diet_fruit ? "Yes" : "No"}
    // - Meals: ${form.diet_meals ? "Yes" : "No"}

    // Comments: ${form.comments}

    // Score: ${score}/100
    // `;
    //     };


    // const shareShortEmail = () => {
    //     const subject = encodeURIComponent("Daily Sadhana Summary");
    //     const body = encodeURIComponent(generateShortConclusion());

    //     window.location.href = `mailto:?subject=${subject}&body=${body}`;
    // };

    // const getChartData = () => {
    //     const now = new Date();

    //     return history
    //         .filter(item => {
    //             const d = new Date(item.date);

    //             if (filter === "week") {
    //                 return (now.getTime() - d.getTime()) <= 7 * 86400000;
    //             }

    //             if (filter === "month") {
    //                 return d.getMonth() === now.getMonth();
    //             }

    //             return true; // year
    //         })
    //         .map(item => {
    //             const full = JSON.parse(localStorage.getItem("sadhana-full") || "{}")[item.date];

    //             return {
    //                 date: item.date,
    //                 score: item.score,
    //                 wake: full?.wake || 0,
    //                 sleep: full?.sleep || 0,
    //                 rounds: full?.rounds || 0,
    //                 rest: full?.rest || 0,
    //                 hearing: full?.hearing || 0,
    //                 reading: full?.reading || 0,
    //             };
    //         });
    // };


    const GraphCard = ({ title, dataKey }: any) => {
        return (
            <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-xl p-4">
                <h3 className="text-sm text-[#6b7280] mb-2">{title}</h3>

                <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={getChartData()}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" hide />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey={dataKey} stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        );
    };



    const generateShortConclusion = () => {
        const score = calculateScore();

        return `
🧘 Daily Sadhana Summary

📅 Date: ${form.date}

⏰ Wake: ${form.wakeHour}:${form.wakeMinute} ${form.wakePeriod}
🌙 Sleep: ${form.sleepHour}:${form.sleepMinute} ${form.sleepPeriod}

🕉 Rounds: ${form.rounds}
🕉 Chanting Time: ${form.chantingHour}:${form.chantingMinute} ${form.chantingPeriod}

📖 Reading: ${form.reading} min
🎧 Hearing: ${form.hearing} min

🔥 Regulative Principles:
- Meat: ${form.rp_noMeat ? "✔️" : "❌"}
- Gambling: ${form.rp_noGambling ? "✔️" : "❌"}
- Intox: ${form.rp_noIntox ? "✔️" : "❌"}
- Illicit: ${form.rp_noIllicit ? "✔️" : "❌"}

💬 Comment: ${form.comments || "—"}

🏆 Score: ${score}/100
`;
    };

    const handleSave = () => {
        const today = form.date || new Date().toISOString().split("T")[0];

        const newEntry = {
            date: today,
            score: calculateScore(),
        };

        setHistory(prev => {
            const filtered = prev.filter(item => item.date !== today);
            return [...filtered, newEntry];
        });
    };


    const shareShortWhatsApp = () => {
        const text = encodeURIComponent(generateShortConclusion());
        window.open(`https://wa.me/?text=${text}`, "_blank");
    };

    const downloadShortTXT = () => {
        const blob = new Blob([generateShortConclusion()], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `sadhana-summary-${form.date || "report"}.txt`;
        link.click();
    };

    const formatFormData = () => {
        const score = calculateScore();

        return `
🧘‍♂️ Sadhana Tracker Report

📅 Date: ${form.date}

⏰ Wake Time: ${form.wakeHour}:${form.wakeMinute} ${form.wakePeriod}
🌙 Sleep Time: ${form.sleepHour}:${form.sleepMinute} ${form.sleepPeriod}

🕉 Chanting Rounds: ${form.rounds}
🕉 Chanting End Time: ${form.chantingHour}:${form.chantingMinute} ${form.chantingPeriod}

----------------------------------

🔥 Four Regulative Principles
(Rise above Animal Consciousness and become Human)

- No Meat Eating: ${form.rp_noMeat ? "Yes" : "No"}
- No Gambling: ${form.rp_noGambling ? "Yes" : "No"}
- No Intoxication: ${form.rp_noIntox ? "Yes" : "No"}
- No Illicit Sex: ${form.rp_noIllicit ? "Yes" : "No"}

----------------------------------

🙏 Association of Sadhu (Devotees)

- Last Sunday Temple Association: ${form.assoc_sunday ? "Yes" : "No"}
- Last 15 Days Mentor / Counselor Connect: ${form.assoc_mentor ? "Yes" : "No"}
- Last Month Festival Attended: ${form.assoc_festival ? "Yes" : "No"}
- Last 3 Months Dham Visit: ${form.assoc_dham ? "Yes" : "No"}

----------------------------------

📚 Books

- Read Last Weekend Spiritual Book: ${form.book_spiritual ? "Yes" : "No"}
- Read Last Weekend Self Help (Spiritual Based): ${form.book_selfhelp ? "Yes" : "No"}

----------------------------------

🕉 Chanting

- Yesterday Chanting Done: ${form.chanting_done ? "Yes" : "No"}
- Chanting is Attentive: ${form.chanting_attentive ? "Yes" : "No"}

----------------------------------

🥗 Diet

- Daily Drink Milk / Dahi: ${form.diet_milk ? "Yes" : "No"}
- Daily Eat Any Fruit: ${form.diet_fruit ? "Yes" : "No"}
- Taking 3 Times Food (Minimum): ${form.diet_meals ? "Yes" : "No"}

----------------------------------

😴 Rest

- Day Rest Duration: ${form.rest} min

----------------------------------

🎧 Hearing

- Topic: ${form.hearingTopic}
- Duration: ${form.hearing} min

----------------------------------

📖 Reading

- Topic: ${form.readingTopic}
- Duration: ${form.reading} min

----------------------------------

🎯 Personal Self Time / Hobby

- Activity: ${form.serviceName}
- Duration: ${form.service} min

----------------------------------

📝 Comments

${form.comments}

----------------------------------

🏆 Final Score: ${score} / 100
`;
    };

    // const downloadTXT = () => {
    //     const blob = new Blob([formatFormData()], { type: "text/plain" });
    //     const link = document.createElement("a");
    //     link.href = URL.createObjectURL(blob);
    //     link.download = `sadhana-${form.date || "report"}.txt`;
    //     link.click();
    // };

    // const downloadCSV = () => {
    //     const headers = Object.keys(form).join(",");
    //     const values = Object.values(form).join(",");

    //     const csvContent = `${headers}\n${values}`;

    //     const blob = new Blob([csvContent], { type: "text/csv" });
    //     const link = document.createElement("a");
    //     link.href = URL.createObjectURL(blob);
    //     link.download = `sadhana-${form.date || "report"}.csv`;
    //     link.click();
    // };

    const shareWhatsApp = () => {
        const text = encodeURIComponent(formatFormData());
        window.open(`https://wa.me/?text=${text}`, "_blank");
    };

    const shareEmail = () => {
        const subject = encodeURIComponent("My Sadhana Report");
        const body = encodeURIComponent(formatFormData());

        window.location.href = `mailto:?subject=${subject}&body=${body}`;
    };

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
        mp_mangalArti: false,
        mp_narshingArti: false,
        mp_tulasiArti: false,
        mp_sikshastakam: false,
        mp_16Rounds: false,
        mp_guruPooja: false,
        mp_sbClass: false,
        rp_noMeat: false,
        rp_noGambling: false,
        rp_noIntox: false,
        rp_noIllicit: false,
        assoc_sunday: false,
        assoc_mentor: false,
        assoc_festival: false,
        assoc_dham: false,
        book_spiritual: false,
        book_selfhelp: false,
        chanting_done: false,
        chanting_attentive: false,
        diet_milk: false,
        diet_fruit: false,
        diet_meals: false,
        comments: "",
    });

    const handleChange = (e: any) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const getTimeInMinutes = (hour: any, minute: any, period: any) => {
        if (!hour || !minute) return null;
        let h = parseInt(hour);
        const m = parseInt(minute);
        if (period === "PM" && h !== 12) h += 12;
        if (period === "AM" && h === 12) h = 0;
        return h * 60 + m;
    };

    const calculateScore = () => {
        const wake = getTimeInMinutes(form.wakeHour, form.wakeMinute, form.wakePeriod);
        const sleep = getTimeInMinutes(form.sleepHour, form.sleepMinute, form.sleepPeriod);
        const chantTime = getTimeInMinutes(form.chantingHour, form.chantingMinute, form.chantingPeriod);

        let score = 0;

        // 🌅 Wakeup
        if (wake !== null) {
            if (wake < 7 * 60) score += 10;
            else if (wake <= 9 * 60) score += 5;
            else score += 0;
        }

        // 🌙 Sleep
        if (sleep !== null) {
            if (sleep < 22 * 60 + 30) score += 10;
            else if (sleep <= 24 * 60 + 30) score += 5;
            else score += 0;
        }

        // 🕉 Chanting Rounds
        if (form.rounds === 16) score += 20;
        else if (form.rounds > 8) score += 10;
        else if (form.rounds < 8 && form.rounds >= 2) score += 5;
        else score += 0;

        // 🕉 Chanting Timing
        if (chantTime !== null) {
            if (chantTime < 8 * 60) score += 20;
            else if (chantTime <= 20 * 60) score += 5;
            else score += 0;
        }

        // 🔥 Regulative Principles
        const regulativeAllFollowed =
            form.rp_noMeat && form.rp_noGambling && form.rp_noIntox && form.rp_noIllicit;
        score += regulativeAllFollowed ? 10 : 0;

        // 🙏 Association
        const assocScore = [
            form.assoc_sunday,
            form.assoc_mentor,
            form.assoc_festival,
            form.assoc_dham,
        ].filter(Boolean).length;
        score += assocScore * 5;

        // 📚 Books
        if (form.book_spiritual) score += 5;
        if (form.book_selfhelp) score += 5;

        // 🥗 Diet
        const dietScore = [form.diet_milk, form.diet_fruit, form.diet_meals].filter(Boolean).length;
        score += dietScore * 5;

        // 📖 Reading / Hearing
        score += form.reading >= 30 ? 10 : form.reading >= 15 ? 5 : 0;
        score += form.hearing >= 30 ? 10 : form.hearing >= 15 ? 5 : 0;

        // 😴 Rest penalty
        if (form.rest > 89) score -= 5;

        return score;
    };

    // const calculateStreak = () => {
    //     const sorted = [...history].sort((a, b) => a.date.localeCompare(b.date));

    //     let streak = 0;
    //     let currentDate = new Date();

    //     for (let i = sorted.length - 1; i >= 0; i--) {
    //         const entryDate = new Date(sorted[i].date);

    //         const diff =
    //             (currentDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24);

    //         if (Math.floor(diff) === streak && sorted[i].score > 0) {
    //             streak++;
    //         } else {
    //             break;
    //         }
    //     }

    //     return streak;
    // };

    // const generateYearData = () => {
    //     const days = [];
    //     const start = new Date(new Date().getFullYear(), 0, 1);

    //     for (let i = 0; i < 365; i++) {
    //         const d = new Date(start);
    //         d.setDate(start.getDate() + i);

    //         const dateStr = d.toISOString().split("T")[0];
    //         const entry = history.find(h => h.date === dateStr);

    //         days.push({
    //             date: dateStr,
    //             score: entry?.score || 0,
    //         });
    //     }

    //     return days;
    // };


    const getChartData = () => {
        return history.map(item => {
            const full = JSON.parse(localStorage.getItem("sadhana-full") || "{}")[item.date];

            return {
                date: item.date,
                score: item.score,
                wake: full?.wake || 0,
                sleep: full?.sleep || 0,
                rounds: full?.rounds || 0,
                rest: full?.rest || 0,
                hearing: full?.hearing || 0,
                reading: full?.reading || 0,
            };
        });
    };


    const handleSaves = () => {
        const today = form.date || new Date().toISOString().split("T")[0];
        const score = calculateScore();

        // history (score)
        setHistory(prev => {
            const filtered = prev.filter(item => item.date !== today);
            return [...filtered, { date: today, score }];
        });

        // full data save
        const fullData = JSON.parse(localStorage.getItem("sadhana-full") || "{}");

        fullData[today] = {
            wake: getTimeInMinutes(form.wakeHour, form.wakeMinute, form.wakePeriod),
            sleep: getTimeInMinutes(form.sleepHour, form.sleepMinute, form.sleepPeriod),
            rounds: form.rounds,
            rest: form.rest,
            hearing: form.hearing,
            reading: form.reading,
        };

        localStorage.setItem("sadhana-full", JSON.stringify(fullData));
    };

    useEffect(() => {
        const saved = localStorage.getItem("sadhana-history");
        if (saved) setHistory(JSON.parse(saved));
    }, []);

    useEffect(() => {
        localStorage.setItem("sadhana-history", JSON.stringify(history));
    }, [history]);

    return (
        <div className="min-h-screen bg-[#f5f6f8] flex items-center justify-center p-6 text-[#1f2937]">
            <div className="w-full max-w-2xl bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-6 shadow-lg">

                {/* Header */}
                <div className="flex justify-between flex items-center justify-center items-center mb-6">
                    <h2 className="text-xl font-semibold">NeoPyhtes Sadhana Tracker</h2>
                </div>

                {/* <div className="flex gap-2 mb-4">
                    {["week", "month", "year"].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1 rounded-lg text-sm ${filter === f ? "bg-[#fb923c] text-white" : "border border-[#e5e7eb]"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div> */}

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

                    {/* Chanting End Time */}
                    <div className="mb-4">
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

                <div className="space-y-6 mb-6">

                    {/* 🔥 Regulative Principles */}
                    <div>
                        <h3 className="text-sm text-[#6b7280] uppercase tracking-wide mb-2">
                            Four Regulative Principles
                        </h3>
                        <p className="text-sm text-[#9ca3af] mb-3">
                            Rise above Animal Consciousness and become Human
                        </p>

                        <div className="grid grid-cols-2 gap-2">
                            {[
                                ["rp_noMeat", "No Meat Eating"],
                                ["rp_noGambling", "No Gambling"],
                                ["rp_noIntox", "No Intoxication"],
                                ["rp_noIllicit", "No Illicit Sex"],
                            ].map(([name, label]) => (
                                <label key={name} className="flex items-center gap-2 text-sm text-[#6b7280]">
                                    <input
                                        type="checkbox"
                                        name={name}
                                        onChange={handleChange}
                                        className="accent-[#fb923c]"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 🙏 Association */}
                    <div>
                        <h3 className="text-sm text-[#6b7280] uppercase tracking-wide mb-3">
                            Association of Sadhu (Devotees)
                        </h3>

                        <div className="space-y-2">
                            {[
                                ["assoc_sunday", "Last Sunday Temple Association"],
                                ["assoc_mentor", "Last 15 days Mentor / Counselor Connect"],
                                ["assoc_festival", "Last Month Festival Attended"],
                                ["assoc_dham", "Last 3 Months Dham Visit"],
                            ].map(([name, label]) => (
                                <label key={name} className="flex items-center gap-2 text-sm text-[#6b7280]">
                                    <input
                                        type="checkbox"
                                        name={name}
                                        onChange={handleChange}
                                        className="accent-[#fb923c]"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 📚 Books */}
                    <div>
                        <h3 className="text-sm text-[#6b7280] uppercase tracking-wide mb-3">
                            Books
                        </h3>

                        <div className="space-y-2">
                            {[
                                ["book_spiritual", "Read Last Weekend Spiritual Book"],
                                ["book_selfhelp", "Read Last Weekend Self Help (Spiritual Based)"],
                            ].map(([name, label]) => (
                                <label key={name} className="flex items-center gap-2 text-sm text-[#6b7280]">
                                    <input
                                        type="checkbox"
                                        name={name}
                                        onChange={handleChange}
                                        className="accent-[#fb923c]"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 🕉 Chanting */}
                    <div>
                        <h3 className="text-sm text-[#6b7280] uppercase tracking-wide mb-3">
                            Chanting
                        </h3>

                        <div className="space-y-2">
                            {[
                                ["chanting_done", "Yesterday Chanting Done"],
                                ["chanting_attentive", "Chanting is Attentive"],
                            ].map(([name, label]) => (
                                <label key={name} className="flex items-center gap-2 text-sm text-[#6b7280]">
                                    <input
                                        type="checkbox"
                                        name={name}
                                        onChange={handleChange}
                                        className="accent-[#fb923c]"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 🥗 Diet */}
                    <div>
                        <h3 className="text-sm text-[#6b7280] uppercase tracking-wide mb-3">
                            Diet
                        </h3>

                        <div className="space-y-2">
                            {[
                                ["diet_milk", "Daily Drink Milk / Dahi"],
                                ["diet_fruit", "Daily Eat Any Fruit"],
                                ["diet_meals", "Taking 3 Times Food (Minimum)"],
                            ].map(([name, label]) => (
                                <label key={name} className="flex items-center gap-2 text-sm text-[#6b7280]">
                                    <input
                                        type="checkbox"
                                        name={name}
                                        onChange={handleChange}
                                        className="accent-[#fb923c]"
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>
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
                    <label className="text-sm text-[#6b7280]">Personal Hearing Topic (Only GBC & VOICE Curated Lectures and Courses)</label>
                    <input
                        type="text"
                        name="hearingTopic"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                    <label className="text-sm text-[#6b7280]">Personal Hearing Duration</label>
                    <input
                        type="number"
                        name="hearing"
                        placeholder="(min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>

                {/* Reading */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Personal Reading (Only Srila Prabhupada Books Consider )</label>
                    <input
                        type="text"
                        name="readingTopic"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                    <label className="text-sm text-[#6b7280]">Personal Reading Duration</label>
                    <input
                        type="number"
                        name="reading"
                        placeholder="(min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>

                {/* Service */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Any Hobby you Perform, Your Personal Self Time (Cooking, Instrument, Course, Training, Painting, Gaming, GYM, Anything for Your Persoanl Happiness)</label>
                    <input
                        type="text"
                        name="serviceName"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                    <label className="text-sm text-[#6b7280]">Hobby Perform Duration</label>
                    <input
                        type="number"
                        name="service"
                        placeholder="(min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2"
                    />
                </div>

                {/* Comments */}
                <div className="mb-6">
                    <label className="text-sm text-[#6b7280]">Comments</label>
                    <textarea
                        name="comments"
                        maxLength={140}
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 h-24 resize-none"
                    />
                </div>

                {/* Score */}
                <div className="border-t border-[#e5e7eb] pt-4 mb-4">
                    <p className="text-sm text-[#6b7280]">Daily Score</p>
                    <h3 className="text-2xl font-semibold text-[#1f2937]">{calculateScore()} / 100</h3>
                </div>

                {/* 🔥 Streak
                <div className="mt-4 border-t border-[#e5e7eb] pt-4">
                    <p className="text-sm text-[#6b7280]">Current Streak</p>
                    <h3 className="text-2xl font-semibold">
                        🔥 {calculateStreak()} days
                    </h3>
                </div> */}

                {/* 🔥 Heatmap */}
                {/* <div className="mt-6">
                    <p className="text-sm text-[#6b7280] mb-2">Sadhana Heatmap</p>

                    <div className="grid grid-cols-20 gap-1">
                        {generateYearData().map((day, i) => {
                            let bg = "#ebedf0";

                            if (day.score > 80) bg = "#16a34a";
                            else if (day.score > 50) bg = "#4ade80";
                            else if (day.score > 20) bg = "#86efac";
                            else if (day.score > 0) bg = "#dcfce7";

                            return (
                                <div
                                    key={i}
                                    title={`${day.date} - ${day.score}`}
                                    className="w-3 h-3 rounded-sm"
                                    style={{ backgroundColor: bg }}
                                />
                            );
                        })}
                    </div>
                </div> */}

                {/* Buttons */}
                <div className="flex justify-end gap-3">
                    <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg text-[#6b7280] hover:bg-[#f3f4f6]">
                        Cancel
                    </button>
                    <button className="px-4 py-2 bg-[#fb923c] text-white rounded-lg hover:opacity-90 transition">
                        Save
                    </button>

                    {/* <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-[#fb923c] text-white rounded-lg hover:opacity-90 transition">
                        Save
                    </button> */}
                </div>


                {/* <div className="mt-8">
                    <h2 className="text-lg font-semibold mb-4">Progress Analytics</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <GraphCard title="Wakeup Time" dataKey="wake" />
                        <GraphCard title="Sleep Time" dataKey="sleep" />

                        <GraphCard title="Chanting Rounds" dataKey="rounds" />
                        <GraphCard title="Day Rest (min)" dataKey="rest" />

                        <GraphCard title="Hearing (min)" dataKey="hearing" />
                        <GraphCard title="Reading (min)" dataKey="reading" />

                        <GraphCard title="Daily Score" dataKey="score" />

                    </div>
                </div> */}

                <div className="flex flex-wrap justify-end gap-3 mt-4">

                    {/* <button onClick={downloadTXT}
                        className="px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm">
                        Download TXT
                    </button>

                    <button onClick={downloadCSV}
                        className="px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm">
                        Download CSV
                    </button> */}

                    <button onClick={shareWhatsApp}
                        className="px-3 py-2 bg-green-500 text-white rounded-lg text-sm">
                        Share on WhatsApp
                    </button>

                    <button onClick={shareEmail}
                        className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm">
                        Share on  Email
                    </button>


                    {/* <div className="flex flex-wrap justify-end gap-3 mt-3">

                        <button onClick={downloadShortTXT}
                            className="px-3 py-2 border border-[#e5e7eb] rounded-lg text-sm">
                            Summary TXT
                        </button>

                        <button onClick={shareShortWhatsApp}
                            className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm">
                            WhatsApp Summary
                        </button>

                        <button onClick={shareShortEmail}
                            className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm">
                            Email Summary
                        </button>

                    </div> */}

                </div>

            </div>
        </div>
    );
}
