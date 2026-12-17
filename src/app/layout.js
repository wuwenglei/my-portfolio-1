import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  variable: "--sans",
  weight: "100 1000",
  display: "swap",
});

const serif = localFont({
  src: "./fonts/newsreader.woff2",
  variable: "--serif",
  weight: "200 800",
  display: "swap",
});

export const metadata = {
  title: "Wenglei Wu | Robotics and 3D Computer Vision",
  description:
    "Robotics research by Wenglei Wu at Carnegie Mellon University. Human motion forecasting, robot safety and 3D human reconstruction.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
