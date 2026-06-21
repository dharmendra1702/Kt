import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative px-5 sm:px-8 py-10 border-t border-copper/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-silk">{profile.name}</p>
          <p className="font-mono text-[12px] text-silkdim mt-1">{profile.email}</p>
        </div>
        <p className="font-mono text-[11px] text-silkdim">
          © {new Date().getFullYear()} — Built with React, Vite &amp; Framer Motion
        </p>
      </div>
    </footer>
  );
}
