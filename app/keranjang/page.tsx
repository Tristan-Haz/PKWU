"use client"
import Penyimpanan from "@/components/Penyimpanan";
import { useStore } from "@/lib/keranjang";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  const menyimpan = useStore((state) => state.waitingList);
  const addItem = useStore((state: { addItem: any; }) => state.addItem);
  const removeItem = useStore((state: { removeItem: any; }) => state.removeItem)

  return (
    <>
      <div className="flex flex-col my-[105px]">
        <div className="px-[50px] flex flex-wrap justify-center gap-[20px]">
          {menyimpan.map((keranjang) => (
            <div key={keranjang.id} className="bg-[#F1F1F1] self-start h-[330px] rounded-[20px] flex px-[44px] py-[20px] justify-between m-[10px]">
              <div className="flex">
                <div className="bg-white flex w-[400px] rounded-[20px] items-center justify-center">
                  <img src={keranjang.gambar} className="w-[250px] h-[250px]"></img>
                </div>
                <div className="text-black ml-[28px]">
                  <div className="mb-[20px]">
                    <p className="text-[40px] font-bold">{keranjang.name}</p>
                    <p className="text-[34px] font-medium">Rp. {keranjang.harga}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col self-end">
                <p className="text-black text-[25px]">Kuantitas</p>
                <div className="flex rounded-[20px] text-center items-center">
                  <button onClick={() => removeItem(keranjang.id)} className="w-[50px] h-[50px] bg-[#c60606] text-white text-[24px] font-bold rounded-l-[20px] mr-[1px]  cursor-pointer">-</button>
                  <button onClick={() => addItem(keranjang)} className="w-[50px] h-[50px] bg-[#c60606] text-white text-[24px] font-bold rounded-r-[20px] ml-[1px] cursor-pointer">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Penyimpanan label={"Bayar"} onClick={() => router.replace("/bayar")} />
      </div>
    </>
  );
}
