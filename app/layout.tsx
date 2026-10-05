import type { Metadata } from "next";
import "./globals.css";
import { ChatbotWidget } from "@/components/layout/ChatbotWidget";
import { FeedbackPrompt } from "@/components/Feedback/FeedbackPrompt";

export const metadata: Metadata = {
  title: "OrientaAI | El Futuro de tu Carrera",
  description:
    "Plataforma de orientación vocacional y prevención de abandono universitario con inteligencia artificial.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className="h-full overflow-x-hidden antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col overflow-x-hidden" suppressHydrationWarning>
        {children}
        <FeedbackPrompt />
        <ChatbotWidget />
      </body>
    </html>
  );
}
