'use client'

export default function ViewButton({ item, onViewItem }) {
    return (
        <button
            onClick={() => onViewItem(item)}
            className='bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors cursor-pointer'
        >
            View
        </button>
    )
}
