import { FavProvider } from "./FavContext";
import "./globals.css";

export const metadata = {
  title: "Fake Store",
  description: "Online store with favorites",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <FavProvider>{children}</FavProvider>
      </body>
    </html>
  );
}
