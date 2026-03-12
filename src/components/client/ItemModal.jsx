'use client'

export default function ItemModal({ item, onClose }) {
    if (!item) return null;

    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-50"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
            onClick={onClose}
        >
            <div className="bg-gray-800 rounded-lg p-6 w-96 max-w-md" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-white text-xl font-semibold">Item Details</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                    >
                        Close
                    </button>
                </div>

                <div className="space-y-3">
                    <div>
                        <span className="text-white font-semibold">ID: </span>
                        <span className="text-gray-300">{item.id}</span>
                    </div>

                    <div>
                        <span className="text-white font-semibold">Name: </span>
                        <span className="text-gray-300">{item.item_name}</span>
                    </div>

                    <div>
                        <span className="text-white font-semibold">Price: </span>
                        <span className="text-gray-300">${item.item_price.toFixed(2)}</span>
                    </div>

                    <div>
                        <p className="text-white font-semibold mb-1">Description:</p>
                        <p className="text-gray-300">{item.item_description}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
