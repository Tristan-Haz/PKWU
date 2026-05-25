export interface barang {
  id: number;
  name: string;
  harga: number;
  deskripsi: string;
  gambar: string;
}

export const arrayBarang: barang[] = [
  {
    id: 1,
    name: "Topi",
    harga: 3000,
    deskripsi:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    gambar: "../img/topi.png",
  },
  {
    id: 2,
    name: "Sabuk",
    harga: 2000,
    deskripsi:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    gambar: "../img/sabuk.png",
  },
  {
    id: 3,
    name: "Dasi",
    harga: 2000,
    deskripsi:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    gambar: "../img/dasi.png",
  },
  {
    id: 4,
    name: "Hasduk",
    harga: 2000,
    deskripsi:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    gambar: "../img/hasduk.png",
  },
  // {
  //   id: 5,
  //   name: "Sabuk sekolah",
  //   harga: 2000,
  //   deskripsi:
  //     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  //   gambar: "../img/sabuk.png",
  // },
  // {
  //   id: 6,
  //   name: "Dasi sekolah",
  //   harga: 2000,
  //   deskripsi:
  //     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  //   gambar: "../img/dasi.png",
  // },
];
