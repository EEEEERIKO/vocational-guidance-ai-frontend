"use client";
import FeedbackFooterButton from "@/components/Feedback/FeedbackFooterButton";

const footerLinks = [
  "Privacy Policy",
  "Terms of Service",
  "Contact Support",
  "University Partners",
];

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-background py-12">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col items-center justify-between gap-8 px-6 md:flex-row md:px-12">
        <div className="font-headline text-lg font-bold text-primary">OrientaAI</div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {footerLinks.map((link) => (
            <a key={link} className="text-xs text-slate-500 transition-colors hover:text-white" href="#">
              {link}
            </a>
          ))}

          <FeedbackFooterButton />
        </div>

        <div className="text-xs text-slate-500">© 2026 OrientaAI. The Intelligent Nebula.</div>
      </div>
    </footer>
  );
}
