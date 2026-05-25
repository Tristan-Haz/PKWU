import "./globals.css";
import NavBar from "@/components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
          {children}
      </body>
    </html>
  );
}
