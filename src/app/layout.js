import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import AppShellWrapper from "@/components/AppShellWrapper";

export const metadata = {
  title: "SmartFace Enterprise — AI Attendance System",
  description: "AI-Powered Face Attendance, Payroll & Analytics Platform by EVAI Technologies",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased">
        <AuthProvider>
            <AppShellWrapper>
                {children}
            </AppShellWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}
