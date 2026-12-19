import "@fontsource-variable/roboto";
import "./theme.scss";
import "./globals.css";
import Navigation from "./components/Navigation";
import EmailSection from "./components/EmailSection";

export const metadata = {
  title: { default: "Wenglei Wu", template: "%s | Wenglei Wu" },
  description: "Wenglei Wu · Robotics Institute · Carnegie Mellon University · Human Sensing Lab",
};

// al-folio's default layout and non-fixed footer, shared by both routes.
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="sticky-bottom-footer">
        <a className="skip" href="#main">Skip to content</a>
        <Navigation />
        <main id="main" className="container mt-5">
          {children}
        </main>
        <footer className="sticky-bottom">
          <div className="container">
            <span>© {new Date().getFullYear()} Wenglei Wu</span>
            <a href="https://github.com/alshedivat/al-folio">al-folio</a>
            <EmailSection />
          </div>
        </footer>
      </body>
    </html>
  );
}
