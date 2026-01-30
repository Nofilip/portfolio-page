

export default function Contact() {

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    alert("Tack för ditt meddelande! Jag återkommer så snart jag kan.");
    
  }


  return (
    <div className="text-white grid gap-6 max-w-2xl mx-auto p-6 sm:p-10">
      <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md shadow-lg overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-white/10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Contact</h2>
          <p className="text-white/75 mt-2">
            Skriv ett meddelande så återkommer jag så snart jag kan.
          </p>
        </div>

        <form onSubmit={handleSubmit} action="" className="p-6 sm:p-8 grid gap-5">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm font-semibold text-white/90">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-2.5 text-white placeholder:text-white/40
                         outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10"
              placeholder="Your name"
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-semibold text-white/90">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-2.5 text-white placeholder:text-white/40
                         outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10"
              placeholder="you@email.com"
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor="message" className="text-sm font-semibold text-white/90">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-2.5 text-white placeholder:text-white/40
                         outline-none focus:border-white/30 focus:ring-2 focus:ring-white/10 resize-y"
              placeholder="Write your message..."
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2.5 font-semibold bg-white text-black hover:bg-white/90 transition"
            
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
