"use client";
import { useState } from "react";

export default function Header() {
  const [query, setQuery] = useState("");

  return (
    <header className="hadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* الشعار + الصورة */}
        <div className="flex items-center gap-3"></div>

        {/* شريط البحث */}
        <div className="hidden md:flex items-center w-full max-w-lg gap-2">
          <div className="flex items-center bg-gray-100 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded-full px-4 py-2 w-full hover:shadow transition">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث..."
              className="flex-grow bg-transparent text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 outline-none"
            />
            <button
              aria-label="بحث"
              className="text-gray-600 dark:text-gray-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>

          {/* زر الميكروفون */}
          <button
            aria-label="تسجيل صوتي"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-700 dark:text-gray-300"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 14 0h-2Z" />
              <path d="M12 17a7 7 0 0 0 7-7h-2a5 5 0 0 1-10 0H5a7 7 0 0 0 7 7Zm-1 2h2v3h-2v-3Z" />
            </svg>
          </button>
        </div>

        {/* الإشعارات + الإنشاء + الحساب */}
        <div className="flex items-center gap-3">
          {/* زر الإنشاء */}
          <button
            id="create"
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 transition"
            aria-label="إنشاء"
          >
            <img
              width="30"
              height="30"
              src="https://img.icons8.com/ios/50/add--v1.png"
              alt="add--v1"
              className="invert brightness-0"
            />
          </button>

          {/* زر الإشعارات */}
          <button
            id="notifications"
            className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 transition"
            aria-label="الإشعارات"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-700 dark:text-gray-300"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2c1.59 0 2.89 1.236 2.993 2.799C16.79 5.835 18 7.776 18 10v2.892c0 .725.197 1.436.57 2.058l1.521 2.535c.4.667-.08 1.515-.857 1.515H15c0 .796-.316 1.559-.879 2.121-.562.563-1.325.879-2.121.879s-1.559-.316-2.121-.879C9.316 20.56 9 19.796 9 19H4.766c-.777 0-1.257-.848-.857-1.515L5.43 14.95c.373-.622.57-1.333.57-2.058V10c0-2.224 1.21-4.165 3.007-5.201C9.11 3.236 10.41 2 12 2Zm-1.5 17c0 .398.158.78.44 1.06.28.282.662.44 1.06.44s.78-.158 1.06-.44c.282-.28.44-.662.44-1.06h-3Z"
              />
            </svg>
            {/* نقطة تنبيه */}
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* صورة الحساب */}
          <button
            id="profile"
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 transition"
            aria-label="الحساب"
          >
            <img
              src="https://yt3.ggpht.com/ytc/AIdro_mNEAv5MPjwUYT_oMN-I_oKxZXRDcwTzQ5m2dLC8BLZIN_r2XL_arB8rM0NkGGWBLQJXQ=s88-c-k-c0x00ffffff-no-rj"
              alt="الحساب"
              className="h-8 w-8 rounded-full border border-neutral-700"
              draggable="false"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
