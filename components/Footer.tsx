'use client';

interface FooterProps {
  dict: {
    footer: {
      text: string;
      rights: string;
    };
  };
}

export default function Footer({ dict }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center text-sm text-slate-400 sm:px-6 md:flex-row md:text-left lg:px-8">
        <p>
          © {year} {dict.footer.text}. {dict.footer.rights}
        </p>
        <p>Next.js · React · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  );
}
