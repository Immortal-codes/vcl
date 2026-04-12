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

interface Course {
  title: string;
  status?: "in-progress" | "completed";
  startDate?: string;
  endDate?: string;
}

interface Category {
  name: string;
  color: "cat1" | "cat2" | "cat3";
  courses: Course[];
}

const initialData: Category[] = [
  {
    name: "Core Courses",
    color: "cat1",
    courses: [
      { title: "DYS" },
      { title: "DYPH" },
      { title: "Vaisnav Etiquette" },
      { title: "Bhagwad Gita (IEM Course)" },
      { title: "IDC (Iskcon Disciple Course)" },
      { title: "Bhakti-Sastri" },
      { title: "Bhakti Vaibhav" },
      { title: "Bhakti Vedanta" },
      { title: "Bhakti Sarvabhauma" },
    ],
  },
  {
    name: "Advanced Studies",
    color: "cat2",
    courses: [
      { title: "Deep Study of Bhagwad Gita" },
      { title: "Deep Study of NOI" },
      { title: "Deep Study of NOD" },
    ],
  },
  {
    name: "Self Enhancement",
    color: "cat3",
    courses: [
      { title: "TTC-1" },
      { title: "TTC-2" },
      { title: "Deity Worship Course" },
    ],
  },
];

export default function HearingSadhanaTracker() {
 const [data, setData] = useState<Category[]>(() => {
  const saved = localStorage.getItem("hearingTracker");
  return saved ? JSON.parse(saved) : initialData;
});

  const handleChange = (
    catIdx: number,
    courseIdx: number,
    key: keyof Course,
    value: string
  ) => {
    const updated = [...data];
    (updated[catIdx].courses[courseIdx] as any)[key] = value;
    setData(updated);
  };

  const getCategoryStyles = (type: string) => {
    if (type === "cat1") {
      return {
        bg: theme.category1Bg,
        border: theme.category1Border,
        text: theme.category1Text,
      };
    }
    if (type === "cat2") {
      return {
        bg: theme.category2Bg,
        border: theme.category2Border,
        text: theme.category2Text,
      };
    }
    return {
      bg: theme.category3Bg,
      border: theme.category3Border,
      text: theme.category3Text,
    };
  };

  const getStatusStyle = (status?: string) => {
    if (status === "completed") {
      return {
        bg: theme.completedBg,
        border: theme.completedBorder,
        text: theme.completedText,
      };
    }
    if (status === "in-progress") {
      return {
        bg: theme.readingBg,
        border: theme.readingBorder,
        text: theme.readingText,
      };
    }
    return {
      bg: theme.surface,
      border: theme.border,
      text: theme.textPrimary,
    };
  };

  const allCourses = data.flatMap((cat) => cat.courses);

const completedCount = allCourses.filter(
  (c) => c.status === "completed"
).length;

const inProgressCount = allCourses.filter(
  (c) => c.status === "in-progress"
).length;

const totalCourses = allCourses.length;

const overallProgress = totalCourses
  ? Math.round((completedCount / totalCourses) * 100)
  : 0;


  const getCategoryProgress = (courses: Course[]) => {
  const completed = courses.filter((c) => c.status === "completed").length;
  const total = courses.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  return { completed, total, percent };
};

useEffect(() => {
  localStorage.setItem("hearingTracker", JSON.stringify(data));
}, [data]);

  return (
    <div
      style={{ background: theme.background }}
      className="min-h-screen p-6"
    >

        <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 mb-6">
  <h2 className="text-lg font-semibold text-[#1f2937] mb-4">
    Progress Overview
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
    
    <div>
      <p className="text-sm text-[#6b7280]">Courses Completed</p>
      <p className="text-xl font-bold text-[#16a34a]">
        {completedCount}/{totalCourses}
      </p>
    </div>

    <div>
      <p className="text-sm text-[#6b7280]">Currently Learning</p>
      <p className="text-xl font-bold text-[#f97316]">
        {inProgressCount}/{totalCourses}
      </p>
    </div>

    <div className="col-span-2">
      <p className="text-sm text-[#6b7280]">Overall Progress</p>
      <p className="text-xl font-bold text-[#1f2937]">
        {overallProgress}%
      </p>

      <div className="w-full bg-[#e5e7eb] h-2 rounded mt-1">
        <div
          className="h-2 rounded"
          style={{
            width: `${overallProgress}%`,
            background: "#fb923c",
          }}
        />
      </div>
    </div>
  </div>

  {/* Category Progress */}
  <div className="grid md:grid-cols-3 gap-4">
    {data.map((cat) => {
      const prog = getCategoryProgress(cat.courses);

      return (
        <div
          key={cat.name}
          className="border border-[#e5e7eb] rounded-lg p-3"
        >
          <p className="text-sm text-[#6b7280]">{cat.name}</p>

          <p className="font-semibold text-[#1f2937]">
            {prog.completed}/{prog.total}
          </p>

          <div className="w-full bg-[#e5e7eb] h-2 rounded mt-1">
            <div
              className="h-2 rounded"
              style={{
                width: `${prog.percent}%`,
                background: "#fb923c",
              }}
            />
          </div>

          <p className="text-xs text-[#6b7280] mt-1">
            {prog.percent}%
          </p>
        </div>
      );
    })}
  </div>
</div>
      <div className="max-w-4xl mx-auto space-y-6">

        {data.map((category, catIdx) => {
          const catStyle = getCategoryStyles(category.color);

          return (
            <div
              key={category.name}
              style={{
                background: catStyle.bg,
                borderColor: catStyle.border,
              }}
              className="border rounded-xl p-4"
            >
              <h2
                style={{ color: catStyle.text }}
                className="text-lg font-semibold mb-4"
              >
                {category.name}
              </h2>

              <div className="space-y-3">
                {category.courses.map((course, courseIdx) => {
                  const statusStyle = getStatusStyle(course.status);

                  return (
                    <div
                      key={course.title}
                      style={{
                        background: statusStyle.bg,
                        borderColor: statusStyle.border,
                      }}
                      className="border rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between"
                    >
                      <div>
                        <h3
                          style={{ color: statusStyle.text }}
                          className="font-medium"
                        >
                          {course.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-2 md:mt-0">
                        <select
                          value={course.status || ""}
                          onChange={(e) =>
                            handleChange(
                              catIdx,
                              courseIdx,
                              "status",
                              e.target.value
                            )
                          }
                          className="border rounded px-2 py-1 text-sm"
                        >
                          <option value="">Status</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>

                        <input
                          type="date"
                          value={course.startDate || ""}
                          onChange={(e) =>
                            handleChange(
                              catIdx,
                              courseIdx,
                              "startDate",
                              e.target.value
                            )
                          }
                          className="border rounded px-2 py-1 text-sm"
                        />

                        <input
                          type="date"
                          value={course.endDate || ""}
                          onChange={(e) =>
                            handleChange(
                              catIdx,
                              courseIdx,
                              "endDate",
                              e.target.value
                            )
                          }
                          className="border rounded px-2 py-1 text-sm"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}