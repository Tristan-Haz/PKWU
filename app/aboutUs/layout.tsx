import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Dashboard",
  description: "PKWU",
};

type PropsLayout = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: PropsLayout) => {
  return (
    <div>
      <Navbar>{children}</Navbar>
    </div>
  );
};

export default RootLayout;
