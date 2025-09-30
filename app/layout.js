import "./globals.css";

export const metadata = {
  title: "Dana Point Disco",
  description: "Silent disco rentals in Orange County & North SD",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-cream text-slate-900">
        {children}
      </body>
    </html>
  );
}
