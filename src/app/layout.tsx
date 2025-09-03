import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import { UserProvider } from "./context/userContext";

const interSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${interSans.variable} font-sans antialiased`}
        style={{
          fontFamily: "var(--font-inter), sans-serif",
        }}
      >
        <UserProvider>
          <Navbar />
          <div className="min-h-screen">{children}</div>
        </UserProvider>
      </body>
    </html>
  );
}
