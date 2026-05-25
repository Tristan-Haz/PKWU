export default function HistoryPage() {
    const historyItems = [
        {
            id: 1,
            nama: "Nama Barang",
            harga: "Rp0",
            sisaWaktu: "1 Hari 21 jam",
            status: "peminjaman"
        },
        {
            id: 2,
            nama: "Nama Barang",
            harga: "Rp0",
            sisaWaktu: "0 jam",
            status: "peminjaman"
        },
        {
            id: 3,
            nama: "Nama Barang",
            harga: "Rp0",
            sisaWaktu: "5 jam",
            status: "peminjaman"
        },
        {
            id: 4,
            nama: "Nama Barang",
            harga: "Rp0",
            sisaWaktu: "10 jam",
            status: "peminjaman"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-200 flex flex-col">
            <div className=" h-24 flex items-center justify-between px-8">
            </div>


            <div className="flex-1 p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {historyItems.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">

                            <div className="flex items-stretch">

                                <div className="flex-1 p-6 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                            {item.nama}
                                        </h3>
                                        <p className="text-gray-600 mb-4">{item.harga}</p>

                                        <p className="text-sm text-gray-700 mb-1">Sisa waktu :</p>
                                        <p className="text-gray-900 font-medium mb-4">
                                            {item.sisaWaktu}
                                        </p>
                                    </div>

                                    <div className="flex justify-end">
                                        {item.status === "peminjaman" ? (
                                            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded-full">
                                                Masa Peminjaman
                                            </button>
                                        ) : (
                                            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full">
                                                Selesai
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="h-20"></div>
        </div>
    );
}
