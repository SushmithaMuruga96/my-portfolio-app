import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose what you need
});

export const metadata = {
  title: "Sushmitha Muruganantham | Frontend Developer",
  description:
    "Portfolio of Sushmitha Muruganantham, a React.js frontend developer with 5+ years of IT experience and 4+ years of professional frontend development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
