import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { NextUIProvider } from "@/components/NextUIProvider";
import JsonLd from "@/components/JsonLd";
import CustomCursor from "@/components/CustomCursor";
import BackToTop from "@/components/BackToTop";
import HydrationErrorBoundary from "@/components/HydrationErrorBoundary";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | Abdelhadi Essabri — Ingénieur IA & Machine Learning",
    default: "Abdelhadi Essabri — Ingénieur IA & Machine Learning | Portfolio",
  },
  description: "Abdelhadi Essabri — Ingénieur IA & Machine Learning Engineer avec 3 ans d'expérience en IA agentique, LLM avancés, Deep Learning et MLOps. Expert en architectures RAG, fine-tuning de modèles et déploiement scalable.",
  keywords: [
    "Abdelhadi Essabri",
    "Ingénieur IA",
    "Machine Learning Engineer",
    "Intelligence Artificielle",
    "IA Agentique",
    "Deep Learning",
    "MLOps",
    "LLM",
    "RAG",
    "Transformers",
    "PyTorch",
    "Python",
    "MCP",
    "A2A",
    "Computer Vision",
    "NLP",
    "Marseille",
    "France",
    "Portfolio",
    "Data Science",
    "Reinforcement Learning",
    "BERT",
    "LoRA",
    "RLHF",
    "Docker",
    "Kubernetes",
    "AWS",
    "GCP",
    "Hugging Face"
  ],
  authors: [{ name: "Abdelhadi Essabri", url: "https://abdelhadi-essabri.netlify.app" }],
  creator: "Abdelhadi Essabri",
  publisher: "Abdelhadi Essabri",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://abdelhadi-essabri.netlify.app'),
  alternates: {
    canonical: '/',
    languages: {
      'fr-FR': '/fr-FR',
      'en-US': '/en-US',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://abdelhadi-essabri.netlify.app',
    title: 'Abdelhadi Essabri — Ingénieur IA & Machine Learning',
    description: 'Abdelhadi Essabri — Ingénieur IA & Machine Learning Engineer avec 3 ans d\'expérience en IA agentique, LLM avancés, Deep Learning et MLOps. Expert en architectures RAG et déploiement scalable.',
    siteName: 'Abdelhadi Essabri Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abdelhadi Essabri — Ingénieur IA & Machine Learning Portfolio',
        type: 'image/png',
      },
    ],
    countryName: 'France',
    emails: ['essabriabdelhadi28@gmail.com'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdelhadi Essabri — Ingénieur IA & Machine Learning',
    description: 'Abdelhadi Essabri — Ingénieur IA & Machine Learning Engineer avec 3 ans d\'expérience en IA agentique, LLM avancés, Deep Learning et MLOps.',
    images: ['/og-image.png'],
    creator: '@abdelhadi_essabri',
    site: '@abdelhadi_essabri',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION_CODE || '',
    yandex: process.env.YANDEX_VERIFICATION_CODE || '',
    yahoo: process.env.YAHOO_VERIFICATION_CODE || '',
  },
  other: {
    'application-name': 'Abdelhadi Portfolio',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'Abdelhadi Portfolio',
    'format-detection': 'telephone=no',
    'mobile-web-app-capable': 'yes',
    'msapplication-config': '/browserconfig.xml',
    'msapplication-TileColor': '#f97316',
    'msapplication-tap-highlight': 'no',
    'theme-color': '#f97316',
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
    ],
    apple: [
      { url: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="canonical" href="https://abdelhadi-essabri.netlify.app" />
        <link rel="alternate" type="application/rss+xml" title="Abdelhadi Essabri Blog RSS" href="/rss.xml" />
        <link rel="alternate" type="application/atom+xml" title="Abdelhadi Essabri Blog Atom" href="/atom.xml" />
      </head>
      <body className={`${inter.className} antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <NextUIProvider>
            <HydrationErrorBoundary>
              <div className="min-h-screen bg-background text-foreground">
                <CustomCursor />
                <Navbar />
                <main className="py-8 px-4 md:px-6 mx-auto max-w-7xl">
                  {children}
                </main>
                <Footer />
                <BackToTop />
              </div>
            </HydrationErrorBoundary>
          </NextUIProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}