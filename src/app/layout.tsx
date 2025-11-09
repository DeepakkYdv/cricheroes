import Navbar from "@/componsnts/layout/NavBar";
import "./globals.css";
export const metadata = {
  title: "My App",
  description: "Welcome to my Next.js app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
