import "./globals.css";
export const metadata = { title: "NanaKay FoodsHub - Real Ghanaian Food in Accra", description: "Jollof, Waakye, Banku & Tilapia in Accra. Order on WhatsApp." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}