import SearchBar from "./searchBar";
import { ReactNode } from "react";
import logo from "@/public/img/LOGO telkom.png";
import profile from "@/public/img/profile.jpg";

type SidebarProps = {
  children: ReactNode;
  onClick?: () => void
};

export default function navbar({ children }: SidebarProps) {
  return (
    <div className="z-999">
      {" "}
      <nav className="bg-[#C60606] flex items-center justify-between fixed top-0 text-white w-full h-[80px] px-25 z-50">
        {" "}
        <img
          src={logo.src}
          alt="Logo"
          className="h-15 bg-white rounded-full p-[3px]"
        />
        <SearchBar />{" "}
        <img src={profile.src} alt="Profile" className=" rounded-full h-15 " />
      </nav>
      <div className="min-h-screen">
        {children}
      </div>
    </div>
  );
}
