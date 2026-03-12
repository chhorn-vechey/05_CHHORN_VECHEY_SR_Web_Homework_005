'use client'

export default function SearchButton() {
    return (
        <div className='flex justify-center items-center bg-gray-800 rounded-lg h-10 w-60'>
            <input
                type="text"
                placeholder="Search by item name...."
                className='bg-gray-800 text-white placeholder:text-gray-500 focus:outline-none'
            />
        </div>
    )
}
