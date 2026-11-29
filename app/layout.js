import "./globals.css";
import { Manrope } from "next/font/google";
import BackToTop from "../components/BackToTop";

const font = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "800"] });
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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top" className={font.className}>
        <header>
          <nav className="nav" aria-label="Main">
            <a className="logo" href="/">dl</a>
            <ul>
              <li><a href="/#skills">Skills</a></li>
              <li><a href="/#work">My Work</a></li>
              <li><a href="/#experience">Experience</a></li>
              <li><a href="/#referrals">Referrals</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </nav>
        </header>
        <div className="rail" aria-label="Social links">
          <a href={GH} aria-label="GitHub"><img src="https://cdn.simpleicons.org/github/2b2f5a" alt="" /></a>
          <a href={LI} aria-label="LinkedIn"><img src="https://cdn.simpleicons.org/linkedin/2b2f5a" alt="" /></a>
          <span />
        </div>
        <BackToTop />
        {children}
        <footer>
          <div><a href="mailto:you@example.com">Email</a><a href={GH}>GitHub</a><a href={LI}>LinkedIn</a></div>
          <p>&copy; 2026 Don Lena. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
