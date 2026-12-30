import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { siteMeta } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";
import { SkipLink } from "@/components/SkipLink";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
};

const initPreferencesScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";var l=localStorage.getItem("lang");var lang=l==="en"?"en":"fa";document.documentElement.dataset.lang=lang;document.documentElement.lang=lang;document.documentElement.dir=lang==="en"?"ltr":"rtl";if(lang==="en"){document.title="Borhan | Full-Stack Developer & AI Automation Builder";var m=document.querySelector('meta[name="description"]');if(m){m.setAttribute("content","Personal portfolio of Borhan, a full-stack developer focused on Next.js, Node.js, clean architecture, and reliable AI automation workflows.");}}}catch(e){document.documentElement.dataset.theme="dark";document.documentElement.dataset.lang="fa";document.documentElement.lang="fa";document.documentElement.dir="rtl";}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-lang="fa"
      data-theme="dark"
      suppressHydrationWarning
      className={vazirmatn.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initPreferencesScript }} />
      </head>
      <body className="antialiased bg-bg-base text-text-primary">
        <SkipLink />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
