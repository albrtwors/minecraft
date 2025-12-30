import { Geist, Geist_Mono, VT323 } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const mcFont = VT323({
  weight: ["400"],
});

export const metadata = {
  title: "Sign in or Sign Up Minecraft",
  description: "creado por alberto",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.className} antialiased`}>
        <nav
          className={`flex fixed w-full bg-zinc-900 backdrop-blur-xs items-center text-lg text-white p-5 gap-5 ${mcFont.className}`}
        >
          <Image
            width={`200`}
            height={`200`}
            src={"https://pngimg.com/d/minecraft_PNG42.png"}
            alt="Logo del videojuego minecraft"
          ></Image>
          <div className="flex flex-1 gap-5 justify-center">
            <Link href="/" className="text-lg font-bold">
              Games <span className="rotate-180">↓</span>
            </Link>
            <Link href="/" className="text-lg font-bold">
              Shop <span className="rotate-180">↓</span>
            </Link>
            <Link href="/" className="text-lg font-bold">
              News <span className="rotate-180">↓</span>
            </Link>
            <Link href="/" className="text-lg font-bold">
              Support <span className="rotate-180">↓</span>
            </Link>
          </div>
          <div className="flex gap-5 justify-end">
            <button className="px-4 py-2 border-2 border-green-700 text-green-700">
              BUY -
            </button>
            <button className="px-4 py-2 border-2 border-green-700 text-green-700">
              Create Account -
            </button>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
