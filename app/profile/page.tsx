export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <img
                                alt="Profile"
                                className="w-16 h-16 rounded-full border-2 border-red-500 object-cover"
                            />
                            <div>
                                <h3 className="font-bold text-gray-900">foto</h3>
                                <p className="text-xs text-gray-500">Profile</p>
                            </div>
                        </div>
                        <button className="bg-white border border-gray-300 px-6 py-2 rounded font-medium hover:bg-gray-50">
                            Update
                        </button>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">ganti user</h2>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Nama*</label>
                                <input
                                    type="text"
                                    placeholder="MR tes"
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-indigo-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address*</label>
                                <input
                                    type="email"
                                    placeholder="MRtes@gmail.com"
                                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-indigo-500"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">kelas</label>
                            <input
                                type="text"
                                placeholder="X, XI, XII RPL _"
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:border-red-500"
                            />
                        </div>
                        <button className="w-full bg-red-600 text-white font-bold py-3 rounded mt-6 hover:bg-red-700">
                            Update
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}