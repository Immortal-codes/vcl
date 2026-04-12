import { useState } from "react";
import { useEffect } from "react";
import ComingSoon from "./ComingSoon";

interface Book {
  title: string;
  isCanto?: boolean;
  status?: "in-progress" | "completed";
  startDate?: string;
  endDate?: string;
}

interface Category {
  category: string;
  books: Book[];
}

const initialBooks: Category[] = [
  {
    category: "Category I",
    books: [
      { title: "On The Way to Krishna" },
      { title: "Elevation to Krishna Consciousness" },
      { title: "Krishna Consciousness the Matchless Gift" },
      { title: "Krishna the Reservoir of Pleasure" },
      { title: "Perfection of Yoga" },
      { title: "Krishna Consciousness – The Topmost Yoga System" },
      { title: "Beyond Birth and Death" },
      { title: "Perfect Questions, Perfect Answers" },
      { title: "Easy Journey to Other Planets" },
      { title: "Raja Vidya: The King of Knowledge" },
      { title: "Transcendental Teachings of Prahlad Maharaj" },
      { title: "Coming Back" },
      { title: "Message of Godhead*" },
      { title: "Civilization and Transcendence*" },
      { title: "Hare Krishna Challenge*" },
      { title: "Scientific Basis of Krishna Consciousness*" },
      { title: "Sword of Knowledge*" },
      { title: "Nectar of Instruction" },
      { title: "Path of Perfection" },
      { title: "Issues of Back To Back to Godhead Magazine" },
      { title: "Prabhupada Lilamrita#" },
    ],
  },
  {
    category: "Category II",
    books: [
      { title: "Introduction to Bhagvad Gita As It Is" },
      { title: "Science of Self-Realization" },
      { title: "Journey of Self Discovery" },
      { title: "Life comes from Life" },
      { title: "Nectar of Devotion (Only Part One)" },
      { title: "Teachings of Queen Kunti" },
      { title: "Teachings of Lord Kapila" },
      { title: "Teachings of Lord Chaitanya" },
      { title: "Sri Isopanishad" },
      { title: "Few Shlokas of Bhagvad Gita Everyday" },
      { title: "Krishna Book#" },
      { title: "Srimad Bhagavatam (1st Canto) #" },
      { title: "A Second Chance#" },
      { title: "Prabhupada Lilamrit big vol 1 & 2" },
    ],
  },
  {
    category: "Category III",
    books: [
      { title: "Bhagvad Gita As It Is" },

      // 📚 Srimad Bhagavatam – Full Set (Canto + Volumes)

      { title: "SB Canto 1 - Vol 1", isCanto: true },
      { title: "SB Canto 1 - Vol 2", isCanto: true },
      { title: "SB Canto 1 - Vol 3", isCanto: true },

      { title: "SB Canto 2 - Vol 1", isCanto: true },
      { title: "SB Canto 2 - Vol 2", isCanto: true },

      { title: "SB Canto 3 - Vol 1", isCanto: true },
      { title: "SB Canto 3 - Vol 2", isCanto: true },
      { title: "SB Canto 3 - Vol 3", isCanto: true },
      { title: "SB Canto 3 - Vol 4", isCanto: true },

      { title: "SB Canto 4 - Vol 1", isCanto: true },
      { title: "SB Canto 4 - Vol 2", isCanto: true },
      { title: "SB Canto 4 - Vol 3", isCanto: true },
      { title: "SB Canto 4 - Vol 4", isCanto: true },

      { title: "SB Canto 5 - Vol 1", isCanto: true },
      { title: "SB Canto 5 - Vol 2", isCanto: true },
      { title: "SB Canto 5 - Vol 3", isCanto: true },

      { title: "SB Canto 6 - Vol 1", isCanto: true },
      { title: "SB Canto 6 - Vol 2", isCanto: true },
      { title: "SB Canto 6 - Vol 3", isCanto: true },

      { title: "SB Canto 7 - Vol 1", isCanto: true },
      { title: "SB Canto 7 - Vol 2", isCanto: true },
      { title: "SB Canto 7 - Vol 3", isCanto: true },

      { title: "SB Canto 8 - Vol 1", isCanto: true },
      { title: "SB Canto 8 - Vol 2", isCanto: true },
      { title: "SB Canto 8 - Vol 3", isCanto: true },

      { title: "SB Canto 9 - Vol 1", isCanto: true },
      { title: "SB Canto 9 - Vol 2", isCanto: true },
      { title: "SB Canto 9 - Vol 3", isCanto: true },

      // ⚡ Biggest
      { title: "SB Canto 10 - Vol 1", isCanto: true },
      { title: "SB Canto 10 - Vol 2", isCanto: true },
      { title: "SB Canto 10 - Vol 3", isCanto: true },
      { title: "SB Canto 10 - Vol 4", isCanto: true },
      { title: "SB Canto 10 - Vol 5", isCanto: true },
      { title: "SB Canto 10 - Vol 6", isCanto: true },
      { title: "SB Canto 10 - Vol 7", isCanto: true },
      { title: "SB Canto 10 - Vol 8", isCanto: true },
      { title: "SB Canto 10 - Vol 9", isCanto: true },
      { title: "SB Canto 10 - Vol 10", isCanto: true },
      { title: "SB Canto 10 - Vol 11", isCanto: true },
      { title: "SB Canto 10 - Vol 12", isCanto: true },
      { title: "SB Canto 10 - Vol 13", isCanto: true },

      { title: "SB Canto 11 - Vol 1", isCanto: true },
      { title: "SB Canto 11 - Vol 2", isCanto: true },

      { title: "SB Canto 12 - Vol 1", isCanto: true },

      { title: "Nectar Of Devotion (Part II And Part III)" },
      { title: "Chaitanya Charitamrita" },
    ],
  }
];

