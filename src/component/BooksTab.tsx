import React, { useState, useEffect } from "react";
import { FaInfoCircle } from "react-icons/fa";
import { Book, BookDetailView } from "./BookDetailView";

/* ================= THEME ================= */
export const theme = {
  background: "#f5f6f8",
  surface: "#ffffff",

  textPrimary: "#1f2937",
  textSecondary: "#6b7280",

  border: "#e5e7eb",

  category1Text: "#2563eb",
};

/* ================= MOCK DATA ================= */
const mockBooks: Book[] = [
  {
    id: "1",
    title: "A Beginner's Guide To Krsna Consciousness",
    price: 31,
    language: "English",
    image: "https://www.kindpng.com/picc/m/247-2474125_bhagavad-gita-book-cover-hd-png-download.png",
    summary: "A practical guide to Krishna consciousness."
  },
  {
    id: "2",
    title: "A Second Chance",
    price: 53,
    language: "English",
    image: "https://www.kindpng.com/picc/m/247-2474125_bhagavad-gita-book-cover-hd-png-download.png",
    summary: "Story of Ajamila and transformation."
  },
  {
    id: "3",
    title: "Basics of Bhagavad Gita",
    price: 154,
    language: "English",
    image: "https://www.kindpng.com/picc/m/247-2474125_bhagavad-gita-book-cover-hd-png-download.png",
    summary: "Philosophy of life simplified."
  },
  {
    id: "4",
    title: "Beyond Birth & Death",
    price: 28,
    language: "English",
    image: "https://www.kindpng.com/picc/m/247-2474125_bhagavad-gita-book-cover-hd-png-download.png",
    summary: "Journey of the soul beyond life."
  },
  {
    id: "5",
    title: "आत्म-साक्षात्कार का विज्ञान",
    price: 111,
    language: "Hindi",
    image: "https://www.kindpng.com/picc/m/247-2474125_bhagavad-gita-book-cover-hd-png-download.png",
    summary: "आत्मा के रहस्य।"
  }
];

/* ================= BOOK CARD ================= */
const BookCard = ( { book, onSelect }: { book: Book; onSelect: (book: Book) => void } ) => {
  return (
    <div
      className="rounded-2xl p-4 shadow-md hover:shadow-xl transition-all"
      style={{
        backgroundColor: theme.surface,
        border: `1px solid ${theme.border}`,
      }}
    >
      {/* Image */}
      <div
        className="w-full aspect-[3/4] overflow-hidden rounded-xl cursor-pointer"
        onClick={() => onSelect(book)}
      >
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover hover:scale-105 transition"
        />
      </div>

      {/* Content */}
      <div className="mt-4">
        <h3
          className="font-semibold text-lg line-clamp-2"
          style={{ color: theme.textPrimary }}
        >
          {book.title}
        </h3>

        <p
          className="text-sm mt-2 line-clamp-2"
          style={{ color: theme.textSecondary }}
        >
          {book.summary}
        </p>

        <div className="flex justify-between items-center mt-4">
          <span
            className="font-bold text-lg"
            style={{ color: theme.category1Text }}
          >
            ₹{book.price}
          </span>

          <button
            onClick={() => onSelect(book)}
            className="p-2 rounded-full text-white hover:scale-110 transition"
            style={{ backgroundColor: theme.category1Text }}
          >
            <FaInfoCircle />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= MAIN COMPONENT ================= */
const BooksTab = () => {
  const [language, setLanguage] = useState("English");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 8;

  const filteredBooks = mockBooks.filter(
    (b) => b.language === language
  );

  const startIndex = (currentPage - 1) * booksPerPage;
  const paginatedBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  );
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  if (selectedBook) {
    return (
      <BookDetailView
            book={selectedBook}
            onBack={() => setSelectedBook(null)}
            allBooks={filteredBooks} darkMode={false}      />
    );
  }

  return (
    <div
      className="min-h-screen px-4 md:px-10 py-10"
      style={{ backgroundColor: theme.background }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <h2
          className="text-3xl md:text-4xl font-bold"
          style={{ color: theme.textPrimary }}
        >
          Books
        </h2>

        <select
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value);
            setCurrentPage(1);
          }}
          className="px-4 py-2 rounded-lg border outline-none"
          style={{
            backgroundColor: theme.surface,
            borderColor: theme.border,
            color: theme.textPrimary,
          }}
        >
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {paginatedBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onSelect={setSelectedBook}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-12 flex-wrap">
        <button
          onClick={() =>
            setCurrentPage((p) => Math.max(p - 1, 1))
          }
          className="px-4 py-2 rounded-lg border"
          style={{ borderColor: theme.border }}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(
          (page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className="px-4 py-2 rounded-lg"
              style={{
                backgroundColor:
                  currentPage === page
                    ? theme.category1Text
                    : theme.surface,
                color:
                  currentPage === page
                    ? "#fff"
                    : theme.textSecondary,
                border: `1px solid ${theme.border}`,
              }}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={() =>
            setCurrentPage((p) =>
              Math.min(p + 1, totalPages)
            )
          }
          className="px-4 py-2 rounded-lg border"
          style={{ borderColor: theme.border }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default BooksTab;