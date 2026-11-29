import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${profile.name} | ${profile.role}`;
const description = `Portofolio ${profile.name}, ${profile.role} di ${profile.company}. Spesialisasi React.js dan Vue.js.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "profile", locale: "en_US" },
};

// Jalan sebelum paint pertama: pulihkan tema tersimpan dan tentukan apakah animasi boot diputar.
const initScript = `(function(){var d=document.documentElement;try{if(localStorage.getItem("ds-theme")==="light")d.dataset.theme="light"}catch(e){}try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("boot-seen"))d.dataset.boot="pending"}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-brand="terminal"
      className={`${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="font-mono">{children}</body>
    </html>
  );
}
