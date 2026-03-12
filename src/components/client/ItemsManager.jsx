'use client'

import { useState } from 'react'
import ItemsList from './ItemsList'
import ItemModal from './ItemModal'
import { items as initialItems } from '@/data/items'

export default function ItemsManager() {
    const [items, setItems] = useState(initialItems);
    const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    function sortItemsByAsc() {

        const sorted = [...items].sort((a, b) => a.item_name.localeCompare(b.item_name));
        setItems(sorted);
    }

    function sortItemsByDesc() {
        const sorted = [...items].sort((a, b) => b.item_name.localeCompare(a.item_name));
        setItems(sorted);
    }

    function toggleBookmark(itemId) {
        const updatedItems = items.map(item =>
            item.id === itemId ? { ...item, saved: !item.saved } : item
        );
        setItems(updatedItems);
    }

    function toggleShowBookmarked() {
        setShowBookmarkedOnly(!showBookmarkedOnly);
    }

    function openModal(item) {
        setSelectedItem(item);
    }

    function closeModal() {
        setSelectedItem(null);
    }

    const displayedItems = showBookmarkedOnly
        ? items.filter(item => item.saved)
        : items;

    return (
        <div className='w-full'>
            <div className='m-3 mb-0 ml-0'>
                <main>
                    <div className='flex justify-between'>
                        <div>
                            <button className="bg-white text-black px-4 py-1.5 rounded-[10px] cursor-pointer"
                                onClick={() => setShowBookmarkedOnly(false)}
                            >
                                Back
                            </button>
                        </div>
                        <div className='flex gap-5 mr-10'>
                            <div
                                className={`flex gap-2 mb-0 ml-0 cursor-pointer hover:text-amber-400 transition-colors ${showBookmarkedOnly ? 'text-amber-400' : ''}`}
                                onClick={toggleShowBookmarked}
                            >
                                <span>Your Bookmark</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M10 2v8l3-3 3 3V2" />
                                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                                </svg>
                            </div>
                            <div className='flex flex-row gap-5 mb-0 ml-0'>
                                <div className='hover:text-amber-400 cursor-pointer' onClick={sortItemsByAsc}>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="m3 16 4 4 4-4" />
                                        <path d="M7 20V4" />
                                        <path d="M20 8h-5" />
                                        <path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10" />
                                        <path d="M15 14h5l-5 6h5" />
                                    </svg>
                                </div>
                                <div className='hover:text-amber-400 cursor-pointer' onClick={sortItemsByDesc}>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="m3 8 4-4 4 4" />
                                        <path d="M7 4v16" />
                                        <path d="M15 4h5l-5 6h5" />
                                        <path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" />
                                        <path d="M20 18h-5" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <ItemsList
                        items={displayedItems}
                        toggleBookmark={toggleBookmark}
                        onViewItem={openModal}
                    />
                </main>
            </div>

            <ItemModal item={selectedItem} onClose={closeModal} />
        </div>
    )
}
