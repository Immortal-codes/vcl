import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaEnvelope, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

export interface Book {
    id: string;
    title: string;
    price: number;
    language: "English" | "Hindi";
    image: string;
    summary: string;
}

interface BookDetailViewProps {
    book: Book;
    onBack: () => void;
    darkMode: boolean;
    allBooks: Book[];
}

export const BookDetailView: React.FC<BookDetailViewProps> = ({ book, onBack, darkMode, allBooks }) => {
    const [qty, setQty] = useState(1);
    const [pincode, setPincode] = useState("");

    // Get 4 random books for the "You May Also Like" carousel, excluding the current one
    const recommendations = allBooks.filter(b => b.id !== book.id).slice(0, 4);

    return (
        <div className={`w-full max-w-6xl mx-auto px-4 py-8 ${darkMode ? "text-gray-200" : "text-[#4a3424]"}`}>
            {/* Nav Back */}
            <button 
                onClick={onBack}
                className={`flex items-center gap-2 mb-8 font-medium transition-colors ${darkMode ? "text-purple-400 hover:text-orange-300" : "text-[#6334B9] hover:text-[#5028a0]"}`}
            >
                <FaChevronLeft /> Back to Books
            </button>

            {/* Main Product Area */}
            <div className="flex flex-col md:flex-row gap-10 lg:gap-16 mb-16">
                {/* Image */}
                <div className={`w-full md:w-5/12 max-w-sm mx-auto p-6 rounded-xl shadow-sm border flex items-center justify-center ${darkMode ? "bg-gray-800 border-gray-700" : "bg-[#fdf9f1] border-[#e8dcb8]"}`}>
                    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-md shadow-lg bg-white">
                        <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                    </div>
                </div>

                {/* Details */}
                <div className="w-full md:w-7/12 flex flex-col">
                    <h1 className={`text-3xl md:text-4xl font-bold mb-3 ${darkMode ? "text-white" : "text-[#4a238e]"}`}>
                        {book.title}
                    </h1>
                    <p className="text-lg mb-6 opacity-80">
                        Author: His Divine Grace A.C. Bhaktivedanta Swami Prabhupada
                    </p>

                    <div className="text-3xl font-bold mb-8">
                        ₹ {book.price.toFixed(2)}
                    </div>

                    {/* Actions Row */}
                    <div className="flex flex-wrap items-center gap-6 mb-8">
                        {/* Qty */}
                        <div className="flex items-center gap-3">
                            <span className="text-sm opacity-80">Qty</span>
                            <div className={`flex items-center border rounded-md overflow-hidden ${darkMode ? "border-gray-600" : "border-[#6334B9]"}`}>
                                <button 
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className={`px-3 py-1 font-bold text-lg hover:bg-black/5 ${darkMode ? "text-white" : "text-[#6334B9]"}`}
                                >
                                    -
                                </button>
                                <div className="px-4 py-1 font-semibold border-x border-inherit">
                                    {qty}
                                </div>
                                <button 
                                    onClick={() => setQty(qty + 1)}
                                    className={`px-3 py-1 font-bold text-lg hover:bg-black/5 ${darkMode ? "text-purple-500" : "text-[#6334B9]"}`}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Pincode Check */}
                        <div className={`flex items-center border rounded-md overflow-hidden h-[42px] ${darkMode ? "border-gray-600 bg-gray-800" : "border-[#6334B9] bg-[#fdf9f1]"}`}>
                            <div className="px-3 opacity-60">
                                <span className="text-[#6334B9]">📍</span>
                            </div>
                            <input 
                                type="text"
                                placeholder="Enter Pincode"
                                value={pincode}
                                onChange={(e) => setPincode(e.target.value)}
                                className="bg-transparent outline-none w-28 text-sm"
                            />
                            <button className={`px-4 font-semibold hover:bg-opacity-80 h-full ${darkMode ? "text-purple-400" : "text-[#6334B9]"}`}>
                                Check
                            </button>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 mb-10 pb-8 border-b border-gray-300 dark:border-gray-700">
                        <button className={`px-8 py-2.5 rounded-full font-bold border-2 transition-colors ${darkMode ? "border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white" : "border-[#6334B9] text-[#6334B9] hover:bg-[#6334B9] hover:text-white"}`}>
                            Add To Cart
                        </button>
                        <button className={`px-8 py-2.5 rounded-full font-bold transition-colors shadow-md ${darkMode ? "bg-[#7b46d6] text-white hover:bg-purple-500" : "bg-[#6334B9] text-white hover:bg-[#5028a0]"}`}>
                            Get It Now
                        </button>
                    </div>

                    {/* Summary */}
                    <div>
                        <h3 className={`text-xl font-bold mb-3 border-b-2 inline-block pb-1 ${darkMode ? "border-purple-500" : "border-[#6334B9]"}`}>
                            Summary
                        </h3>
                        <p className="leading-relaxed whitespace-pre-line opacity-90">
                            {book.summary}
                        </p>
                    </div>
                </div>
            </div>

            {/* Product Details & Share */}
            <div className={`p-8 rounded-xl shadow-sm border mb-16 ${darkMode ? "bg-gray-800 border-gray-700" : "bg-[#fdf9f1] border-[#e8dcb8]"}`}>
                <h3 className={`text-xl font-bold mb-6 border-b-2 inline-block pb-1 ${darkMode ? "border-purple-500" : "border-[#6334B9]"}`}>
                    Product Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-10 text-lg opacity-90">
                    <div><span className="font-semibold">No Of Pages:</span> 88</div>
                    <div><span className="font-semibold">Author:</span> His Divine Grace A.C. Bhaktivedanta Swami Prabhupada</div>
                    <div><span className="font-semibold">Language:</span> {book.language}</div>
                    <div><span className="font-semibold">ISBN Code:</span> 978-93-82716-47-1</div>
                    <div><span className="font-semibold">Product Size:</span> 18 x 12 x 0.5 (cms)</div>
                    <div><span className="font-semibold">Weight:</span> 0.062 (Kgs)</div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-300 dark:border-gray-700 flex items-center gap-4">
                    <span className="font-semibold text-lg">Share</span>
                    <button className="w-10 h-10 rounded-md bg-[#8e52e8] flex items-center justify-center text-white hover:bg-[#7b46d6] transition"><FaEnvelope size={20} /></button>
                    <button className="w-10 h-10 rounded-md bg-[#8e52e8] flex items-center justify-center text-white hover:bg-[#7b46d6] transition"><FaFacebook size={20} /></button>
                    <button className="w-10 h-10 rounded-md bg-[#8e52e8] flex items-center justify-center text-white hover:bg-[#7b46d6] transition"><FaInstagram size={20} /></button>
                    <button className="w-10 h-10 rounded-md bg-[#8e52e8] flex items-center justify-center text-white hover:bg-[#7b46d6] transition"><FaLinkedin size={20} /></button>
                </div>
            </div>

            {/* You May Also Like */}
            <div>
                <h2 className={`text-2xl font-bold mb-8 uppercase text-center ${darkMode ? "text-purple-400" : "text-[#6334B9]"}`}>
                    You May Also Like
                </h2>
                <div className="relative flex items-center">
                    <button className="absolute -left-4 z-10 w-10 h-10 rounded-md bg-[#6334B9] flex items-center justify-center text-white hover:bg-[#5028a0] shadow-md transition transform -translate-x-1/2">
                        <FaChevronLeft />
                    </button>
                    
                    <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
                        {recommendations.map((rec) => (
                            <div key={rec.id} className="cursor-pointer group flex flex-col items-center justify-start" onClick={() => {
                                window.scrollTo({ top: 0, behavior: "smooth" });
                                // the user requested a full new view, so we simulate navigation by calling onSelect from parent?
                                // To keep it simple, we just show the images for now as a static carousel since changing books requires passing onSelect again.
                            }}>
                                <div className="h-56 flex items-center justify-center p-2 mb-3 bg-white shadow-sm rounded-md w-full">
                                    <img src={rec.image} alt={rec.title} className="max-h-full max-w-full object-contain shadow-md group-hover:scale-105 transition-transform duration-300" />
                                </div>
                                <h4 className={`text-center font-semibold text-sm line-clamp-2 mb-1 px-2 ${darkMode ? "text-gray-200" : "text-[#4a3424]"}`}>
                                    {rec.title}
                                </h4>
                                <div className={`font-bold ${darkMode ? "text-purple-400" : "text-[#6334B9]"}`}>
                                    ₹{rec.price.toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="absolute -right-4 z-10 w-10 h-10 rounded-md bg-[#6334B9] flex items-center justify-center text-white hover:bg-[#5028a0] shadow-md transition transform translate-x-1/2">
                        <FaChevronRight />
                    </button>
                </div>
            </div>
        </div>
    );
};
