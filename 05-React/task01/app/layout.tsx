import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AccessibilityBar from "@/components/organisms/AccessibilityBar";
import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import { scriptPreferencias } from "@/lib/acessibilidade";
import { rotas } from "@/lib/rotas";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Do TS ao Next",
    default: "Do TS ao Next",
  },
  description:
    "Mini site de estudo: transpilação TypeScript, React com Vite e a estrutura do Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptPreferencias }} />
      </head>
      <body className="flex min-h-full flex-col bg-blue-50 font-sans text-slate-700">
        <AccessibilityBar />
        <Header titulo="Doc Módulo" rotas={rotas} />
        <main
          id="conteudo"
          tabIndex={-1}
          className="mx-auto w-full max-w-5xl flex-1 scroll-mt-24 px-6 py-12 outline-none"
        >
          {children}
        </main>
        <Footer autor="Kaique Silva Sousa" ano={2026} rotas={rotas} />
      </body>
    </html>
  );
}
