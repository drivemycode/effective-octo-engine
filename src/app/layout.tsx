import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { Header } from "@/components/header";
import { categories, portfolio } from "@/content/portfolio";

export const metadata: Metadata = {
  title: { default: `${portfolio.name} — Video editor`, template: `%s | ${portfolio.name}` },
  description: "Video editing with character. Explore YouTube edits, esports films, and motion graphics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <div className="site-shell">
          <Header name={portfolio.name} links={categories.map(({ slug, name }) => ({ slug, name }))} />
          {children}
          <footer className="site-footer">
            <span>© {new Date().getFullYear()} {portfolio.name}</span>
            {portfolio.email && <a href={`mailto:${portfolio.email}`}>Reach out</a>}
            <span className="footer-role">Video editing & motion design</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
