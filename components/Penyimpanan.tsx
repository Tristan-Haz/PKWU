import { useStore } from "@/lib/keranjang";

type buttonLabel = {
  label: String,
  onClick?: () => void
}

export default function penyimpanan({ label, onClick }: buttonLabel) {
  const waitingList = useStore((state) => state.waitingList);
  let total = 0;
  for (const item of waitingList) {
    total += item.harga;
  }
  return (
    <div className="fixed bottom-0  w-full  bg-[#C60606] px-25">
      <div className="p-5  flex justify-between  items-center">

        <h2 className="text-2xl text-white">
          {waitingList.length} item telah ditambahkan
        </h2>
        <div className="flex items-center bg-white rounded-[40px]">
          <h2 className="text-2xl text-black px-[20px]">
            Total : Rp. {total}
          </h2>
          <button onClick={onClick} className=" bg-white py-2 px-4 rounded-[40px] text-black border cursor-pointer">
            {label}
          </button>
        </div>
      </div>
    </div>
  );
}
