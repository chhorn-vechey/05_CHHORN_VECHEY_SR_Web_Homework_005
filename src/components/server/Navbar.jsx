import Image from 'next/image'
import SearchButton from '../client/SearchButton'

export default function Navbar(items) {
    return (
        <div className='w-full h-15 bg-gray-900'>
            <nav className='mx-5'>
                <div className='flex justify-between items-center'>
                    <div className='flex gap-3 h-full items-center text-white font-bold text-lg'>
                        <div>
                            <Image
                                src="/assets/profile/profile.jpg"
                                alt="Profile"
                                width={56}
                                height={56}
                                className='w-14 h-14 rounded-full border-2 border-white mt-px'
                            />
                        </div>
                        <span>Dashboard</span>
                    </div>
                    <SearchButton />
                </div>
            </nav>
        </div>
    )
}
