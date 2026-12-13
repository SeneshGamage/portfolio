import "./globals.css";
import { Inter } from "next/font/google";
import Header from "../components/Header";
import BackToTop from "../components/BackToTop";
import { GitHubIcon, LinkedInIcon, FacebookIcon } from "../components/Icons";
import LoadingScreen from "../components/LoadingScreen";
import { Analytics } from "@vercel/analytics/next";

const font = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "700"] });
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "Senesh Gamage | Portfolio",
  description: "Portfolio of Senesh Gamage, computer science undergraduate and cloud and full stack engineer.",
  openGraph: {
    title: "Senesh Gamage | Portfolio",
    description: "Cloud and full stack engineer. See my projects, experience and recommendations.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Replace YOUR-USERNAME with your real handles.
const GH = "https://github.com/SeneshGamage";
const LI = "https://www.linkedin.com/in/seneshgamage2000";
const FB = "https://web.facebook.com/senesh.gamage.562";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top" className={font.className}>
      <LoadingScreen />
      <noscript><style>{".ls{display:none}"}</style></noscript>
        <Header />
        <div className="rail" aria-label="Social links">
          <a href={FB} aria-label="Facebook"><FacebookIcon size={22} /></a>
          <a href={GH} aria-label="GitHub"><GitHubIcon size={22} /></a>
          <a href={LI} aria-label="LinkedIn"><LinkedInIcon size={22} /></a>
          <span />
        </div>
        <BackToTop />
        {children}
        <footer>
          <div className="flinks">
            <a href="mailto:seneshgamage2000@gmail.com">Email</a>
            <a href={GH}>GitHub</a>
            <a href={LI}>LinkedIn</a>
            <a href="/privacy">Privacy</a>
          </div>
          <p>&copy; 2026 Senesh Gamage. All rights reserved.</p>
          <p className="credit">
            Design inspired by <a href="https://www.tim-gesemann.dev" target="_blank" rel="noopener noreferrer">Tim Gesemann’s portfolio</a>.
            Rebuilt from scratch in Next.js, with a new tech stack, a a recommendations section and my own touches.
          </p>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}