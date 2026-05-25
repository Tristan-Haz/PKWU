"use client"
import { arrayBarang } from "@/data/barang";
import { useStore } from "@/lib/keranjang";
import Penyimpanan from "@/components/Penyimpanan";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Dashboard() {
  const addItem = useStore((state: { addItem: any; }) => state.addItem);
  const removeItem = useStore((state: { removeItem: any; }) => state.removeItem)
  const [buka, setBuka] = useState<number | null>(null);
  const router = useRouter()

  const waitingList = useStore((state) => state.waitingList);

  const getItemCount = (id: number) => {
    return waitingList.filter(item => item.id === id).length;
  };

  return (
    <div className="min-h-screen my-[105px]">
      <div className=" px-25 flex justify-center gap-10 flex-wrap">
        {arrayBarang.map((barang) => (
          <div key={barang.id} className="flex flex-col justify-between items-center rounded-[20] bg-[#F1F1F1] p-[20px]">
            <div className="flex justify-center rounded-[20] bg-white mb-[20px]">
              <img src={barang.gambar} alt={barang.name} className="w-[300px]" />
            </div>
            <div className="flex w-full justify-between items-center text-black">
              <span className="">
                <p className="text-[25px] font-bold">{barang.name}</p>
                <p className="text-[19px] font-medium">Rp. {barang.harga}</p>
              </span>
              <button onClick={() => setBuka(barang.id)} className="w-[80] h-[50] flex items-center justify-center rounded-[20] bg-[#C60606] text-white font-bold cursor-pointer text-[25px]">+</button>
              {buka == barang.id && (
                <div className="absolute">
                  <div className="p-[26px] ml-[220px] mt-[106px] rounded-[20] backdrop-blur-[5px] bg-white/75 border border-white/20 shadow-lg flex flex-col items-end gap-y-[20px]">
                    <div className="flex items-center gap-[20px]">
                      <p>Kuantitas</p>
                      <div className="bg-white flex rounded-[20px] text-center items-center">
                        <button onClick={() => removeItem(barang.id)} className="w-[50px] h-[50px] bg-[#c60606] text-white text-[24px] font-bold rounded-l-[20px] mr-[1px] cursor-pointer">-</button>
                        <p className="p-[7px] px-[15px] bg-[#c60606] text-white text-[24px] font-bold mx-[1px]">{getItemCount(barang.id)}</p>
                        <button onClick={() => addItem(barang)} className="w-[50px] h-[50px] bg-[#c60606] text-white text-[24px] font-bold rounded-r-[20px] ml-[1px] cursor-pointer">+</button>
                      </div>
                    </div>
                    <button onClick={() => setBuka(buka == barang.id ? null : barang.id)} className="text-white rounded-full bg-[#c60606] p-[5px] px-[10px] font-bold cursor-pointer">✔</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <Penyimpanan label={"Lihat Keranjang"} onClick={() => router.push("/keranjang")} />


    </div>
  );
}
