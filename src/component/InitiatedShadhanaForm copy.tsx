import { useState } from "react";
import "react-datepicker/dist/react-datepicker.css";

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

    const handleChange = (e: any) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    };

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
    return (
        <div className="min-h-screen bg-[#f5f6f8] flex items-center justify-center p-6 text-[#1f2937]">
            <div className="w-full max-w-2xl bg-[#ffffff] border border-[#e5e7eb] rounded-2xl p-6 shadow-lg">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold">Sadhana Tracker</h2>
                    <button className="text-[#6b7280] hover:text-[#1f2937] text-lg">✕</button>
                </div>

                {/* Date */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Date</label>
                    <input
                        type="date"
                        name="date"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                </div>
                  

                {/* Sleep Time */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Previous Night Sleep Time</label>
                    <div className="flex gap-2 mt-1">
                        <input name="sleepHour" placeholder="HH" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]" />
                        <input name="sleepMinute" placeholder="MM" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]" />
                        <select name="sleepPeriod" onChange={handleChange} className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]">
                            <option>AM</option>
                            <option>PM</option>
                        </select>
                    </div>
                </div>

                {/* Wakeup Time */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Morning Wakeup Time</label>
                    <div className="flex gap-2 mt-1">
                        <input name="wakeHour" placeholder="HH" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]" />
                        <input name="wakeMinute" placeholder="MM" onChange={handleChange} className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]" />
                        <select name="wakePeriod" onChange={handleChange} className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]">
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
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />

                    {/* ✅ Chanting End Time */}
                    <label className="text-sm text-[#6b7280] mt-3 block">
                        Chanting End Time
                    </label>
                    <div className="flex gap-2 mt-1">
                        <input
                            name="chantingHour"
                            placeholder="HH"
                            onChange={handleChange}
                            className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                        />
                        <input
                            name="chantingMinute"
                            placeholder="MM"
                            onChange={handleChange}
                            className="w-16 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                        />
                        <select
                            name="chantingPeriod"
                            onChange={handleChange}
                            className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                        >
                            <option>AM</option>
                            <option>PM</option>
                        </select>
                    </div>
                </div>

                {/* ✅ Morning Program Detailed Section */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280] block mb-2 uppercase tracking-wide">
                        Morning Program
                    </label>

                    <div className="grid grid-cols-2 gap-2">

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_mangalArti" onChange={handleChange} className="accent-[#fb923c] w-4 h-4 focus:ring-2 focus:ring-[#fb923c]/50" />
                            Mangal Arti
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_narshingArti" onChange={handleChange} className="accent-[#fb923c] w-4 h-4 focus:ring-2 focus:ring-[#fb923c]/50" />
                            Narshing Arti
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_tulasiArti" onChange={handleChange} className="accent-[#fb923c] w-4 h-4 focus:ring-2 focus:ring-[#fb923c]/50" />
                            Tulasi Arti
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_sikshastakam" onChange={handleChange} className="accent-[#fb923c] w-4 h-4 focus:ring-2 focus:ring-[#fb923c]/50" />
                            Sikshastakam
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_16Rounds" onChange={handleChange} className="accent-[#fb923c] w-4 h-4 focus:ring-2 focus:ring-[#fb923c]/50" />
                            Chanting 16 Rounds
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_guruPooja" onChange={handleChange} className="accent-[#fb923c] w-4 h-4 focus:ring-2 focus:ring-[#fb923c]/50" />
                            Guru Pooja
                        </label>

                        <label className="flex items-center gap-2 text-sm text-[#6b7280]">
                            <input type="checkbox" name="mp_sbClass" onChange={handleChange} className="accent-[#fb923c] w-4 h-4 focus:ring-2 focus:ring-[#fb923c]/50" />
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
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                </div>

                {/* Hearing */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Personal Hearing</label>
                    <input
                        type="text"
                        name="hearingTopic"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                    <input
                        type="number"
                        name="hearing"
                        placeholder="Duration (min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                </div>

                {/* Reading */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Personal Reading (Only Srila Prabhupada, Previous Acharya and Maharaj Books Consider )</label>
                    <input
                        type="text"
                        name="readingTopic"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                    <input
                        type="number"
                        name="reading"
                        placeholder="Duration (min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                </div>

                {/* Service */}
                <div className="mb-4">
                    <label className="text-sm text-[#6b7280]">Any Other Activity related to Devotional Service (Cooking,Instrument,Course,Training,Paiting,Anything for Guru and Gauranga)</label>
                    <input
                        type="text"
                        name="serviceName"
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                    <input
                        type="number"
                        name="service"
                        placeholder="Duration (min)"
                        onChange={handleChange}
                        className="w-full mt-2 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                </div>

                {/* Comments */}
                <div className="mb-6">
                    <label className="text-sm text-[#6b7280]">Comments</label>
                    <textarea
                        name="comments"
                        maxLength={140}
                        onChange={handleChange}
                        className="w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px Ascent 3 py-2 h-24 resize-none text-[#1f2937] focus:outline-none focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20 hover:bg-[#f9fafb]"
                    />
                </div>
                    
                     {/* Score */}
                <div className="border-t border-[#e5e7eb] pt-4 mb-4">
                    <p className="text-sm text-[#6b7280]">Daily Score</p>
                    <h3 className="text-2xl font-semibold">{calculateScore()} / 100</h3>
                </div>


                {/* Buttons */}
                <div className="flex justify-end gap-3">
                    <button className="px-4 py-2 border border-[#e5e7eb] rounded-lg text-[#6b7280] hover:bg-[#f3f4f6]">
                        Cancel
                    </button>
                    <button className="px-4 py-2 bg-[#fb923c] text-white rounded-lg hover:bg-[#ea580c] transition">
                        Save
                    </button>
                </div>

            </div>
        </div>
    );
}
