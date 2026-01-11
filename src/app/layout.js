import "./globals.css";
import Navbar from "./components/Navbar";
import ThemeProvider from "./components/ThemeProvider";
import SessionProvider from "./components/SessionProvider";

export const metadata = {
  title: "JobTrack Pro",
  description: "Professional Job Application Tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white">
        <ThemeProvider>
          <SessionProvider>
            <Navbar />
            <main className="min-h-screen">
              {children}
            </main>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
