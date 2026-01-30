

export default function InfoCard() {
  return (
    <div className="
      max-w-xl
      rounded-2xl
      border border-white/15
      bg-white/10
      backdrop-blur-md
      p-6
      shadow-lg
    ">
      <p className="text-sm uppercase tracking-wide text-white/60">
        Front-end Developer
      </p>

      <h2 className="mt-2 text-2xl font-semibold text-white">
        Hi, I’m Filip 👋
      </h2>

      <p className="mt-4 text-white/80 leading-relaxed">
        I build modern, user-focused web applications with
        <span className="text-white font-medium"> React</span>,
        <span className="text-white font-medium"> Next.js</span> and
        <span className="text-white font-medium"> TypeScript</span>.
        I care about clean UI, performance and maintainable code.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <span className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/70">
          React
        </span>
        <span className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/70">
          Next.js
        </span>
        <span className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/70">
          TypeScript
        </span>
        <span className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/70">
          Tailwind
        </span>
      </div>
    </div>
  );
}
