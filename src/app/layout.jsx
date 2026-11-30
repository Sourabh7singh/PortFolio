import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ParticleBackground from "../components/ParticleBackground";
import MouseGlow from "../components/MouseGlow";
import ScrollProgress from "../components/ScrollProgress";
import PageTransition from "../components/PageTransition";
import { ThemeProvider } from "../components/ThemeProvider";

export const metadata = {
  title: "Saurabh Singh | Portfolio",
  description: "Full Stack Developer Portfolio",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-background text-foreground">
        <ThemeProvider>
          <ParticleBackground />
          <MouseGlow />
          <ScrollProgress />
          <Navbar />
          <PageTransition>
            {children}
          </PageTransition>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
