export default function About() {
  const skills = [
    "HTML & CSS",
    "JavaScript",
    "TypeScript",
    "UX/UI",
    "Agila Projektmetoder",
    "React",
    "Angular",
    "Node.js",
    "REST API",
    "HTTP",
    "SQL / Databaser",
    "C#",
    "ASP.NET Core",
    "Entity Framework Core",
    "Web API",
  ];

  return (
    <section className="max-w-4xl mx-auto w-full">
      <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md shadow-lg overflow-hidden">
        {/* HERO */}
        <div className="p-6 sm:p-10 border-b border-white/10">
          <p className="text-white/80 text-sm tracking-wide">
            Fullstack-intresse • Säkerhet • Lärande i fokus
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mt-2">
            Hej! Jag heter Filip Norgren 👋
          </h2>

          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-3xl mt-3">
            Jag studerar utveckling på EC Utbildning och är i början av min resa som utvecklare.
            Det jag gillar mest är att få en helhetsbild av hur en webbapp fungerar — från
            gränssnitt och UX till API:er och databaser.
          </p>

          <p className="text-white/80 leading-relaxed max-w-3xl mt-3">
            Jag har också blivit nyfiken på säkerhet. Inte för att jag “kan allt”, utan för att jag
            tycker det är spännande att förstå risker och bygga lösningar som är robusta från start:
            behörigheter, dataskydd, input som inte ska litas på och vanliga fallgropar i webbappar.
          </p>

          {/* Quick badges */}
          <div className="flex flex-wrap gap-2 pt-4">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/90 text-sm">
              Nyfiken & målmedveten
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/90 text-sm">
              Vill förstå helheten
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-white/90 text-sm">
              Säkerhet som intresse
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-6 sm:p-10 grid gap-10">
          {/* Skills */}
          <div>
            <h3 className="text-xl font-bold text-white mb-3">Teknik jag använt i projekt</h3>
            <p className="text-white/75 mb-4 leading-relaxed">
              Jag har testat och jobbat med flera delar inom webbutveckling i skolan och egna
              projekt. Jag ser det här som en verktygslåda jag fortsätter bygga på — och jag gillar
              att fylla i luckorna när jag märker vad jag behöver lära mig mer om.
            </p>

            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full bg-black/20 border border-white/10 text-white/90 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Personal + Security */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/10 bg-black/20 p-5">
              <h4 className="text-white font-semibold mb-2">Lite om mig</h4>
              <p className="text-white/80 leading-relaxed">
                Jag är en sportnörd på väg att konvertera till technörd. Jag gillar att testa nytt,
                ställa frågor och förbättra steg för steg. Jag är bra på att hitta svar — men
                ännu viktigare: jag följer upp tills jag faktiskt förstår.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/20 p-5">
              <h4 className="text-white font-semibold mb-2">Säkerhet & kvalitet</h4>
              <p className="text-white/80 leading-relaxed">
                Jag försöker redan nu träna på att tänka kvalitet: “vad kan gå fel?” och “hur gör
                jag det här tydligare?”. Säkerhet är ett område jag vill växa i över tid, och jag
                tycker det är kul att lära mig hur man skyddar data och bygger bra behörighetsflöden.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <p className="text-white/75">
              Vill du se vad jag bygger? Kika på min GitHub.
            </p>

            <div className="flex gap-3">
              <a
                href="https://github.com/Nofilip"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg px-4 py-2 font-semibold
                           bg-white text-black hover:bg-white/90 transition"
              >
                GitHub
              </a>
            </div>
          </div>
          <p className="text-white/60 text-sm mt-4">Med vänlig hälsning, Filip</p>
        </div>
      </div>

      
    </section>
  );
}
