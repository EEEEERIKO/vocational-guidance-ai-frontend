import type { Metadata } from "next";
import "./globals.css";
import { ChatbotWidget } from "@/components/layout/ChatbotWidget";
import { FeedbackPrompt } from "@/components/Feedback/FeedbackPrompt";
import { AnimationInfrastructureProvider } from "@/components/animation/AnimationInfrastructureProvider";

export const metadata: Metadata = {
  title: "Brujula | El Futuro de tu Carrera",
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
        <AnimationInfrastructureProvider>
          {children}
          <FeedbackPrompt />
          <ChatbotWidget />
        </AnimationInfrastructureProvider>
      </body>
    </html>
  );
}
