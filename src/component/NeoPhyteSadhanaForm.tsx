import { useEffect, useState } from "react";

type HistoryItem = {
    date: string;
    rounds: number;
    rest: number;
    morningProgram: boolean;
    score: number;
    [key: string]: string | number | boolean;
};

const initialForm = {
    date: "",

    sleepHour: "",
    sleepMinute: "",
    sleepPeriod: "PM",

    wakeHour: "",
    wakeMinute: "",
    wakePeriod: "AM",

    morningProgram: false,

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

    comments: "",
};

export default function SadhanaTracker() {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [form, setForm] = useState(initialForm);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value, type } = e.target;

        setForm((previousForm) => ({
            ...previousForm,

            [name]:
                type === "checkbox"
                    ? (e.target as HTMLInputElement).checked
                    : type === "number"
                      ? value === ""
                          ? 0
                          : Number(value)
                      : value,
        }));
    };

    const getTimeInMinutes = (
        hour: string,
        minute: string,
        period: string
    ): number | null => {
        if (hour === "" || minute === "") {
            return null;
        }

        let h = Number(hour);
        const m = Number(minute);

        if (
            Number.isNaN(h) ||
            Number.isNaN(m) ||
            h < 1 ||
            h > 12 ||
            m < 0 ||
            m > 59
        ) {
            return null;
        }

        if (period === "PM" && h !== 12) {
            h += 12;
        }

        if (period === "AM" && h === 12) {
            h = 0;
        }

        return h * 60 + m;
    };

    const calculateScore = (): number => {
        const wakeTime = getTimeInMinutes(
            form.wakeHour,
            form.wakeMinute,
            form.wakePeriod
        );

        const sleepTime = getTimeInMinutes(
            form.sleepHour,
            form.sleepMinute,
            form.sleepPeriod
        );

        const chantingTime = getTimeInMinutes(
            form.chantingHour,
            form.chantingMinute,
            form.chantingPeriod
        );

        let score = 0;

        // Morning Wake-up Time: Maximum 10 marks
        if (wakeTime !== null) {
            if (wakeTime < 7 * 60) {
                score += 10;
            } else if (wakeTime <= 9 * 60) {
                score += 5;
            }
        }

        // Previous Night Sleep Time: Maximum 10 marks
        if (sleepTime !== null) {
            const tenThirtyPM = 22 * 60 + 30;
            const midnight = 24 * 60;

            if (sleepTime >= 12 * 60 && sleepTime <= tenThirtyPM) {
                score += 10;
            } else if (
                (sleepTime > tenThirtyPM && sleepTime < midnight) ||
                sleepTime <= 30
            ) {
                score += 5;
            }
        }

        // Morning Program: Maximum 10 marks
        if (form.morningProgram) {
            score += 10;
        }

        // Chanting Rounds: Maximum 20 marks
        if (form.rounds >= 16) {
            score += 20;
        } else if (form.rounds >= 9) {
            score += 10;
        } else if (form.rounds >= 2) {
            score += 5;
        }

        // Chanting End Time: Maximum 20 marks
        if (chantingTime !== null) {
            if (chantingTime <= 8 * 60) {
                score += 20;
            } else if (chantingTime <= 20 * 60) {
                score += 5;
            }
        }

        // Personal Reading: Maximum 10 marks
        if (form.reading >= 30) {
            score += 10;
        } else if (form.reading >= 15) {
            score += 5;
        }

        // Personal Hearing: Maximum 10 marks
        if (form.hearing >= 30) {
            score += 10;
        } else if (form.hearing >= 15) {
            score += 5;
        }

        // Hobby / Other Spiritual Activity: Maximum 10 marks
        if (form.service >= 30) {
            score += 10;
        } else if (form.service >= 15) {
            score += 5;
        }

        return Math.max(0, Math.min(100, score));
    };

    const formatTime = (
        hour: string,
        minute: string,
        period: string
    ): string => {
        if (!hour || minute === "") {
            return "Not entered";
        }

        return `${hour}:${String(minute).padStart(2, "0")} ${period}`;
    };

    const formatFormData = (): string => {
        const score = calculateScore();

        return `*NeoPhytes Sadhana Report*
${form.date || "Date not selected"}

 *Wake-up:* ${formatTime(
            form.wakeHour,
            form.wakeMinute,
            form.wakePeriod
        )}
 *Sleep:* ${formatTime(
            form.sleepHour,
            form.sleepMinute,
            form.sleepPeriod
        )}
 *Morning Program:* ${form.morningProgram ? "Done" : "Not Done"}

 *Chanting:* ${form.rounds} rounds
*Completed by:* ${formatTime(
            form.chantingHour,
            form.chantingMinute,
            form.chantingPeriod
        )}

*Day Rest:* ${form.rest || 0} min

*Hearing:* ${form.hearingTopic.trim() || "Not mentioned"} — ${
            form.hearing || 0
        } min

*Reading:* ${form.readingTopic.trim() || "Not mentioned"} — ${
            form.reading || 0
        } min

*Hobby / Spiritual Activity:* ${
            form.serviceName.trim() || "Not mentioned"
        } — ${form.service || 0} min

*Comments:* ${form.comments.trim() || "No comments"}

*Daily Score: ${score}/100*

_Hare Krishna_`;
    };

    const openLink = (url: string) => {
        const anchor = document.createElement("a");

        anchor.href = url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";

        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
    };

    const shareWhatsApp = () => {
        try {
            const report = formatFormData();
            const encodedMessage = encodeURIComponent(report);

            const isMobile =
                /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

            const whatsappUrl = isMobile
                ? `https://wa.me/?text=${encodedMessage}`
                : `https://web.whatsapp.com/send?text=${encodedMessage}`;

            const newWindow = window.open(
                whatsappUrl,
                "_blank",
                "noopener,noreferrer"
            );

            if (!newWindow) {
                window.location.href = `https://wa.me/?text=${encodedMessage}`;
            }
        } catch (error) {
            console.error("WhatsApp sharing error:", error);

            window.alert(
                "Unable to open WhatsApp. Please check your browser popup settings."
            );
        }
    };

    const shareEmail = () => {
        try {
            const subject = "My Sadhana Tracker Report";
            const report = formatFormData();

            const mailtoUrl =
                `mailto:?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(report)}`;

            const anchor = document.createElement("a");

            anchor.href = mailtoUrl;
            anchor.style.display = "none";

            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
        } catch (error) {
            console.error("Email sharing error:", error);

            window.alert(
                "Unable to open email application. Please set a default email application on your device."
            );
        }
    };

    const shareReport = async () => {
        const report = formatFormData();

        if (navigator.share) {
            try {
                await navigator.share({
                    title: "NeoPhytes Sadhana Tracker Report",
                    text: report,
                });
            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    console.error("Native sharing error:", error);
                }
            }
        } else {
            try {
                await navigator.clipboard.writeText(report);

                window.alert(
                    "Report copied successfully. You can now paste and share it."
                );
            } catch (error) {
                console.error("Clipboard error:", error);

                window.alert("Unable to copy the report.");
            }
        }
    };

    const handleSave = () => {
        if (!form.date) {
            window.alert("Please select a date.");
            return;
        }

        const alreadyExists = history.some(
            (historyItem) => historyItem.date === form.date
        );

        if (alreadyExists) {
            window.alert("A report is already saved for this date.");
            return;
        }

        const newEntry: HistoryItem = {
            ...form,
            score: calculateScore(),
        };

        setHistory((previousHistory) => {
            const updatedHistory = [newEntry, ...previousHistory];

            localStorage.setItem(
                "sadhanaHistory",
                JSON.stringify(updatedHistory)
            );

            return updatedHistory;
        });

        window.alert("Sadhana report saved successfully.");
    };

    const handleCancel = () => {
        setForm(initialForm);
    };

    const deleteHistoryItem = (date: string) => {
        const shouldDelete = window.confirm(
            "Are you sure you want to delete this report?"
        );

        if (!shouldDelete) {
            return;
        }

        setHistory((previousHistory) => {
            const updatedHistory = previousHistory.filter(
                (historyItem) => historyItem.date !== date
            );

            localStorage.setItem(
                "sadhanaHistory",
                JSON.stringify(updatedHistory)
            );

            return updatedHistory;
        });
    };

    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem("sadhanaHistory");

            if (savedHistory) {
                const parsedHistory = JSON.parse(savedHistory);

                if (Array.isArray(parsedHistory)) {
                    setHistory(parsedHistory as HistoryItem[]);
                }
            }
        } catch (error) {
            console.error("Unable to load sadhana history:", error);
        }
    }, []);

    const inputClassName =
        "w-full mt-1 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-3 py-2 outline-none transition focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20";

    const timeInputClassName =
        "w-20 bg-[#ffffff] border border-[#e5e7eb] rounded-lg px-2 py-2 outline-none transition focus:border-[#fb923c] focus:ring-2 focus:ring-[#fb923c]/20";

    const score = calculateScore();

    return (
        <div className="min-h-screen bg-[#f5f6f8] p-4 text-[#1f2937] sm:p-6">
            <div className="mx-auto w-full max-w-2xl rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-lg sm:p-7">
                {/* Header */}

                <div className="mb-7 text-center">
                    <h1 className="text-2xl font-semibold">
                        NeoPhytes Sadhana Tracker
                    </h1>

                    <p className="mt-1 text-sm text-[#6b7280]">
                        Record and review your daily spiritual routine
                    </p>
                </div>

                {/* Date */}

                <div className="mb-5">
                    <label
                        htmlFor="date"
                        className="text-sm font-medium text-[#6b7280]"
                    >
                        Date
                    </label>

                    <input
                        id="date"
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        className={inputClassName}
                    />
                </div>

                {/* Previous Night Sleep Time */}

                <div className="mb-5">
                    <label className="text-sm font-medium text-[#6b7280]">
                        Previous Night Sleep Time
                    </label>

                    <div className="mt-2 flex flex-wrap gap-2">
                        <input
                            type="number"
                            name="sleepHour"
                            value={form.sleepHour}
                            min="1"
                            max="12"
                            placeholder="HH"
                            aria-label="Sleep hour"
                            onChange={handleChange}
                            className={timeInputClassName}
                        />

                        <input
                            type="number"
                            name="sleepMinute"
                            value={form.sleepMinute}
                            min="0"
                            max="59"
                            placeholder="MM"
                            aria-label="Sleep minute"
                            onChange={handleChange}
                            className={timeInputClassName}
                        />

                        <select
                            name="sleepPeriod"
                            value={form.sleepPeriod}
                            aria-label="Sleep period"
                            onChange={handleChange}
                            className={timeInputClassName}
                        >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                        </select>
                    </div>
                </div>

                {/* Morning Wake-up Time */}

                <div className="mb-5">
                    <label className="text-sm font-medium text-[#6b7280]">
                        Morning Wake-up Time
                    </label>

                    <div className="mt-2 flex flex-wrap gap-2">
                        <input
                            type="number"
                            name="wakeHour"
                            value={form.wakeHour}
                            min="1"
                            max="12"
                            placeholder="HH"
                            aria-label="Wake-up hour"
                            onChange={handleChange}
                            className={timeInputClassName}
                        />

                        <input
                            type="number"
                            name="wakeMinute"
                            value={form.wakeMinute}
                            min="0"
                            max="59"
                            placeholder="MM"
                            aria-label="Wake-up minute"
                            onChange={handleChange}
                            className={timeInputClassName}
                        />

                        <select
                            name="wakePeriod"
                            value={form.wakePeriod}
                            aria-label="Wake-up period"
                            onChange={handleChange}
                            className={timeInputClassName}
                        >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                        </select>
                    </div>
                </div>

                {/* Morning Program */}

                <div className="mb-5 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4">
                    <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#6b7280]">
                        Morning Program
                    </h2>

                    <label className="flex cursor-pointer items-center gap-3">
                        <input
                            type="checkbox"
                            name="morningProgram"
                            checked={form.morningProgram}
                            onChange={handleChange}
                            className="h-5 w-5 cursor-pointer accent-[#fb923c]"
                        />

                        <div>
                            <p className="text-sm font-medium text-[#1f2937]">
                                Morning Program Completed
                            </p>

                            <p className="mt-1 text-xs text-[#9ca3af]">
                                Select this option if you attended or completed
                                the morning program
                            </p>
                        </div>
                    </label>
                </div>

                {/* Chanting */}

                <div className="mb-5 rounded-xl border border-[#e5e7eb] p-4">
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#6b7280]">
                        Chanting
                    </h2>

                    <div className="mb-4">
                        <label
                            htmlFor="rounds"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Chanting Rounds
                        </label>

                        <input
                            id="rounds"
                            type="number"
                            name="rounds"
                            value={form.rounds}
                            min="0"
                            max="64"
                            onChange={handleChange}
                            className={inputClassName}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-[#6b7280]">
                            Chanting End Time
                        </label>

                        <div className="mt-2 flex flex-wrap gap-2">
                            <input
                                type="number"
                                name="chantingHour"
                                value={form.chantingHour}
                                min="1"
                                max="12"
                                placeholder="HH"
                                aria-label="Chanting end hour"
                                onChange={handleChange}
                                className={timeInputClassName}
                            />

                            <input
                                type="number"
                                name="chantingMinute"
                                value={form.chantingMinute}
                                min="0"
                                max="59"
                                placeholder="MM"
                                aria-label="Chanting end minute"
                                onChange={handleChange}
                                className={timeInputClassName}
                            />

                            <select
                                name="chantingPeriod"
                                value={form.chantingPeriod}
                                aria-label="Chanting period"
                                onChange={handleChange}
                                className={timeInputClassName}
                            >
                                <option value="AM">AM</option>
                                <option value="PM">PM</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Day Rest */}

                <div className="mb-5">
                    <label
                        htmlFor="rest"
                        className="text-sm font-medium text-[#6b7280]"
                    >
                        Day Rest Duration
                    </label>

                    <input
                        id="rest"
                        type="number"
                        name="rest"
                        value={form.rest}
                        min="0"
                        placeholder="Duration in minutes"
                        onChange={handleChange}
                        className={inputClassName}
                    />
                </div>

                {/* Personal Hearing */}

                <div className="mb-5 rounded-xl border border-[#e5e7eb] p-4">
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#6b7280]">
                        Personal Hearing
                    </h2>

                    <div className="mb-4">
                        <label
                            htmlFor="hearingTopic"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Hearing Topic
                        </label>

                        <p className="mt-1 text-xs text-[#9ca3af]">
                            Only GBC and VOICE curated lectures and courses
                        </p>

                        <input
                            id="hearingTopic"
                            type="text"
                            name="hearingTopic"
                            value={form.hearingTopic}
                            placeholder="Enter lecture or course name"
                            onChange={handleChange}
                            className={inputClassName}
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="hearing"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Hearing Duration
                        </label>

                        <input
                            id="hearing"
                            type="number"
                            name="hearing"
                            value={form.hearing}
                            min="0"
                            placeholder="Duration in minutes"
                            onChange={handleChange}
                            className={inputClassName}
                        />
                    </div>
                </div>

                {/* Personal Reading */}

                <div className="mb-5 rounded-xl border border-[#e5e7eb] p-4">
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#6b7280]">
                        Personal Reading
                    </h2>

                    <div className="mb-4">
                        <label
                            htmlFor="readingTopic"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Reading Topic
                        </label>

                        <p className="mt-1 text-xs text-[#9ca3af]">
                            Only Srila Prabhupada&apos;s books are considered
                        </p>

                        <input
                            id="readingTopic"
                            type="text"
                            name="readingTopic"
                            value={form.readingTopic}
                            placeholder="Enter book or chapter name"
                            onChange={handleChange}
                            className={inputClassName}
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="reading"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Reading Duration
                        </label>

                        <input
                            id="reading"
                            type="number"
                            name="reading"
                            value={form.reading}
                            min="0"
                            placeholder="Duration in minutes"
                            onChange={handleChange}
                            className={inputClassName}
                        />
                    </div>
                </div>

                {/* Hobby / Other Spiritual Activity */}

                <div className="mb-5 rounded-xl border border-[#e5e7eb] p-4">
                    <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#6b7280]">
                        Hobby / Other Spiritual Activity
                    </h2>

                    <div className="mb-4">
                        <label
                            htmlFor="serviceName"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Activity
                        </label>

                        <p className="mt-1 text-xs leading-5 text-[#9ca3af]">
                            Cooking, instrument, course, training, painting,
                            gaming, gym, devotional service or another spiritual
                            activity
                        </p>

                        <input
                            id="serviceName"
                            type="text"
                            name="serviceName"
                            value={form.serviceName}
                            placeholder="Enter activity name"
                            onChange={handleChange}
                            className={inputClassName}
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="service"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Activity Duration
                        </label>

                        <input
                            id="service"
                            type="number"
                            name="service"
                            value={form.service}
                            min="0"
                            placeholder="Duration in minutes"
                            onChange={handleChange}
                            className={inputClassName}
                        />
                    </div>
                </div>

                {/* Comments */}

                <div className="mb-6">
                    <div className="flex items-center justify-between gap-3">
                        <label
                            htmlFor="comments"
                            className="text-sm font-medium text-[#6b7280]"
                        >
                            Comments
                        </label>

                        <span className="text-xs text-[#9ca3af]">
                            {form.comments.length}/140
                        </span>
                    </div>

                    <textarea
                        id="comments"
                        name="comments"
                        value={form.comments}
                        maxLength={140}
                        placeholder="Write a short reflection about your day"
                        onChange={handleChange}
                        className={`${inputClassName} h-24 resize-none`}
                    />
                </div>

                {/* Score */}

                <div className="mb-6 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4">
                    <p className="text-sm text-[#6b7280]">Daily Score</p>

                    <div className="mt-1 flex items-end justify-between gap-4">
                        <h3 className="text-3xl font-semibold text-[#1f2937]">
                            {score}{" "}
                            <span className="text-lg text-[#6b7280]">
                                / 100
                            </span>
                        </h3>

                        <div className="h-2 w-32 overflow-hidden rounded-full bg-[#e5e7eb]">
                            <div
                                className="h-full rounded-full bg-[#fb923c] transition-all duration-300"
                                style={{
                                    width: `${score}%`,
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Save and Cancel Buttons */}

                <div className="flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="rounded-lg border border-[#e5e7eb] px-4 py-2 text-sm font-medium text-[#6b7280] transition hover:bg-[#f3f4f6]"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handleSave}
                        className="rounded-lg bg-[#fb923c] px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
                    >
                        Save
                    </button>
                </div>

                {/* Share Buttons */}

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <button
                        type="button"
                        onClick={shareWhatsApp}
                        className="rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 active:scale-[0.98]"
                    >
                        Share on WhatsApp
                    </button>

                    <button
                        type="button"
                        onClick={shareEmail}
                        className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 active:scale-[0.98]"
                    >
                        Share by Email
                    </button>

                    <button
                        type="button"
                        onClick={shareReport}
                        className="rounded-lg bg-[#4b5563] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#374151] active:scale-[0.98]"
                    >
                        More Share Options
                    </button>
                </div>

                {/* History */}

                <div className="mt-10 border-t border-[#e5e7eb] pt-6">
                    <h2 className="mb-4 text-lg font-semibold">
                        Sadhana History
                    </h2>

                    {history.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-[#d1d5db] p-6 text-center">
                            <p className="text-sm text-[#6b7280]">
                                No history saved yet.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {history.map((item) => (
                                <div
                                    key={item.date}
                                    className="rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-4"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="font-medium text-[#1f2937]">
                                                {item.date}
                                            </p>

                                            <p className="mt-2 text-sm text-[#6b7280]">

                                                 Morning Program:{" "}

                                               Morning Program:{" "}

                                                {item.morningProgram
                                                    ? "Yes"
                                                    : "No"}
                                            </p>

                                            <p className="mt-1 text-sm text-[#6b7280]">
                                               Rounds: {item.rounds} | 
                                                Rest: {item.rest} minutes
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-sm font-semibold text-[#1f2937]">
                                                Score: {item.score}/100
                                            </p>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deleteHistoryItem(item.date)
                                                }
                                                className="mt-2 text-xs font-medium text-red-500 hover:text-red-600"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
