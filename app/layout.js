import "./globals.css";
import { Inter } from "next/font/google";
import Header from "../components/Header";
import BackToTop from "../components/BackToTop";
import { GitHubIcon, LinkedInIcon, FacebookIcon } from "../components/Icons";
import LoadingScreen from "../components/LoadingScreen";

const font = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "700"] });
export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "Don Lena | Software Engineer",
  description: "Portfolio of Don Lena, computer science undergraduate and cloud and full stack engineer.",
  openGraph: {
    title: "Don Lena | Software Engineer",
    description: "Cloud and full stack engineer. See my projects, experience and referrals.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// Replace YOUR-USERNAME with your real handles.
const GH = "https://github.com/YOUR-USERNAME";
const LI = "https://www.linkedin.com/in/YOUR-USERNAME";
const FB = "https://www.facebook.com/YOUR-USERNAME";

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
            <a href="mailto:you@example.com">Email</a>
            <a href={GH}>GitHub</a>
            <a href={LI}>LinkedIn</a>
            <a href="/privacy">Privacy</a>
          </div>
          <p>&copy; 2026 Don Lena. All rights reserved.</p>
          <p className="credit">
            Design inspired by <a href="https://www.tim-gesemann.dev" target="_blank" rel="noopener noreferrer">Tim Gesemann’s portfolio</a>.
            Rebuilt from scratch in Next.js, with a new tech stack, a referrals section and my own touches.
          </p>
        </footer>
      </body>
    </html>
  );
}