export default function BookTracker() {
  // const [books, setBooks] = useState<Category[]>(initialBooks);

  const [books, setBooks] = useState<Category[]>(() => {
    const saved = localStorage.getItem("bookTracker");
    return saved ? JSON.parse(saved) : initialBooks;
  });

  // const handleStatusChange = (
  //   catIdx: number,
  //   bookIdx: number,
  //   key: keyof Book,
  //   value: string
  // ) => {
  //   const updated = [...books];
  //   (updated[catIdx].books[bookIdx] as any)[key] = value;
  //   setBooks(updated);
  // };

  // Stats
  const totalBooks = books.reduce((acc, cat) => acc + cat.books.length, 0);

  const completedBooks = books.reduce(
    (acc, cat) =>
      acc + cat.books.filter((b) => b.status === "completed").length,
    0
  );

  const inProgressBooks = books.reduce(
    (acc, cat) =>
      acc + cat.books.filter((b) => b.status === "in-progress").length,
    0
  );

  const overallProgress = Math.round((completedBooks / totalBooks) * 100);

  const categoryStats = books.map((cat) => {
    const total = cat.books.length;
    const completed = cat.books.filter((b) => b.status === "completed").length;

    return {
      name: cat.category,
      completed,
      total,
      percent: Math.round((completed / total) * 100),
    };
  });

  const handleStatusChange = (
  catIdx: number,
  bookIdx: number,
  key: keyof Book,
  value: string
) => {
  setBooks(prev => {
    const updated = prev.map((cat, i) => {
      if (i !== catIdx) return cat;

      return {
        ...cat,
        books: cat.books.map((book, j) => {
          if (j !== bookIdx) return book;

          return {
            ...book,
            [key]: value,
          };
        }),
      };
    });

    return updated;
  });
};


//   const updated = [...books];
// (updated[catIdx].books[bookIdx] as any)[key] = value;



  useEffect(() => {
  localStorage.setItem("bookTracker", JSON.stringify(books));
}, [books]);

  return (
    <div className="bg-[#f5f6f8] min-h-screen p-6 text-gray-800">

      {/* Coming Soon banner for sections not ready */}
      {/* <ComingSoon message="Our Books - Coming Soon" /> */}

      {/* Progress Overview */}
      <div className="mb-10 bg-white p-6 rounded-2xl shadow-sm">
        <h1 className="text-2xl font-semibold mb-6">Progress Overview</h1>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 border border-green-200 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Books Completed</p>
            <h2 className="text-2xl font-bold text-green-600">
              {completedBooks}/{totalBooks}
            </h2>
          </div>

          <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Currently Reading</p>
            <h2 className="text-2xl font-bold text-orange-500">
              {inProgressBooks}/{totalBooks}
            </h2>
          </div>
        </div>

        {/* Overall */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span>Overall Progress</span>
            <span className="text-orange-500 font-medium">
              {overallProgress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 h-3 rounded-full">
            <div
              className="bg-orange-400 h-3 rounded-full"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {/* Category Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {categoryStats.map((cat, i) => {
            const colors = [
              "bg-blue-50 border-blue-200 text-blue-600",
              "bg-yellow-50 border-yellow-200 text-yellow-600",
              "bg-red-50 border-red-200 text-red-500",
            ];

            return (
              <div
                key={cat.name}
                className={`p-4 rounded-xl border ${colors[i]}`}
              >
                <h3 className="font-semibold mb-2">{cat.name}</h3>
                <p className="text-xl font-bold">
                  {cat.completed}/{cat.total}
                </p>
                <p className="text-sm">{cat.percent}%</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Book List */}
      {books.map((category, catIdx) => (
        <div key={category.category} className="mb-8">
          <h2 className="text-xl font-semibold border-b border-gray-300 pb-2 mb-4">
            {category.category}
          </h2>

          <div className="space-y-3">
            {category.books.map((book, bookIdx) => (
              <div
                key={book.title}
                className="flex flex-col md:flex-row md:items-center md:justify-between bg-white p-4 rounded-xl shadow-sm"
              >
                <div>
                  <h3 className="font-medium">{book.title}</h3>
                  {book.isCanto && (
                    <p className="text-gray-400 text-sm">
                      *Canto-by-canto reading
                    </p>
                  )}
                </div>

                <div className="flex gap-2 mt-2 md:mt-0 flex-wrap">
                  <select
                    className="border border-gray-300 px-2 py-1 rounded"
                    value={book.status || ""}
                    onChange={(e) =>
                      handleStatusChange(
                        catIdx,
                        bookIdx,
                        "status",
                        e.target.value
                      )
                    }
                  >
                    <option value="">Status</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>

                  <input
                    type="date"
                    className="border border-gray-300 px-2 py-1 rounded"
                    value={book.startDate || ""}
                    onChange={(e) =>
                      handleStatusChange(
                        catIdx,
                        bookIdx,
                        "startDate",
                        e.target.value
                      )
                    }
                  />

                  <input
                    type="date"
                    className="border border-gray-300 px-2 py-1 rounded"
                    value={book.endDate || ""}
                    onChange={(e) =>
                      handleStatusChange(
                        catIdx,
                        bookIdx,
                        "endDate",
                        e.target.value
                      )
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}