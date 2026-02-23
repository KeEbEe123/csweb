import { SessionProvider } from "./components/SessionProvider";
import "./globals.css";

export const metadata = {
  title: "Cyber Security Training",
  description: "Learn cybersecurity through interactive modules",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
