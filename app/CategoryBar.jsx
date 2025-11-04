"use client";
import { useRef } from "react";

export default function CategoryBar() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      current.scrollBy({
        left: direction === "left" ? -250 : 250,
        behavior: "smooth",
      });
    }
  };

  const categories = [
    "كلّ المحتوى",
    "ألعاب فيديو",
    "بودكاست",
    "مباشر",
    "رياضيات",
    "رسوم متحركة",
    "لياقة بدنية",
    "ألعاب مغامرات وحركة",
    "ألعاب منصات",
    "القنوات التي تمّ تحميلها مؤخرًا",
    "محتوى جديد لك",
  ];

  return (
    <div className="relative w-full  border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden">
      {/* زر اليسار */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white dark:bg-neutral-900 shadow-md rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-neutral-800 transition z-10"
        aria-label="السابق"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-gray-700 dark:text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* الفئات */}
      <div
        ref={scrollRef}
        className="flex gap-3 px-14 py-3 overflow-hidden select-none" // ← لاحظ مافيه scroll
      >
        {categories.map((cat, index) => (
          <button
            key={index}
            className={`flex-shrink-0 px-4 py-1.5 text-sm rounded-full font-medium transition 
              bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-700`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* زر اليمين */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white dark:bg-neutral-900 shadow-md rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-neutral-800 transition z-10"
        aria-label="التالي"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-gray-700 dark:text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
}
