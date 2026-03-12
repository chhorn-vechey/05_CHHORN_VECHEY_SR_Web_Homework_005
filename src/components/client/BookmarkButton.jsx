'use client'

export default function BookmarkButton({ item, toggleBookmark }) {
    return (
        <button
            onClick={(e) => {
                e.stopPropagation();
                toggleBookmark(item.id);
            }}
            className='p-1 hover:scale-110 transition-transform focus:outline-none'
            aria-label="Toggle bookmark"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={item.saved ? "#FCD34D" : "none"}
                stroke={item.saved ? "#FCD34D" : "currentColor"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={item.saved ? "text-yellow-400" : "text-white"}
            >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
        </button>
    )
}
