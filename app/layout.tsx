import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chat/ChatWidget";
import { CartProvider } from "@/components/cart/CartProvider";
import CartDrawer from "@/components/cart/CartDrawer";
import AuthRouteGuard from "@/components/layout/AuthRouteGuard";
import ScrollReveal from "@/components/layout/ScrollReveal";

export const metadata = {
  title: "Eighty Five Eleven | Amman",
  description: "Streetwear, sneakers, and accessories — Swefieh Village, Amman.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <CartProvider>
          <ScrollReveal />
          <AuthRouteGuard>
            <Header />
          </AuthRouteGuard>
          <main className="flex-1">{children}</main>
          <AuthRouteGuard>
            <Footer />
            <ChatWidget />
          </AuthRouteGuard>
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
