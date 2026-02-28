import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aryan Gupta | Full Stack Developer",
  description: "Full Stack Developer from Saharanpur, UP. Building LMS, e-commerce, business websites & more. Available for freelance.",
  keywords: ["Full Stack Developer", "Next.js", "React", "Node.js", "Freelancer", "Saharanpur"],
  openGraph: {
    title: "Aryan Gupta | Full Stack Developer",
    description: "Full Stack Developer available for freelance projects.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `
            try {
              const t = localStorage.getItem('theme') || 'dark';
              document.documentElement.setAttribute('data-theme', t);
            } catch(e) {}
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
