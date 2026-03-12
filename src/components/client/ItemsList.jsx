'use client'
import Image from 'next/image'
import ViewButton from './ViewButton'
import BookmarkButton from './BookmarkButton'

export default function ItemsList({ items, toggleBookmark, onViewItem }) {
    return (
        <>
            <div className='mt-5 mr-5 space-y-1'>
                {items.map((item) => (
                    <div key={item.id} className='p-4 flex items-center justify-between hover:bg-gray-750 transition-colors'>
                        <div className='flex items-center gap-4'>
                            <Image
                                src={item.image}
                                alt={item.item_name}
                                width={100}
                                height={100}
                                className='rounded-lg object-cover w-30 h-20'
                            />
                            <div className='flex flex-col'>
                                <div className='flex items-center gap-3'>
                                    <h3 className='text-white font-bold text-lg'>{item.item_name}</h3>
                                    <span className='text-white font-semibold'>${item.item_price.toFixed(2)}</span>
                                    <BookmarkButton item={item} toggleBookmark={toggleBookmark} />
                                </div>
                                <p className='text-gray-400 text-sm mt-1'>{item.item_description}</p>
                            </div>
                        </div>

                        <ViewButton item={item} onViewItem={onViewItem} />
                    </div>
                ))}
            </div>
        </>
    )
}
