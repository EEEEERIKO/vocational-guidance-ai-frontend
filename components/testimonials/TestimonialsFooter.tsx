import { Globe, Share2 } from "lucide-react";

const links = ["Privacy Policy", "Terms of Service", "University Relations", "Impact Report"];

export function TestimonialsFooter() {
  return (
    <footer className="w-full border-t border-white/5 bg-background px-6 py-12 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <div className="font-headline text-xl font-black tracking-tight text-blue-400">OrientaAI</div>
          <p className="text-xs uppercase tracking-widest text-slate-500">
            © 2026 OrientaAI. The Intelligent Nebula.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              className="text-xs uppercase tracking-widest text-slate-500 transition-colors hover:text-blue-300"
              href="#"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex gap-4">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-400 transition-colors hover:text-white">
            <Share2 className="h-[1.1rem] w-[1.1rem]" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-400 transition-colors hover:text-white">
            <Globe className="h-[1.1rem] w-[1.1rem]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
