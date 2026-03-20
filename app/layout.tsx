import "./globals.css";
import Navbar from "@/app/projects/navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        <div className="flex w-full min-h-screen overflow-hidden bg-amber-300/60">
          <div className="flex m-10 justify-between">
            <Navbar />
          </div>
          <div className="flex w-full justify-center items-center mt-10">{children}</div>
        </div>
      </body>
    </html>
  );
}
