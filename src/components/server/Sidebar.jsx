export default function Sidebar() {
    return (
        <div className='m-3 mb-0'>
            <div className='w-64 h-[150vh] bg-gray-900 rounded-[10px]'>
                <div className='flex flex-col gap-5 mt-0 mx-3 text-gray font-semibold text-[12px]'>
                    <span className='mt-3'>MENU</span>
                </div>
                <div className='flex flex-col gap-3 mt-3 mx-3 text-gray font-bold text-[14px]'>
                    <div className='bg-gray-700 rounded-lg p2 pl-4 h-10 flex items-center cursor-pointer'>
                        <span>Overview</span>
                    </div>
                    <div className='bg-gray-700 rounded-lg p2 pl-4 h-10 flex items-center cursor-pointer'>
                        <span>Items</span>
                    </div>
                    <div className='bg-gray-700 rounded-lg p2 pl-4 h-10 flex items-center cursor-pointer'>
                        <span>Orders</span>
                    </div>
                    <div className='bg-gray-700 rounded-lg p2 pl-4 h-10 flex items-center cursor-pointer'>
                        <span>Customers</span>
                    </div>
                    <div className='bg-gray-700 rounded-lg p2 pl-4 h-10 flex items-center cursor-pointer'>
                        <span>Settings</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
